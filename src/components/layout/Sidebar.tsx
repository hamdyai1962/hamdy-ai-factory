import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import {
  LayoutDashboard, MessageSquare, Beaker, GitBranch, Store,
  BarChart3, Key, Brain, Clock, Sparkles, Activity, Settings,
  Wrench, Puzzle, LogOut, ChevronRight, Factory
} from "lucide-react";

const NAV = [
  { path:"/dashboard", icon:LayoutDashboard, label:"لوحة التحكم" },
  { path:"/playground", icon:Beaker, label:"معمل التجارب" },
  { path:"/prompt-studio", icon:Sparkles, label:"استوديو البرومبتات" },
  { path:"/workflows", icon:GitBranch, label:"سلاسل العمل" },
  { path:"/marketplace", icon:Store, label:"سوق الوكلاء" },
  { path:"/analytics", icon:BarChart3, label:"التحليلات" },
  { path:"/api", icon:Key, label:"بوابة API" },
  { path:"/memory", icon:Brain, label:"الذاكرة" },
  { path:"/scheduled-tasks", icon:Clock, label:"المهام المجدولة" },
  { path:"/live-dashboard", icon:Activity, label:"المراقبة الحية" },
  { path:"/factory-maintenance", icon:Wrench, label:"صيانة المصنع" },
  { path:"/plugins", icon:Puzzle, label:"الإضافات" },
  { path:"/settings", icon:Settings, label:"الإعدادات" },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const { signOut } = useAuth();

  return (
    <aside className={`h-screen bg-surface border-l border-border flex flex-col transition-all duration-300 ${collapsed ? "w-16" : "w-64"}`}>
      {/* الشعار */}
      <div className="p-4 flex items-center gap-3 border-b border-border">
        <Factory className="w-8 h-8 text-primary flex-shrink-0"/>
        {!collapsed && <span className="text-xl font-bold glow">Hamdy.ai</span>}
        <button onClick={() => setCollapsed(!collapsed)} className="mr-auto text-txt-dim hover:text-primary transition">
          <ChevronRight className={`w-5 h-5 transition-transform ${collapsed ? "rotate-180" : ""}`}/>
        </button>
      </div>

      {/* التنقل */}
      <nav className="flex-1 overflow-y-auto py-2">
        {NAV.map(({path, icon:Icon, label}) => {
          const active = location.pathname === path;
          return (
            <Link key={path} to={path}
              className={`flex items-center gap-3 px-4 py-2.5 mx-2 rounded-lg transition-all ${active ? "bg-primary/10 text-primary" : "text-txt-dim hover:bg-surface hover:text-txt"}`}>
              <Icon className="w-5 h-5 flex-shrink-0"/>
              {!collapsed && <span className="text-sm">{label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* تسجيل الخروج */}
      <div className="p-2 border-t border-border">
        <button onClick={()=>signOut()} className="flex items-center gap-3 px-4 py-2.5 w-full rounded-lg text-txt-dim hover:text-red-400 hover:bg-red-400/10 transition">
          <LogOut className="w-5 h-5"/>
          {!collapsed && <span className="text-sm">خروج</span>}
        </button>
      </div>
    </aside>
  );
}
