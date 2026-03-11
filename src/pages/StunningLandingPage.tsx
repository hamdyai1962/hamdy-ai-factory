// ============================================
// 🌟 STUNNING FACTORY LANDING PAGE
// World-Class AI Agent Factory Interface
// ============================================

import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import AgentBuilder from '../components/agents/AgentBuilder';
import CentralChat from '../components/ui/CentralChat';

const FACTORY_STATS = [
  { value: '14+', label: 'أنواع الوكلاء', icon: '🤖' },
  { value: '100%', label: 'مجاني', icon: '💎' },
  { value: '∞', label: 'إمكانيات', icon: '⚡' },
  { value: '🏆', label: 'رقم 1 عالمياً', icon: '🌍' },
];

const FEATURES = [
  { 
    title: '🧠 ذكاء اصطناعي متقدم', 
    desc: 'وكلاء يفهمون ويحلون ويبتكرون',
    gradient: 'from-purple-500 to-pink-500'
  },
  { 
    title: '🔧 صيانة ذاتية', 
    desc: 'منظومة ت себя بنفسها',
    gradient: 'from-red-500 to-orange-500'
  },
  { 
    title: '🕸️ أسراب الوكلاء', 
    desc: 'عشرات الوكلاء يعملون معاً',
    gradient: 'from-blue-500 to-cyan-500'
  },
  { 
    title: '📊 تحليلاات ذكية', 
    desc: 'بيانات ورؤى في الوقت الحقيقي',
    gradient: 'from-green-500 to-emerald-500'
  },
  { 
    title: '🔒 أمان متقدم', 
    desc: 'حماية على مستوى المؤسسات',
    gradient: 'from-yellow-500 to-amber-500'
  },
  { 
    title: '🌐 عربي 100%', 
    desc: 'واجهة وذكاء اصطناعي عربي',
    gradient: 'from-indigo-500 to-violet-500'
  },
];

const AGENT_TYPES = [
  { type: 'general', icon: '🧑‍💼', name: 'مساعد عام', color: 'from-gray-500 to-slate-600' },
  { type: 'coder', icon: '💻', name: 'مبرمج', color: 'from-blue-500 to-indigo-600' },
  { type: 'researcher', icon: '🔬', name: 'باحث', color: 'from-purple-500 to-pink-600' },
  { type: 'analyst', icon: '📊', name: 'محلل', color: 'from-green-500 to-teal-600' },
  { type: 'creative', icon: '🎨', name: 'مبدع', color: 'from-pink-500 to-rose-600' },
  { type: 'translator', icon: '🌐', name: 'مترجم', color: 'from-cyan-500 to-blue-600' },
  { type: 'legal', icon: '⚖️', name: 'قانوني', color: 'from-amber-500 to-orange-600' },
  { type: 'medical', icon: '🏥', name: 'طبي', color: 'from-red-500 to-pink-600' },
  { type: 'financial', icon: '💰', name: 'مالي', color: 'from-emerald-500 to-green-600' },
  { type: 'educator', icon: '📚', name: 'معلم', color: 'from-violet-500 to-purple-600' },
  { type: 'designer', icon: '🎯', name: 'مصمم', color: 'from-fuchsia-500 to-pink-600' },
  { type: 'autonomous', icon: '🚀', name: 'ذاتي', color: 'from-orange-500 to-red-600' },
];

const TESTIMONIALS = [
  { name: 'أحمد محمد', role: 'مطور برمجيات', text: 'أفضل مصنع للوكلاء استخدمته على الإطلاق!' },
  { name: 'سارة علي', role: 'باحثة', text: 'منصة مذهلة توفر وقتي بشكل كبير' },
  { name: 'محمد حسن', role: 'رائد أعمال', text: 'الوكلاء يعملون بشكل تلقائي مثير للإعجاز' },
];

