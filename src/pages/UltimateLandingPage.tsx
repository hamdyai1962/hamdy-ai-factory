// ============================================
// 🌟 ULTIMATE LANDING PAGE 2026
// Next-Gen AI Factory - World's Most Advanced
// ============================================

import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Brain, Sparkles, Rocket, Shield, Zap, Globe, Cpu, 
  Layers, Users, MessageCircle, ChevronRight, Star, 
  ArrowRight, Play, Check, Hexagon, Infinity, Sparkle,
  Wand2, Bot, MessageSquare, Gauge, Lock, Cloud,
  Database, Network, Workflow, Terminal, Code2, Palette
} from 'lucide-react';
import AgentBuilder from '../components/agents/AgentBuilder';

const FEATURES = [
  { icon: Brain, title: '🧠 ذكاء فائق', desc: 'نماذج لغوية متقدمة GPT-4, Claude, Gemini', gradient: 'from-violet-600 to-purple-600', glow: 'violet' },
  { icon: Wand2, title: '✨ بناء بالوصف', desc: 'أنشئ وكيل من وصف نصي بسيط', gradient: 'from-pink-500 to-rose-500', glow: 'pink' },
  { icon: Database, title: '🗄️ ذاكرة RAG', desc: 'رفع مستندات وفهمها بالكامل', gradient: 'from-cyan-500 to-blue-500', glow: 'cyan' },
  { icon: Users, title: '👥Multi-Agent', desc: 'فريق من الوكلاء يتعاونون', gradient: 'from-emerald-500 to-green-500', glow: 'emerald' },
  { icon: Bot, title: '🤖 وكلاء ذاتيين', desc: 'مهام تلقائية بدون تدخل', gradient: 'from-orange-500 to-red-500', glow: 'orange' },
  { icon: Lock, title: '🔒 أمان عسكري', desc: 'تشفير AES-256 + JWT', gradient: 'from-blue-600 to-indigo-600', glow: 'blue' },
  { icon: Cloud, title: '☁️ سحابة', desc: 'نشر واستضافة فورية', gradient: 'from-sky-500 to-cyan-500', glow: 'sky' },
  { icon: Gauge, title: '⚡ سرعة فائقة', desc: 'استجابة في أجزاء من الثانية', gradient: 'from-yellow-500 to-amber-500', glow: 'yellow' },
];

const AGENT_TYPES = [
  { type: 'general', icon: '🤖', name: 'مساعد عام', color: 'from-gray-500 to-slate-600' },
  { type: 'coder', icon: '💻', name: 'مبرمج', color: 'from-blue-500 to-cyan-500' },
  { type: 'researcher', icon: '🔬', name: 'باحث', color: 'from-purple-500 to-pink-500' },
  { type: 'analyst', icon: '📊', name: 'محلل', color: 'from-green-500 to-emerald-500' },
  { type: 'creative', icon: '🎨', name: 'مبدع', color: 'from-pink-500 to-rose-500' },
  { type: 'translator', icon: '🌐', name: 'مترجم', color: 'from-indigo-500 to-violet-500' },
  { type: 'designer', icon: '🎯', name: 'مصمم', color: 'from-orange-500 to-amber-500' },
  { type: 'educator', icon: '📚', name: 'معلم', color: 'from-teal-500 to-cyan-500' },
  { type: 'legal', icon: '⚖️', name: 'قانوني', color: 'from-slate-500 to-zinc-600' },
  { type: 'medical', icon: '🏥', name: 'طبي', color: 'from-red-500 to-pink-500' },
  { type: 'financial', icon: '💰', name: 'مالي', color: 'from-emerald-500 to-green-500' },
  { type: 'autonomous', icon: '🚀', name: 'ذاتي', color: 'from-violet-500 to-purple-500' },
  { type: 'storyteller', icon: '📖', name: 'حكّاء', color: 'from-amber-500 to-orange-500' },
  { type: 'project_manager', icon: '📋', name: 'مدير مشاريع', color: 'from-blue-500 to-indigo-500' },
];

