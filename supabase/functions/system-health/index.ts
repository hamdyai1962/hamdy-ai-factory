import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { corsHeaders } from "../_shared/cors.ts";

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  const supabase = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);

  const checks: any[] = [];
  const tables = ["custom_agents","conversations","chat_messages","profiles","api_keys"];
  for (const t of tables) {
    const start = Date.now();
    const { count, error } = await supabase.from(t).select("*", { count: "exact", head: true });
    checks.push({ table: t, status: error ? "error" : "ok", rows: count, latency: Date.now()-start });
  }

  const healthy = checks.filter(c => c.status === "ok").length;
  const score = Math.round((healthy / checks.length) * 100);

  await supabase.from("maintenance_reports").insert({
    agent_role: "health_monitor", report_type: "health_check",
    severity: score > 90 ? "info" : score > 70 ? "medium" : "critical",
    title: `فحص صحة: ${score}%`, description: `${healthy}/${checks.length} جدول سليم`,
    findings: checks
  });

  return new Response(JSON.stringify({ score, checks, timestamp: new Date().toISOString() }),
    { headers: { ...corsHeaders, "Content-Type": "application/json" } });
});
