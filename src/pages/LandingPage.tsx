import { Link } from "react-router-dom";
import { Factory, Zap, Shield, Globe, Brain, Code, Search, Bot, Sparkles, ArrowLeft } from "lucide-react";

const FEATURES = [
  { icon: Brain, title: "14+ نوع وكيل", desc: "من المستشار القانوني إلى المبرمج المحترف" },
  { icon: Search, title: "بحث دلالي RAG", desc: "ارفع مستنداتك والوكيل يفهمها ويبحث فيها" },
  { icon: Bot, title: "وكلاء ذاتية التشغيل", desc: "مهام معقدة تُنجز تلقائياً بدون تدخلك" },
  { icon: Code, title: "تكامل Multi-Agent", desc: "وكلاء يعملون معاً في فريق واحد" },
  { icon: Shield, title: "أمان مؤسسي", desc: "تشفير AES-256 + مصادقة JWT + RLS" },
  { icon: Globe, title: "عربي بالكامل", desc: "واجهة وذكاء اصطناعي عربي أصيل" },
];

const AGENTS = [
  " مساعد عام", " باحث عميق", " مبرمج", " محلل بيانات",
  " كاتب إبداعي", " حكّاءة مصرية", " وكيل ذاتي", " مترجم",
  " مصمم UI/UX", " مدير مشاريع", " مستشار قانوني", " مستشار طبي",
  " مستشار مالي", " معلم", " مخصص", " أنشئ وكيلك",
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-bg">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent"/>
        <div className="relative text-center px-4 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm mb-6">
            <Sparkles className="w-4 h-4"/> النسخة العالمية v4.0  مجاني بالكامل
          </div>
          <h1 className="text-5xl md:text-7xl font-black mb-4">
            <span className="glow">Hamdy.ai</span>
          </h1>
          <p className="text-2xl md:text-3xl font-bold text-txt mb-3">مصنع وكلاء الذكاء الاصطناعي رقم 1 عالمياً</p>
          <p className="text-lg text-txt-dim mb-8 max-w-2xl mx-auto">ابنِ وكيلاً ذكياً متخصصاً في دقائق، بدون سطر كود واحد. 14+ نوع وكيل، RAG متقدم، Multi-Agent</p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link to="/auth" className="px-8 py-4 bg-primary text-white rounded-xl text-lg font-bold hover:bg-primary/80 transition glow-box flex items-center gap-2">
              ابدأ مجاناً <ArrowLeft className="w-5 h-5"/>
            </Link>
            <a href="#features" className="px-8 py-4 border border-border text-txt rounded-xl text-lg hover:bg-surface transition">اكتشف الميزات</a>
          </div>
          <div className="flex gap-8 justify-center mt-12 text-center">
            <div><p className="text-3xl font-bold text-primary">14+</p><p className="text-txt-dim text-sm">نوع وكيل</p></div>
            <div><p className="text-3xl font-bold text-primary">7</p><p className="text-txt-dim text-sm">نماذج AI</p></div>
            <div><p className="text-3xl font-bold text-primary">100%</p><p className="text-txt-dim text-sm">مجاني</p></div>
          </div>
        </div>
      </section>

      {/* الميزات */}
      <section id="features" className="py-20 px-4 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">لماذا Hamdy.ai؟</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {FEATURES.map(({icon:Icon, title, desc}) => (
            <div key={title} className="p-6 bg-surface rounded-xl border border-border hover:border-primary/50 transition group">
              <Icon className="w-10 h-10 text-primary mb-4 group-hover:scale-110 transition"/>
              <h3 className="text-xl font-bold mb-2">{title}</h3>
              <p className="text-txt-dim">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* أنواع الوكلاء */}
      <section className="py-20 px-4 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">أنواع الوكلاء</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {AGENTS.map(a => (
            <div key={a} className="p-4 bg-surface rounded-xl border border-border hover:border-primary/50 text-center transition cursor-pointer hover:scale-105">
              <p className="text-lg">{a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 text-center bg-gradient-to-t from-primary/5">
        <h2 className="text-3xl font-bold mb-4">ابدأ رحلتك مع الذكاء الاصطناعي العربي</h2>
        <p className="text-txt-dim mb-8">لا تحتاج بطاقة ائتمان  مجاني للأبد</p>
        <Link to="/auth" className="px-10 py-4 bg-primary text-white rounded-xl text-xl font-bold hover:bg-primary/80 transition glow-box inline-flex items-center gap-2">
          سجّل مجاناً الآن <ArrowLeft className="w-5 h-5"/>
        </Link>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-border text-center text-txt-dim text-sm">
        <p> 2026 Hamdy.ai  صُنع في مصر  بحب | النسخة العالمية v4.0</p>
      </footer>
    </div>
  );
}
