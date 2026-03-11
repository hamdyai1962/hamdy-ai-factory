// ============================================
// 🌟 SUPER ULTIMATE LANDING PAGE
// Next-Gen AI Factory - Jaw-Dropping Design
// ============================================

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Brain, Sparkles, Rocket, Shield, Zap, Globe, 
  Cpu, Layers, Users, MessageCircle, ChevronRight,
  Star, ArrowRight, Play, Check, Hexagon
} from 'lucide-react';
import AgentBuilder from '../components/agents/AgentBuilder';

const FEATURES = [
  { 
    icon: Brain, 
    title: '🧠 ذكاء فائق', 
    desc: 'نماذج لغوية متقدمة تفهم وت思考 وتستجيب',
    gradient: 'from-purple-500 to-pink-500'
  },
  { 
    icon: Sparkles, 
    title: '✨ RAG متقدم', 
    desc: 'ارفع مستنداتك والوكيل يفهمها بالكامل',
    gradient: 'from-cyan-500 to-blue-500'
  },
  { 
    icon: Users, 
    title: '👥 Multi-Agent', 
    desc: 'وكلاء متعددون يتعاونون كفريق واحد',
    gradient: 'from-green-500 to-emerald-500'
  },
  { 
    icon: Rocket, 
    title: '🚀 وكلاء ذاتيين', 
    desc: 'مهام معقدة تُنجز تلقائياً بدون تدخل',
    gradient: 'from-orange-500 to-red-500'
  },
  { 
    icon: Shield, 
    title: '🔒 أمان عسكري', 
    desc: 'تشفير AES-256 + JWT + OAuth2',
    gradient: 'from-blue-500 to-indigo-500'
  },
  { 
    icon: Globe, 
    title: '🌐 عربي 100%', 
    desc: 'واجهة وإلهام عربي بالكامل',
    gradient: 'from-amber-500 to-yellow-500'
  },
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
  { value: '14+', label: 'نوع وكيل', icon: Brain },
  { value: '100%', label: 'مجاني', icon: Zap },
  { value: '∞', label: 'إمكانيات', icon: Infinity },
  { value: '🌍', label: 'عالمي', icon: Globe },
];

const TESTIMONIALS = [
  { name: 'أحمد محمد', role: 'مطور برمجيات', text: 'أفضل مصنع وكلاء جربته!', avatar: '👨‍💻' },
  { name: 'سارة خالد', role: 'مديرة تسويق', text: 'غيّر طريقة عملي تماماً', avatar: '👩‍💼' },
  { name: 'محمد علي', role: 'رجل أعمال', text: 'استثمار رائع للوقت', avatar: '👨‍💼' },
];

// Animated background particles
function FloatingParticles() {
  const particles = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 4 + 1,
    duration: Math.random() * 20 + 10,
    delay: Math.random() * 5,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full bg-gradient-to-r from-blue-400 to-purple-500 opacity-20"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            animation: `float ${p.duration}s ease-in-out infinite`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

// Neon button component
function NeonButton({ children, onClick, primary = true, className = '' }: { 
  children: React.ReactNode; 
  onClick?: () => void; 
  primary?: boolean;
  className?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`
        relative px-8 py-4 rounded-xl font-bold text-lg
        transition-all duration-300 ease-out
        hover:scale-105 hover:shadow-lg
        ${primary 
          ? 'bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 text-white shadow-blue-500/25 hover:shadow-purple-500/50' 
          : 'border-2 border-gray-600 text-gray-300 hover:border-white hover:text-white hover:bg-white/5'
        }
        ${className}
      `}
      style={{
        boxShadow: primary ? '0 0 20px rgba(139, 92, 246, 0.3)' : 'none',
      }}
    >
      <span className="relative z-10 flex items-center gap-2">
        {children}
      </span>
      {primary && (
        <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full hover:translate-x-full transition-transform duration-700" />
      )}
    </button>
  );
}

// Feature card with glass effect
function FeatureCard({ icon: Icon, title, desc, gradient }: { 
  icon: any; 
  title: string; 
  desc: string;
  gradient: string;
}) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`
        relative p-8 rounded-3xl backdrop-blur-sm
        bg-gray-900/50 border border-gray-700/50
        transition-all duration-500 cursor-pointer
        hover:border-transparent hover:shadow-2xl
        group
        ${isHovered ? 'scale-105' : 'scale-100'}
      `}
      style={{
        background: isHovered 
          ? `linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05))`
          : 'rgba(17, 24, 39, 0.8)',
        boxShadow: isHovered ? '0 25px 50px -12px rgba(139, 92, 246, 0.25)' : 'none',
      }}
    >
      <div className={`
        w-16 h-16 rounded-2xl flex items-center justify-center mb-6
        bg-gradient-to-r ${gradient}
        group-hover:scale-110 group-hover:rotate-6 transition-all duration-300
      `}>
        <Icon className="w-8 h-8 text-white" />
      </div>
      
      <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 transition-all">
        {title}
      </h3>
      
      <p className="text-gray-400 text-lg leading-relaxed">
        {desc}
      </p>
      
      <div className={`
        absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100
        bg-gradient-to-r ${gradient} blur-xl -z-10
        transition-opacity duration-500
      `} />
    </div>
  );
}

