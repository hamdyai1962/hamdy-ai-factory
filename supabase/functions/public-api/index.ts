import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { corsHeaders } from "../_shared/cors.ts";

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  const url = new URL(req.url);
  const path = url.pathname.replace("/public-api", "");

  const supabase = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);

  // Auth
  const apiKey = req.headers.get("Authorization")?.replace("Bearer ", "");
  if (!apiKey) return new Response(JSON.stringify({ success: false, error: { code: "UNAUTHORIZED", message: "مفتاح API مطلوب" } }),
    { status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" } });

  const ok = (data: any) => new Response(JSON.stringify({ success: true, data }),
    { headers: { ...corsHeaders, "Content-Type": "application/json" } });

  if (path === "/v1/health") return ok({ status: "operational", version: "4.0.0" });
  if (path === "/v1/agents" && req.method === "GET") {
    const { data } = await supabase.from("marketplace_agents").select("*").limit(50);
    return ok(data);
  }

  return new Response(JSON.stringify({ success: false, error: { code: "NOT_FOUND" } }),
    { status: 404, headers: { ...corsHeaders, "Content-Type": "application/json" } });
});