const STATS = [
  { value: '14+', label: 'نوع وكيل', color: 'from-blue-500 to-purple-500' },
  { value: '100%', label: 'مجاني', color: 'from-green-500 to-emerald-500' },
  { value: '∞', label: 'إمكانيات', color: 'from-purple-500 to-pink-500' },
  { value: '0', label: 'أخطاء', color: 'from-cyan-500 to-blue-500' },
];

const PRICING = [
  { name: 'مجاني', price: '0', features: ['14+ نوع وكيل', 'بناء بالوصف', 'ذاكرة RAG', 'Multi-Agent'], color: 'from-gray-600 to-gray-700', popular: false },
  { name: 'احترافي', price: '99', features: ['كل شيء مجاني', 'أولوية التنفيذ', 'دعم 24/7', 'API الوصول'], color: 'from-purple-600 to-pink-600', popular: true },
  { name: 'مؤسسي', price: '299', features: ['كل شيء احترافي', 'خادم خاص', 'أمان معزز', 'تكامل مخصص'], color: 'from-amber-500 to-orange-500', popular: false },
];

// Animated Background
function AnimatedBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Gradient Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-pink-500/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px]" />
      
      {/* Floating Particles */}
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-white/30 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animation: `float ${10 + Math.random() * 10}s linear infinite`,
            animationDelay: `${Math.random() * 5}s`,
          }}
        />
      ))}
    </div>
  );
}

// Hero Section
function Hero({ onStart }: { onStart: () => void }) {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 pb-32 px-6">
      <AnimatedBackground />
      
      <div className="relative z-10 text-center max-w-5xl mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-purple-600/20 to-blue-600/20 border border-purple-500/30 mb-8 backdrop-blur-sm">
          <Sparkle className="w-5 h-5 text-purple-400 animate-pulse" />
          <span className="text-purple-300 font-medium">🚀 الإصدار 4.0 - الأذكى في العالم</span>
          <ChevronRight className="w-4 h-4 text-purple-400" />
        </div>

        {/* Main Title */}
        <h1 className="text-6xl md:text-8xl font-black mb-6 leading-tight">
          <span className="text-white">مصنع </span>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500">
            الوكلاء الأذكياء
          </span>
        </h1>

        <p className="text-3xl md:text-4xl font-bold text-gray-200 mb-4">
          🔥 الأكثر تطوراً في العالم
        </p>

        <p className="text-xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed">
          ابنِ وكلاء ذكاء اصطناعي متخصصين في ثوانٍ. 
          <span className="text-white font-bold"> 14+ نوع</span> من الوكلاء -
          بدون كتابة أي كود
        </p>

        {/* CTA */}
        <div className="flex flex-wrap gap-6 justify-center mb-20">
          <button
            onClick={onStart}
            className="group relative px-10 py-5 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 text-white rounded-2xl text-xl font-bold overflow-hidden transition-all hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/25"
          >
            <span className="relative z-10 flex items-center gap-3">
              <Zap className="w-6 h-6" />
              ابدأ مجاناً الآن
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
          </button>
          
          <button
            onClick={() => {}}
            className="px-10 py-5 border-2 border-gray-600 text-gray-300 rounded-2xl text-xl font-bold hover:border-white hover:text-white hover:bg-white/5 transition-all"
          >
            <span className="flex items-center gap-3">
              <Play className="w-6 h-6" />
              شاهد العرض
            </span>
          </button>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap justify-center gap-8 md:gap-16">
          {STATS.map((stat, i) => (
            <div key={i} className="text-center group">
              <div className={`
                inline-flex items-center justify-center w-24 h-24 rounded-3xl mb-4
                bg-gradient-to-br ${stat.color} shadow-lg
                group-hover:scale-110 group-hover:rotate-3 transition-all duration-300
              `}>
                <span className="text-3xl font-black text-white">{stat.value}</span>
              </div>
              <p className="text-gray-400 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-8 h-14 border-2 border-gray-600 rounded-full flex justify-center pt-2">
          <div className="w-2 h-3 bg-gray-500 rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
}

// Feature Card
function FeatureCard({ icon: Icon, title, desc, gradient, glow }: { 
  icon: any; title: string; desc: string; gradient: string; glow: string;
}) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`
        relative p-8 rounded-3xl backdrop-blur-sm cursor-pointer
        transition-all duration-500
        ${isHovered ? 'scale-105' : 'scale-100'}
      `}
      style={{
        background: isHovered 
          ? 'rgba(255,255,255,0.1)' 
          : 'rgba(17, 24, 39, 0.8)',
        border: '1px solid rgba(75, 85, 99, 0.5)',
      }}
    >
      <div className={`
        w-18 h-18 p-4 rounded-2xl flex items-center justify-center mb-6
        bg-gradient-to-r ${gradient}
        ${isHovered ? 'scale-110 rotate-6' : ''} transition-all duration-300
        shadow-lg
      `}>
        <Icon className="w-10 h-10 text-white" />
      </div>
      
      <h3 className="text-2xl font-bold text-white mb-3">{title}</h3>
      <p className="text-gray-400 text-lg">{desc}</p>
      
      {isHovered && (
        <div className={`
          absolute inset-0 rounded-3xl opacity-30 blur-2xl -z-10
          bg-gradient-to-r ${gradient}
        `} />
      )}
    </div>
  );
}