// Agent type chip
function AgentChip({ icon, name, color }: { icon: string; name: string; color: string }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <button
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`
        relative p-4 rounded-2xl flex flex-col items-center gap-2
        transition-all duration-300 cursor-pointer
        ${isHovered ? 'scale-110' : 'scale-100'}
      `}
      style={{
        background: isHovered 
          ? `linear-gradient(135deg, var(--tw-gradient-from), var(--tw-gradient-to))`
          : 'rgba(31, 41, 55, 0.8)',
        border: '1px solid rgba(75, 85, 99, 0.5)',
      }}
    >
      <span className="text-4xl filter drop-shadow-lg">{icon}</span>
      <span className="text-sm font-medium text-gray-300">{name}</span>
      {isHovered && (
        <div className={`
          absolute inset-0 rounded-2xl opacity-30 blur-xl -z-10
          bg-gradient-to-r ${color}
        `} />
      )}
    </button>
  );
}

// Stats counter
function StatItem({ value, label, icon: Icon }: { value: string; label: string; icon: any }) {
  return (
    <div className="text-center">
      <div className="relative inline-flex">
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center mb-3 shadow-lg shadow-purple-500/30">
          <Icon className="w-10 h-10 text-white" />
        </div>
        <div className="absolute -top-1 -right-1 w-6 h-6 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
          <Star className="w-3 h-3 text-white fill-white" />
        </div>
      </div>
      <p className="text-4xl font-black text-white mb-1">{value}</p>
      <p className="text-gray-400 font-medium">{label}</p>
    </div>
  );
}

// Testimonial card
function TestimonialCard({ name, role, text, avatar }: { 
  name: string; role: string; text: string; avatar: string;
}) {
  return (
    <div className="p-6 rounded-2xl bg-gray-900/60 border border-gray-700/50 backdrop-blur-sm">
      <div className="flex items-center gap-4 mb-4">
        <span className="text-4xl">{avatar}</span>
        <div>
          <p className="font-bold text-white">{name}</p>
          <p className="text-gray-400 text-sm">{role}</p>
        </div>
      </div>
      <p className="text-gray-300 italic">"{text}"</p>
      <div className="flex gap-1 mt-4">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
        ))}
      </div>
    </div>
  );
}

