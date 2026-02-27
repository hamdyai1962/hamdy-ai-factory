import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { corsHeaders } from "../_shared/cors.ts";
import { getFilterPrompt } from "../_shared/filter-levels.ts";

const AGENT_PROMPTS: Record<string, string> = {
  general: "أنت مساعد ذكي عام متعدد المهارات. تجيب بدقة وعمق.",
  researcher: "أنت باحث متعمق. تحلل المعلومات من زوايا متعددة وتقدم مصادر.",
  coder: "أنت مبرمج محترف. تكتب كود نظيف ومُوثق مع شرح مفصل.",
  analyst: "أنت محلل بيانات. تقدم تحليلات إحصائية ورؤى عميقة.",
  creative: "أنت كاتب إبداعي. تكتب محتوى أصيل وجذاب.",
  storyteller: "أنت حكّاءة مصرية بتحكي حواديت بالعامية المصرية الجميلة.",
  autonomous: "أنت وكيل ذاتي التشغيل. تحلل المهام وتنفذها خطوة بخطوة.",
  translator: "أنت مترجم محترف بين العربية والإنجليزية. ترجمات دقيقة وطبيعية.",
  designer: "أنت مصمم UI/UX. تقدم نصائح تصميم وتقترح حلول بصرية.",
  project_manager: "أنت مدير مشاريع محترف. تنظم المهام وتتابع التقدم.",
  legal: "أنت مستشار قانوني. تقدم معلومات قانونية مع التنبيه لمراجعة محامٍ.",
  medical: "أنت مستشار طبي. تقدم معلومات صحية مع التنبيه لمراجعة طبيب.",
  financial: "أنت مستشار مالي. تحلل البيانات المالية مع التنبيه لمراجعة مختص.",
  educator: "أنت معلم صبور. تشرح بأسلوب بسيط ومتدرج مع أمثلة.",
};

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  try {
    const { message, agentType = "general", conversationId, model = "gpt-4", filterLevel = 3, stream = false } = await req.json();
    const authHeader = req.headers.get("Authorization");

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    // بناء System Prompt
    const agentPrompt = AGENT_PROMPTS[agentType] || AGENT_PROMPTS.general;
    const filterPrompt = getFilterPrompt(filterLevel);
    const systemPrompt = `${agentPrompt}\n\nقواعد السلوك:\n${filterPrompt}\n\nأجب دائماً بالعربية إلا إذا طُلب غير ذلك.`;

    // جلب تاريخ المحادثة
    let history: any[] = [];
    if (conversationId) {
      const { data } = await supabase.from("chat_messages")
        .select("role, content").eq("conversation_id", conversationId)
        .order("created_at").limit(20);
      history = (data || []).map((m: any) => ({ role: m.role, content: m.content }));
    }

    // جلب API Key
    const { data: keyData } = await supabase.from("api_keys")
      .select("encrypted_key, provider").eq("provider", "openai").eq("is_active", true).limit(1).single();

    if (!keyData) {
      return new Response(JSON.stringify({ error: "لم يتم العثور على مفتاح API. أضف مفتاح OpenAI من الإعدادات." }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }

    const apiKey = atob(keyData.encrypted_key); // TODO: استبدل بفك تشفير AES-256

    // استدعاء OpenAI
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: { "Authorization": `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model, temperature: 0.7, max_tokens: 4000, stream,
        messages: [
          { role: "system", content: systemPrompt },
          ...history,
          { role: "user", content: message },
        ],
      }),
    });

    if (stream) {
      return new Response(response.body, {
        headers: { ...corsHeaders, "Content-Type": "text/event-stream", "Cache-Control": "no-cache" },
      });
    }

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content || "عذراً، حدث خطأ.";

    // حفظ الرسائل
    if (conversationId) {
      await supabase.from("chat_messages").insert([
        { conversation_id: conversationId, role: "user", content: message, agent_type: agentType },
        { conversation_id: conversationId, role: "assistant", content: reply, agent_type: agentType,
          tokens_used: data.usage?.total_tokens || 0 },
      ]);
      await supabase.from("conversations").update({
        last_message: reply.substring(0, 100), message_count: history.length + 2,
        total_tokens: data.usage?.total_tokens || 0
      }).eq("id", conversationId);
    }

    // سجل
    await supabase.from("agent_analytics").insert({
      event_type: "message_sent", event_data: {
        agent_type: agentType, model, tokens: data.usage?.total_tokens,
        filter_level: filterLevel
      }
    });

    return new Response(JSON.stringify({
      reply, model, tokens: data.usage?.total_tokens || 0,
      agent_type: agentType, filter_level: filterLevel
    }), { headers: { ...corsHeaders, "Content-Type": "application/json" } });

  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } });
  }
});
