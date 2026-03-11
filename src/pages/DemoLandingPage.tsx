// ============================================
// DEMO LANDING PAGE
// Works without backend - standalone demo
// ============================================

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AgentBuilder from '../components/agents/AgentBuilder';

const FEATURES = [
  { icon: '🧠', title: '14+ نوع وكيل', desc: 'من المستشار القانوني إلى المبرمج المحترف' },
  { icon: '🔍', title: 'بحث دلالي RAG', desc: 'ارفع مستنداتك والوكيل يفهمها' },
  { icon: '🤖', title: 'وكلاء ذاتيين', desc: 'مهام معقدة تُنجز تلقائياً' },
  { icon: '👥', title: 'Multi-Agent', desc: 'وكلاء يعملون معاً كفريق' },
  { icon: '🔒', title: 'أمان مؤسسي', desc: 'تشفير AES-256 + JWT' },
  { icon: '🌐', title: 'عربي بالكامل', desc: 'واجهة وذكاء اصطناعي عربي' },
];

const AGENT_TYPES = [
  { type: 'general', icon: '🤖', name: 'مساعد عام' },
  { type: 'coder', icon: '💻', name: 'مبرمج' },
  { type: 'researcher', icon: '🔍', name: 'باحث' },
  { type: 'analyst', icon: '📊', name: 'محلل' },
  { type: 'creative', icon: '🎨', name: 'مبدع' },
  { type: 'translator', icon: '🌐', name: 'مترجم' },
  { type: 'designer', icon: '🎯', name: 'مصمم' },
  { type: 'educator', icon: '📚', name: 'معلم' },
  { type: 'legal', icon: '⚖️', name: 'قانوني' },
  { type: 'medical', icon: '🏥', name: 'طبي' },
  { type: 'financial', icon: '💰', name: 'مالي' },
  { type: 'autonomous', icon: '🚀', name: 'ذاتي' },
  { type: 'storyteller', icon: '📖', name: 'حكّاء' },
  { type: 'project_manager', icon: '📋', name: 'مدير مشاريع' },
];