export default function SuperLandingPage() {
  const [showBuilder, setShowBuilder] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (showBuilder) {
    return (
      <div className="min-h-screen bg-gray-950">
        <div className="bg-gray-900/80 backdrop-blur-lg border-b border-gray-800 p-4 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <button
              onClick={() => setShowBuilder(false)}
              className="flex items-center gap-2 text-gray-300 hover:text-white transition"
            >
              <ArrowRight className="w-5 h-5" />
              <span>رجوع للرئيسية</span>
            </button>
            <div className="flex items-center gap-2">
              <Hexagon className="w-8 h-8 text-purple-500" />
              <span className="text-xl font-bold text-white">🏭 Hamdy AI Factory</span>
            </div>
            <div className="w-32" />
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
      {/* Animated Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-gray-950 to-gray-950" />
        <FloatingParticles />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
      </div>

      {/* Navigation */}
      <nav className={`
        fixed top-0 left-0 right-0 z-50 transition-all duration-500
        ${scrolled ? 'bg-gray-950/80 backdrop-blur-lg border-b border-gray-800' : 'bg-transparent'}
      `}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Hexagon className="w-10 h-10 text-purple-500" />
              <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 text-white" />
            </div>
            <span className="text-2xl font-black text-white">
              Hamdy<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">.ai</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {['المميزات', 'الوكلاء', 'آراء العملاء', 'ابدأ'].map((item) => (
              <button
                key={item}
                className="text-gray-300 hover:text-white font-medium transition"
              >
                {item}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <NeonButton onClick={() => navigate('/auth')} primary={false}>
              تسجيل دخول
            </NeonButton>
            <NeonButton onClick={() => setShowBuilder(true)}>
              ابدأ الآن <Rocket className="w-5 h-5" />
            </NeonButton>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-32 px-6">
        <div className="max-w-6xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-blue-500/30 mb-8">
            <Sparkles className="w-5 h-5 text-purple-400" />
            <span className="text-purple-300 font-medium">🚀 الإصدار 4.0 - revolution in AI</span>
            <ChevronRight className="w-4 h-4 text-purple-400" />
          </div>

          {/* Main Title */}
          <h1 className="text-6xl md:text-8xl font-black mb-6 leading-tight">
            <span className="text-white">مصنع </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 animate-pulse">
              الوكلاء الأذكياء
            </span>
          </h1>

          <p className="text-2xl md:text-4xl font-bold text-gray-300 mb-4">
            🔥 الأكثر تقدماً في العالم
          </p>

          <p className="text-xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed">
            ابنِ وكلاء ذكاء اصطناعي متخصصين في ثوانٍ. 
            <span className="text-white font-bold"> 14+ نوع</span> من الوكلاء المتطورين -
            بدون كتابة أي كود برمجي
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-6 justify-center mb-16">
            <NeonButton onClick={() => setShowBuilder(true)}>
              <Zap className="w-6 h-6" />
              ابدأ مجاناً الآن
            </NeonButton>
            <NeonButton onClick={() => navigate('/factory')} primary={false}>
              <Play className="w-6 h-6" />
              شاهد العرض التوضيحي
            </NeonButton>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-8 md:gap-16">
            {STATS.map((stat) => (
              <StatItem key={stat.label} {...stat} />
            ))}
          </div>
        </div>

        {/* Hero Image/Preview */}
        <div className="max-w-5xl mx-auto mt-20">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-purple-500/20 border border-gray-800">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-purple-600/10" />
            <div className="p-8 bg-gray-900/90 backdrop-blur">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="mr-4 text-gray-500 font-mono text-sm">hamdy-ai-factory</span>
              </div>
              <pre className="text-left text-green-400 font-mono text-sm overflow-x-auto">
{`> إنشاء وكيل جديد...
✓ تم إنشاء الوكيل بنجاح!
✓ الاسم: مساعد قانوني متخصص
✓ القدرات: تحليل، بحث، كتابة
✓ الحالة: جاهز للاستخدام

> جاري تفعيل الوكيل...
✓ تم تفعيل الوكيل! 🧠`}
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-32 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black text-white mb-4">
              ✨ مميزات لا مثيل لها
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              تقنية متقدمة تجمع بين القوة والبساطة
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((feature, index) => (
              <FeatureCard key={index} {...feature} />
            ))}
          </div>
        </div>
      </section>

      {/* Agent Types */}
      <section className="py-32 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black text-white mb-4">
              🤖 14+ نوع من الوكلاء
            </h2>
            <p className="text-xl text-gray-400">
              كل وكيل متخصص في مجاله بأقصى كفاءة
            </p>
          </div>

          <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-7 gap-4">
            {AGENT_TYPES.map((agent) => (
              <AgentChip key={agent.type} {...agent} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black text-white mb-4">
              💬 آراء عملائنا
            </h2>
            <p className="text-xl text-gray-400">
              thousands من المستخدمين حول العالم
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <TestimonialCard key={i} {...t} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6 relative">
        <div className="max-w-4xl mx-auto text-center">
          <div className="relative p-12 rounded-3xl bg-gradient-to-br from-blue-900/50 to-purple-900/50 border border-blue-500/30">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-3xl blur-xl" />
            
            <h2 className="text-5xl font-black text-white mb-6 relative z-10">
              🚀 ابدأ رحلتك الآن
            </h2>
            <p className="text-xl text-gray-300 mb-8 relative z-10">
              انضم لآلاف المطورين واستخدم أقوى مصنع وكلاء ذكاء اصطناعي
            </p>
            
            <div className="flex flex-wrap gap-4 justify-center relative z-10">
              <NeonButton onClick={() => setShowBuilder(true)}>
                <Rocket className="w-6 h-6" />
                ابدأ مجاناً
              </NeonButton>
            </div>

            <div className="flex items-center justify-center gap-6 mt-8 text-gray-400">
              <span className="flex items-center gap-2"><Check className="w-5 h-5 text-green-400" /> مجاني</span>
              <span className="flex items-center gap-2"><Check className="w-5 h-5 text-green-400" /> بدون بطاقة</span>
              <span className="flex items-center gap-2"><Check className="w-5 h-5 text-green-400" /> فوري</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-gray-800">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <Hexagon className="w-8 h-8 text-purple-500" />
              <span className="text-xl font-bold text-white">
                Hamdy<span className="text-purple-500">.ai</span>
              </span>
            </div>
            
            <div className="flex items-center gap-6 text-gray-400">
              <a href="#" className="hover:text-white transition">سياسة الخصوصية</a>
              <a href="#" className="hover:text-white transition">الشروط</a>
              <a href="#" className="hover:text-white transition">تواصل معنا</a>
            </div>

            <p className="text-gray-500">© 2026 Hamdy AI Factory - صنع ب❤️للعالم</p>
          </div>
        </div>
      </footer>

      {/* Global Styles for Animations */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) translateX(0); }
          25% { transform: translateY(-20px) translateX(10px); }
          50% { transform: translateY(-10px) translateX(-10px); }
          75% { transform: translateY(-30px) translateX(5px); }
        }
      `}</style>
    </div>
  );
}