export default function StunningLandingPage() {
  const [showBuilder, setShowBuilder] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    const handleScroll = () => setScrollY(window.scrollY);
    
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  if (showBuilder) {
    return (
      <div className="min-h-screen bg-gray-900">
        <div className="bg-gradient-to-r from-gray-900 via-purple-900 to-gray-900 border-b border-white/10 p-4">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <button onClick={() => setShowBuilder(false)} className="flex items-center gap-2 text-white/80 hover:text-white transition">
              <span className="text-2xl">←</span>
              <span className="font-bold">العودة</span>
            </button>
            <h1 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
              🏭 مصنع الوكلاء الذكيين
            </h1>
            <div className="w-24"></div>
          </div>
        </div>
        <AgentBuilder 
          onAgentCreated={(agent) => navigate(`/chat/${agent.id}`)} 
          onCancel={() => setShowBuilder(false)} 
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden" dir="rtl">
      {/* Animated Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {/* Gradient Orbs */}
        <div 
          className="absolute w-[600px] h-[600px] rounded-full opacity-30 blur-[100px]"
          style={{
            background: 'radial-gradient(circle, rgba(139, 92, 246, 0.5) 0%, transparent 70%)',
            left: '10%',
            top: '10%',
            transform: `translate(${mousePosition.x * 0.02}px, ${mousePosition.y * 0.02}px)`,
          }}
        />
        <div 
          className="absolute w-[500px] h-[500px] rounded-full opacity-25 blur-[100px]"
          style={{
            background: 'radial-gradient(circle, rgba(236, 72, 153, 0.5) 0%, transparent 70%)',
            right: '10%',
            bottom: '20%',
            transform: `translate(${-mousePosition.x * 0.015}px, ${-mousePosition.y * 0.015}px)`,
          }}
        />
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
        }} />
      </div>

      {/* Navigation */}
      <nav className="relative z-50 border-b border-white/5 bg-black/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-2xl shadow-lg shadow-purple-500/30">
              🏭
            </div>
            <div>
              <h1 className="text-2xl font-black bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
                Hamdy.ai
              </h1>
              <p className="text-xs text-purple-400 font-medium">المصنع الذكي</p>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <NavLink href="#features">الميزات</NavLink>
            <NavLink href="#agents">الوكلاء</NavLink>
            <NavLink href="/features">التقنيات</NavLink>
            <NavLink href="/research">أدوات البحث</NavLink>
            <NavLink href="/enterprise">المؤسسات</NavLink>
            <NavLink href="/top-models-agi">النماذج</NavLink>
            <NavLink href="/world-class">الأعلى</NavLink>
            <NavLink href="/super-ultimate">اللانهائي</NavLink>
            <NavLink href="/ultimate">المصنع الأقصى</NavLink>
            <NavLink href="#how-it-works">كيف يعمل</NavLink>
            <NavLink href="#testimonials">آراء العملاء</NavLink>
          </div>

          <div className="flex items-center gap-3">
            <button 
              onClick={() => navigate('/maintenance')}
              className="px-4 py-2 rounded-xl border border-red-500/30 text-red-400 hover:bg-red-500/10 transition text-sm font-medium"
            >
              🤖 الصيانة
            </button>
            <button 
              onClick={() => navigate('/swarm')}
              className="px-4 py-2 rounded-xl border border-purple-500/30 text-purple-400 hover:bg-purple-500/10 transition text-sm font-medium"
            >
              🕸️ الأسراب
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 py-32 px-6">
        <div className="max-w-6xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-white/5 border border-white/10 mb-8 animate-fade-in">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
            <span className="text-sm font-medium text-purple-300">الإصدار 4.0 - مجاني بالكامل</span>
          </div>

          {/* Main Title */}
          <h1 className="text-6xl md:text-8xl font-black mb-6 leading-tight">
            <span className="bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent">
              مصنع الوكلاء
            </span>
            <br />
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-rose-400 bg-clip-text text-transparent">
              الذكيين الأول عالميا
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-400 mb-10 max-w-3xl mx-auto leading-relaxed">
            ابنِ وكلاء ذكاء اصطناعي متطورين في ثوانٍ. 
            <span className="text-white font-bold"> 14+ نوع</span> من الوكلاء المتخصصين.
            <span className="text-purple-400 font-bold"> صيانة تلقائية</span>.
            <span className="text-pink-400 font-bold"> أسراب ذكية</span>.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-16">
            <button 
              onClick={() => setShowBuilder(true)}
              className="group relative px-10 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl font-bold text-lg overflow-hidden transition-all hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/25"
            >
              <span className="relative z-10 flex items-center gap-3">
                <span>🚀</span>
                <span>ابدأ الآن مجاناً</span>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
            
            <button className="px-10 py-4 rounded-2xl border border-white/20 font-bold text-lg hover:bg-white/5 transition flex items-center gap-3">
              <span>▶️</span>
              <span>شاهد العرض التوضيحي</span>
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {FACTORY_STATS.map((stat, i) => (
              <div 
                key={i}
                className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur hover:bg-white/10 transition cursor-pointer group"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="text-4xl mb-2">{stat.icon}</div>
                <div className="text-3xl font-black text-white mb-1">{stat.value}</div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative z-10 py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black mb-4">
              <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                مميزات لا مثيل لها
              </span>
            </h2>
            <p className="text-xl text-gray-400">كل ما تحتاجه لبناء وكلاء ذكاء اصطناعي متقدم</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((feature, i) => (
              <FeatureCard key={i} feature={feature} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Agents Section */}
      <section id="agents" className="relative z-10 py-24 px-6 bg-gradient-to-b from-transparent via-purple-900/20 to-transparent">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black mb-4">
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                14+ نوع من الوكلاء
              </span>
            </h2>
            <p className="text-xl text-gray-400">اختر من بين أنواع متعددة من الوكلاء المتخصصين</p>
          </div>

          <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {AGENT_TYPES.map((agent, i) => (
              <button
                key={agent.type}
                onClick={() => setShowBuilder(true)}
                className="group p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-white/30 transition-all hover:scale-105 hover:-translate-y-1"
                style={{ animationDelay: `${i * 50}ms` }}
              >
                <div className={`w-14 h-14 mx-auto mb-3 rounded-2xl bg-gradient-to-br ${agent.color} flex items-center justify-center text-2xl shadow-lg`}>
                  {agent.icon}
                </div>
                <div className="text-sm font-bold text-white group-hover:text-purple-300 transition">{agent.name}</div>
              </button>
            ))}
          </div>

          <div className="text-center mt-12">
            <button 
              onClick={() => setShowBuilder(true)}
              className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl font-bold hover:scale-105 transition"
            >
              🎯 بناء وكيلك الآن
            </button>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="relative z-10 py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black mb-4">
              <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                كيف يعمل المصنع؟
              </span>
            </h2>
          </div>

          <div className="relative">
            {/* Connection Line */}
            <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-rose-500 -translate-y-1/2 rounded-full" />

            <div className="grid md:grid-cols-4 gap-6">
              {[
                { step: '1', title: 'صف الوكيل', desc: 'اكتب وصفاً نصياً', icon: '✍️' },
                { step: '2', title: 'بناؤه تلقائياً', desc: 'AI يخلق الوكيل', icon: '🤖' },
                { step: '3', title: 'ابدأ المحادثة', desc: 'تحدث مع الوكيل', icon: '💬' },
                { step: '4', title: 'شاركه', desc: 'انشر للعالم', icon: '🌐' },
              ].map((item, i) => (
                <div key={i} className="relative">
                  <div className="p-6 rounded-2xl bg-gray-900 border border-white/10 text-center hover:border-purple-500/50 transition">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center text-3xl shadow-lg">
                      {item.icon}
                    </div>
                    <div className="text-sm text-purple-400 font-bold mb-1">الخطوة {item.step}</div>
                    <div className="text-xl font-bold text-white mb-2">{item.title}</div>
                    <div className="text-sm text-gray-400">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="relative z-10 py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black mb-4">
              <span className="bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent">
                آراء عملائنا
              </span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((testimonial, i) => (
              <div key={i} className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-pink-500/30 transition">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-xl font-bold">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold text-white">{testimonial.name}</div>
                    <div className="text-sm text-gray-400">{testimonial.role}</div>
                  </div>
                </div>
                <p className="text-gray-300 leading-relaxed">"{testimonial.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="p-12 rounded-3xl bg-gradient-to-br from-purple-900/50 via-pink-900/50 to-rose-900/50 border border-white/10 backdrop-blur">
            <h2 className="text-4xl md:text-5xl font-black mb-4 text-white">
              ابدأ رحلتك الآن
            </h2>
            <p className="text-xl text-purple-200 mb-8">
              لا حاجة لبطاقة ائتمان. مجاني للأبد.
            </p>
            <button 
              onClick={() => setShowBuilder(true)}
              className="px-12 py-5 bg-white text-purple-900 rounded-2xl font-bold text-xl hover:scale-105 transition shadow-2xl shadow-white/20"
            >
              🚀 بناء أول وكيل مجاناً
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-12 px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-xl">
                🏭
              </div>
              <div>
                <div className="font-bold text-white">Hamdy.ai Factory</div>
                <div className="text-xs text-gray-400">الإصدار 4.0</div>
              </div>
            </div>
            <div className="text-center text-gray-500 text-sm">
              © 2026 صنع في مصر 🇪🇬 بحب | جميع الحقوق محفوظة
            </div>
            <div className="flex items-center gap-4">
              <SocialLink icon="🐦" />
              <SocialLink icon="📸" />
              <SocialLink icon="💼" />
            </div>
          </div>
        </div>
      </footer>

      {/* Central Chat - Available Everywhere */}
      <CentralChat onAgentChat={(agentId) => navigate(`/chat/${agentId}`)} />
    </div>
  );
}

// Components
function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} className="text-gray-400 hover:text-white transition font-medium">
      {children}
    </a>
  );
}

function FeatureCard({ feature, index }: { feature: typeof FEATURES[0]; index: number }) {
  return (
    <div 
      className="group p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-all hover:scale-[1.02] hover:-translate-y-1"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className={`w-14 h-14 mb-4 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center text-2xl shadow-lg group-hover:scale-110 transition`}>
        {feature.title.split(' ')[0]}
      </div>
      <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
      <p className="text-gray-400">{feature.desc}</p>
    </div>
  );
}

function SocialLink({ icon }: { icon: string }) {
  return (
    <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition">
      <span className="text-lg">{icon}</span>
    </a>
  );
}