// Agent Type Card
function AgentCard({ icon, name, color }: { icon: string; name: string; color: string }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <button
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`
        relative p-6 rounded-2xl flex flex-col items-center gap-3 transition-all duration-300
        ${isHovered ? 'scale-110' : 'scale-100'}
      `}
      style={{
        background: isHovered ? 'rgba(255,255,255,0.1)' : 'rgba(31, 41, 55, 0.8)',
        border: '1px solid rgba(75, 85, 99, 0.5)',
      }}
    >
      <span className="text-5xl filter drop-shadow-lg">{icon}</span>
      <span className="text-sm font-medium text-gray-300">{name}</span>
      
      {isHovered && (
        <div className={`
          absolute inset-0 rounded-2xl opacity-40 blur-xl -z-10
          bg-gradient-to-r ${color}
        `} />
      )}
    </button>
  );
}

// Pricing Card
function PricingCard({ name, price, features, color, popular }: { 
  name: string; price: string; features: string[]; color: string; popular: boolean;
}) {
  return (
    <div className={`
      relative p-8 rounded-3xl transition-all hover:scale-105
      ${popular ? 'bg-gray-900 border-2 border-purple-500' : 'bg-gray-800/50 border border-gray-700'}
    `}>
      {popular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full text-white text-sm font-bold">
          الأكثر شعبية
        </div>
      )}
      
      <h3 className="text-2xl font-bold text-white mb-2">{name}</h3>
      <div className="flex items-baseline gap-1 mb-6">
        <span className="text-5xl font-black text-white">${price}</span>
        <span className="text-gray-400">/شهر</span>
      </div>
      
      <ul className="space-y-3 mb-8">
        {features.map((f, i) => (
          <li key={i} className="flex items-center gap-2 text-gray-300">
            <Check className="w-5 h-5 text-green-400" />
            {f}
          </li>
        ))}
      </ul>
      
      <button className={`
        w-full py-4 rounded-xl font-bold text-lg transition-all
        bg-gradient-to-r ${color} text-white hover:opacity-90
      `}>
        ابدأ الآن
      </button>
    </div>
  );
}

