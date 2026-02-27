import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { supabase } from "../integrations/supabase/client";
import DashboardLayout from "../components/layout/DashboardLayout";
import { Plus, MessageSquare, Bot, Zap, Search } from "lucide-react";
import { Link } from "react-router-dom";

const AGENT_TYPES = [
  { type:"general", icon:"", name:"مساعد عام" },
  { type:"researcher", icon:"", name:"باحث عميق" },
  { type:"coder", icon:"", name:"مبرمج" },
  { type:"analyst", icon:"", name:"محلل بيانات" },
  { type:"creative", icon:"", name:"كاتب إبداعي" },
  { type:"storyteller", icon:"", name:"حكّاءة مصرية" },
  { type:"legal", icon:"", name:"مستشار قانوني" },
  { type:"medical", icon:"", name:"مستشار طبي" },
  { type:"financial", icon:"", name:"مستشار مالي" },
  { type:"educator", icon:"", name:"معلم" },
  { type:"translator", icon:"", name:"مترجم" },
  { type:"designer", icon:"", name:"مصمم" },
  { type:"project_manager", icon:"", name:"مدير مشاريع" },
  { type:"autonomous", icon:"", name:"وكيل ذاتي" },
];

export default function DashboardPage() {
  const { user } = useAuth();
  const [conversations, setConversations] = useState<any[]>([]);
  const [agents, setAgents] = useState<any[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (!user) return;
    supabase.from("conversations").select("*").eq("user_id", user.id).order("updated_at",{ascending:false}).limit(10).then(({data})=> setConversations(data||[]));
    supabase.from("custom_agents").select("*").eq("user_id", user.id).then(({data})=> setAgents(data||[]));
  }, [user]);

  return (
    <DashboardLayout>
      <div className="p-6 max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold">مرحباً بك في <span className="glow">Hamdy.ai</span></h1>
          <p className="text-txt-dim mt-1">مصنع وكلاء الذكاء الاصطناعي رقم 1 عالمياً</p>
        </div>

        {/* الإحصائيات */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label:"محادثات", value:conversations.length, icon:MessageSquare, color:"text-blue-400" },
            { label:"وكلاء مخصصين", value:agents.length, icon:Bot, color:"text-purple-400" },
            { label:"أنواع جاهزة", value:14, icon:Zap, color:"text-yellow-400" },
            { label:"مستوى الأمان", value:"AES-256", icon:Search, color:"text-green-400" },
          ].map(s => (
            <div key={s.label} className="bg-surface p-4 rounded-xl border border-border">
              <s.icon className={`w-8 h-8 ${s.color} mb-2`}/>
              <p className="text-2xl font-bold">{s.value}</p>
              <p className="text-txt-dim text-sm">{s.label}</p>
            </div>
          ))}
        </div>

        {/* ابدأ بسرعة */}
        <div>
          <h2 className="text-xl font-bold mb-4">ابدأ محادثة مع وكيل</h2>
          <div className="relative mb-4">
            <Search className="absolute right-3 top-3 w-5 h-5 text-txt-dim"/>
            <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="ابحث عن نوع وكيل..."
              className="w-full pr-10 pl-4 py-3 bg-surface border border-border rounded-lg text-txt placeholder:text-txt-dim focus:border-primary outline-none"/>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
            {AGENT_TYPES.filter(a => a.name.includes(search)).map(a => (
              <button key={a.type} className="p-4 bg-surface rounded-xl border border-border hover:border-primary/50 text-center transition hover:scale-105 group">
                <span className="text-3xl block mb-2 group-hover:scale-110 transition">{a.icon}</span>
                <span className="text-sm">{a.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* آخر المحادثات */}
        {conversations.length > 0 && (
          <div>
            <h2 className="text-xl font-bold mb-4">آخر المحادثات</h2>
            <div className="space-y-2">
              {conversations.slice(0,5).map(c => (
                <div key={c.id} className="bg-surface p-4 rounded-xl border border-border hover:border-primary/30 cursor-pointer transition flex items-center gap-3">
                  <MessageSquare className="w-5 h-5 text-primary flex-shrink-0"/>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{c.agent_name}</p>
                    <p className="text-txt-dim text-sm truncate">{c.last_message || "بدون رسائل"}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