export default function DemoLandingPage() {
  const [showBuilder, setShowBuilder] = useState(false);
  const navigate = useNavigate();

  if (showBuilder) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white border-b border-gray-200 p-4">
          <div className="max-w-6xl mx-auto flex items-center justify-between">
            <button
              onClick={() => setShowBuilder(false)}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-800"
            >
              <span>←</span> رجوع للصفحة الرئيسية
            </button>
            <h1 className="text-xl font-bold">🏭 مصنع الوكلاء الذكيين</h1>
            <div></div>
          </div>
        </div>
        <div className="py-8">
          <AgentBuilder
            onAgentCreated={(agent) => {
              navigate(`/chat/${agent.id}`);
            }}
            onCancel={() => setShowBuilder(false)}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)' }}>
      {/* Header */}
      <header className="p-4 border-b border-gray-800">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-3xl">🏭</span>
            <span className="text-2xl font-bold text-white">Hamdy.ai</span>
          </div>
          <button
            onClick={() => setShowBuilder(true)}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition"
          >
            🚀 ابدأ الآن
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="py-20 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/20 text-blue-400 text-sm mb-6">
            ✨ الإصدار 4.0 - مجاني بالكامل
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black mb-4">
            <span className="text-white">مصنع </span>
            <span className="text-blue-400" style={{ textShadow: '0 0 30px rgba(59,130,246,0.5)' }}>الوكلاء</span>
          </h1>
          <p className="text-2xl md:text-3xl font-bold text-gray-300 mb-3">الذكاء الاصطناعي رقم 1 عالمياً</p>
          <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto">
            ابنِ وكيلاً ذكياً متخصصاً في دقائق، بدون سطر كود واحد.
            14+ نوع وكيل، RAG متقدم، Multi-Agent
          </p>
          
          <div className="flex gap-4 justify-center flex-wrap mb-12">
            <button
              onClick={() => setShowBuilder(true)}
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl text-lg font-bold hover:from-blue-700 hover:to-purple-700 transition glow-box flex items-center gap-2"
            >
              🚀 ابدأ مجاناً الآن
            </button>
            <button
              onClick={() => navigate('/maintenance')}
              className="px-8 py-4 border border-red-500 text-red-400 rounded-xl text-lg font-bold hover:bg-red-900/30 transition flex items-center gap-2"
            >
              🤖 منظومة الصيانة
            </button>
            <button
              onClick={() => navigate('/swarm')}
              className="px-8 py-4 border border-purple-500 text-purple-400 rounded-xl text-lg font-bold hover:bg-purple-900/30 transition flex items-center gap-2"
            >
              🕸️ أسراب الوكلاء
            </button>
          </div>

          <div className="flex gap-8 justify-center">
            <div><p className="text-3xl font-bold text-blue-400">14+</p><p className="text-gray-500 text-sm">نوع وكيل</p></div>
            <div><p className="text-3xl font-bold text-purple-400">100%</p><p className="text-gray-500 text-sm">مجاني</p></div>
            <div><p className="text-3xl font-bold text-green-400">عربي</p><p className="text-gray-500 text-sm">محلي</p></div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12 text-white">لماذا Hamdy.ai؟</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {FEATURES.map(({ icon, title, desc }) => (
            <div key={title} className="p-6 bg-gray-800/50 rounded-xl border border-gray-700 hover:border-blue-500/50 transition group">
              <div className="text-4xl mb-4 group-hover:scale-110 transition">{icon}</div>
              <h3 className="text-xl font-bold mb-2 text-white">{title}</h3>
              <p className="text-gray-400">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Agent Types */}
      <section className="py-20 px-4 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12 text-white">أنواع الوكلاء المتاحة</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
          {AGENT_TYPES.map(({ icon, name, type }) => (
            <button
              key={type}
              onClick={() => {
                // Navigate to builder with pre-selected type
                setShowBuilder(true);
              }}
              className="p-4 bg-gray-800/50 rounded-xl border border-gray-700 hover:border-blue-500/50 text-center transition cursor-pointer hover:scale-105"
            >
              <div className="text-3xl mb-2">{icon}</div>
              <p className="text-white text-sm">{name}</p>
            </button>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 px-4 max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12 text-white">كيف يعمل؟</h2>
        <div className="space-y-4">
          {[
            { step: '1', title: 'صف الوكيل', desc: 'اكتب وصفاً نصياً للوكيل الذي تريده' },
            { step: '2', title: 'بنائه تلقائياً', desc: 'سنقوم ببناء الوكيل مع جميع الإعدادات' },
            { step: '3', title: 'ابدأ المحادثة', desc: 'تحدث مع الوكيل مباشرة' },
            { step: '4', title: 'شاركه مع العالم', desc: 'انشر الوكيل получи ссылку للمشاركة' },
          ].map(({ step, title, desc }) => (
            <div key={step} className="flex items-center gap-4 p-4 bg-gray-800/30 rounded-xl">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                {step}
              </div>
              <div>
                <h3 className="text-white font-bold">{title}</h3>
                <p className="text-gray-400 text-sm">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 text-center">
        <h2 className="text-3xl font-bold mb-4 text-white">ابدأ رحلتك مع الذكاء الاصطناعي</h2>
        <p className="text-gray-400 mb-8">لا تحتاج بطاقة ائتمان - مجاني للأبد</p>
        <button
          onClick={() => setShowBuilder(true)}
          className="px-10 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl text-xl font-bold hover:from-blue-700 hover:to-purple-700 transition glow-box inline-flex items-center gap-2"
        >
          🚀 سجّل مجاناً الآن
        </button>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-gray-800 text-center text-gray-500 text-sm">
        <p>© 2026 Hamdy.ai | صُنع في مصر 🇪🇬 بحب | الإصدار 4.0</p>
      </footer>
    </div>
  );
}