// Main Component
export default function UltimateLandingPage() {
  const [showBuilder, setShowBuilder] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Show builder
  if (showBuilder) {
    return (
      <div className="min-h-screen bg-gray-950">
        <div className="bg-gray-900/90 backdrop-blur-lg border-b border-gray-800 p-4 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <button
              onClick={() => setShowBuilder(false)}
              className="flex items-center gap-2 text-gray-300 hover:text-white transition"
            >
              <ArrowRight className="w-5 h-5" />
              رجوع
            </button>
            <div className="flex items-center gap-2">
              <Hexagon className="w-8 h-8 text-purple-500" />
              <span className="text-xl font-bold text-white">🏭 Hamdy AI Factory</span>
            </div>
            <div className="w-20" />
          </div>
        </div>
        <div className="py-8">
          <AgentBuilder
            onAgentCreated={(agent) => navigate(`/chat/${agent.id}`)}
            onCancel={() => setShowBuilder(false)}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 overflow-x-hidden">
      {/* Navigation */}
      <nav className={`
        fixed top-0 left-0 right-0 z-50 transition-all duration-500
        ${scrolled ? 'bg-gray-950/90 backdrop-blur-lg border-b border-gray-800' : 'bg-transparent'}
      `}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Hexagon className="w-10 h-10 text-purple-500" />
            <span className="text-2xl font-black text-white">
              Hamdy<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">.ai</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {['المميزات', 'الوكلاء', 'الأسعار', 'ابدأ'].map((item) => (
              <button key={item} className="text-gray-300 hover:text-white font-medium transition">
                {item}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/auth')}
              className="px-6 py-2 border border-gray-600 text-gray-300 rounded-xl font-medium hover:border-white hover:text-white transition"
            >
              تسجيل دخول
            </button>
            <button
              onClick={() => setShowBuilder(true)}
              className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-bold hover:shadow-lg hover:shadow-purple-500/25 transition"
            >
              ابدأ الآن
            </button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <Hero onStart={() => setShowBuilder(true)} />

      {/* Features */}
      <section className="py-32 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black text-white mb-4">✨ مميزات لا مثيل لها</h2>
            <p className="text-xl text-gray-400">تقنية متقدمة تجمع بين القوة والبساطة</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map((f, i) => (
              <FeatureCard key={i} {...f} />
            ))}
          </div>
        </div>
      </section>

      {/* Agent Types */}
      <section className="py-32 px-6 bg-gray-900/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black text-white mb-4">🤖 14+ نوع من الوكلاء</h2>
            <p className="text-xl text-gray-400">كل وكيل متخصص في مجاله</p>
          </div>

          <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-7 gap-4">
            {AGENT_TYPES.map((a) => (
              <AgentCard key={a.type} {...a} />
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-32 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black text-white mb-4">💰 أسعار مرنة</h2>
            <p className="text-xl text-gray-400">اختر الخطة المناسبة لك</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {PRICING.map((p, i) => (
              <PricingCard key={i} {...p} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="relative p-12 rounded-3xl bg-gradient-to-br from-purple-900/50 to-blue-900/50 border border-purple-500/30">
            <h2 className="text-5xl font-black text-white mb-6">🚀 ابدأ رحلتك الآن</h2>
            <p className="text-xl text-gray-300 mb-8">انضم لآلاف المطورين واستخدم أقوى مصنع وكلاء</p>
            <button
              onClick={() => setShowBuilder(true)}
              className="px-12 py-5 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl text-xl font-bold hover:scale-105 transition"
            >
              ابدأ مجاناً
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-gray-800">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <Hexagon className="w-8 h-8 text-purple-500" />
              <span className="text-xl font-bold text-white">Hamdy<span className="text-purple-500">.ai</span></span>
            </div>
            <div className="flex items-center gap-6 text-gray-400">
              <a href="#" className="hover:text-white transition">سياسة الخصوصية</a>
              <a href="#" className="hover:text-white transition">الشروط</a>
            </div>
            <p className="text-gray-500">© 2026 Hamdy AI Factory</p>
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateY(-100vh); opacity: 0; }
        }
      `}</style>
    </div>
  );
}
