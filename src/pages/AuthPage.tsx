import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Factory, Mail, Lock, User } from "lucide-react";

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState(""); const [pass, setPass] = useState(""); const [name, setName] = useState("");
  const [loading, setLoading] = useState(false); const [error, setError] = useState("");
  const { signIn, signUp } = useAuth(); const nav = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setError(""); setLoading(true);
    const { error: err } = isLogin ? await signIn(email, pass) : await signUp(email, pass, name);
    if (err) { setError(err.message); setLoading(false); }
    else nav("/dashboard");
  };

  return (
    <div className="min-h-screen bg-bg flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Factory className="w-12 h-12 text-primary mx-auto mb-3"/>
          <h1 className="text-3xl font-bold glow">Hamdy.ai</h1>
          <p className="text-txt-dim mt-2">{isLogin ? "تسجيل الدخول" : "إنشاء حساب جديد"}</p>
        </div>
        <form onSubmit={handleSubmit} className="bg-surface p-6 rounded-xl border border-border space-y-4">
          {!isLogin && (
            <div className="relative">
              <User className="absolute right-3 top-3 w-5 h-5 text-txt-dim"/>
              <input value={name} onChange={e=>setName(e.target.value)} placeholder="الاسم الكامل" required
                className="w-full pr-10 pl-4 py-3 bg-bg border border-border rounded-lg text-txt placeholder:text-txt-dim focus:border-primary outline-none"/>
            </div>
          )}
          <div className="relative">
            <Mail className="absolute right-3 top-3 w-5 h-5 text-txt-dim"/>
            <input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="البريد الإلكتروني" required
              className="w-full pr-10 pl-4 py-3 bg-bg border border-border rounded-lg text-txt placeholder:text-txt-dim focus:border-primary outline-none"/>
          </div>
          <div className="relative">
            <Lock className="absolute right-3 top-3 w-5 h-5 text-txt-dim"/>
            <input type="password" value={pass} onChange={e=>setPass(e.target.value)} placeholder="كلمة المرور" required minLength={6}
              className="w-full pr-10 pl-4 py-3 bg-bg border border-border rounded-lg text-txt placeholder:text-txt-dim focus:border-primary outline-none"/>
          </div>
          {error && <p className="text-red-400 text-sm">{error}</p>}
          <button type="submit" disabled={loading}
            className="w-full py-3 bg-primary text-white rounded-lg font-bold hover:bg-primary/80 transition disabled:opacity-50">
            {loading ? "جارٍ..." : isLogin ? "دخول" : "إنشاء حساب"}
          </button>
          <p className="text-center text-txt-dim text-sm">
            {isLogin ? "ليس لديك حساب؟" : "لديك حساب؟"}
            <button type="button" onClick={()=>setIsLogin(!isLogin)} className="text-primary mr-1 hover:underline">
              {isLogin ? "سجّل الآن" : "سجّل دخول"}
            </button>
          </p>
        </form>
      </div>
    </div>
  );
}
