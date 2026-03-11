// ============================================
// 🏭 FACTORY FEATURES SHOWCASE
// All Advanced Technologies & Capabilities
// ============================================

import { useState } from 'react';
import { agentFactory, agentEngine, GLOBAL_TOOLS } from '../lib/advancedAgentSystem';

export default function FactoryFeaturesPage() {
  const [activeTab, setActiveTab] = useState<'features' | 'tools' | 'tech'>('features');

  const features = agentFactory.getAllFeatures();

  const technologies = [
    { name: 'GPT-4', category: 'نماذج اللغة', icon: '🧠', status: 'متصل' },
    { name: 'Claude', category: 'نماذج اللغة', icon: '🧠', status: 'متصل' },
    { name: 'Vector Database', category: 'قواعد البيانات', icon: '🗄️', status: 'متصل' },
    { name: 'RAG Pipeline', category: 'البحث الدلالي', icon: '🔍', status: 'متصل' },
    { name: 'Agent Framework', category: 'إطار الوكلاء', icon: '🤖', status: 'متصل' },
    { name: 'Tool Registry', category: 'الأدوات', icon: '🔧', status: 'متصل' },
    { name: 'Memory System', category: 'الذاكرة', icon: '💾', status: 'متصل' },
    { name: 'Multi-Modal', category: 'الوسائط', icon: '🎨', status: 'متصل' },
    { name: 'Function Calling', category: 'الدوال', icon: '📞', status: 'متصل' },
    { name: 'Streaming', category: 'البث', icon: '📡', status: 'متصل' },
    { name: 'Chain of Thought', category: 'التفكير', icon: '💭', status: 'متصل' },
    { name: 'Auto-Scaling', category: 'التوسع', icon: '📈', status: 'متصل' },
  ];

  return (
    <div className="min-h-screen bg-black text-white" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-900 via-pink-900 to-purple-900 py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="text-6xl mb-4">🏭</div>
          <h1 className="text-5xl font-black mb-4">
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
              مصنع الوكلاء الذكيين
            </span>
          </h1>
          <p className="text-xl text-purple-200 mb-8">
            كل التقنيات الحديثة والمتقدمة في مكان واحد
          </p>
          
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            <div className="bg-white/10 backdrop-blur rounded-xl p-4">
              <div className="text-3xl font-bold text-green-400">12</div>
              <div className="text-sm text-purple-200">تقنيات متقدمة</div>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-xl p-4">
              <div className="text-3xl font-bold text-blue-400">12</div>
              <div className="text-sm text-purple-200">أداة عالمية</div>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-xl p-4">
              <div className="text-3xl font-bold text-pink-400">14+</div>
              <div className="text-sm text-purple-200">نوع وكيل</div>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-xl p-4">
              <div className="text-3xl font-bold text-yellow-400">∞</div>
              <div className="text-sm text-purple-200">إمكانيات</div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-white/10 bg-white/5">
        <div className="max-w-7xl mx-auto flex">
          <TabButton active={activeTab === 'features'} onClick={() => setActiveTab('features')}>
            ✨ الميزات
          </TabButton>
          <TabButton active={activeTab === 'tools'} onClick={() => setActiveTab('tools')}>
            🔧 الأدوات
          </TabButton>
          <TabButton active={activeTab === 'tech'} onClick={() => setActiveTab('tech')}>
            💻 التقنيات
          </TabButton>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto p-6">
        {/* Features Tab */}
        {activeTab === 'features' && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Object.entries(features).map(([key, feature]: [string, any]) => (
              <FeatureCard key={key} name={key} feature={feature} />
            ))}
          </div>
        )}

        {/* Tools Tab */}
        {activeTab === 'tools' && (
          <div className="space-y-3">
            <h2 className="text-2xl font-bold mb-6">🔧 الأدوات المتاحة لكل وكيل</h2>
            {GLOBAL_TOOLS.map((tool, i) => (
              <div key={tool.id} className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-purple-500/30 transition">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center text-2xl">
                      {i + 1}
                    </div>
                    <div>
                      <div className="font-bold text-lg">{tool.name}</div>
                      <div className="text-sm text-gray-400">{tool.description}</div>
                    </div>
                  </div>
                  <div className="px-3 py-1 bg-green-900/50 text-green-400 rounded-full text-sm">
                    ✅ متاح
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tech Tab */}
        {activeTab === 'tech' && (
          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4">
            {technologies.map((tech, i) => (
              <div key={i} className="p-6 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 hover:border-purple-500/50 transition">
                <div className="text-4xl mb-3">{tech.icon}</div>
                <div className="font-bold text-lg mb-1">{tech.name}</div>
                <div className="text-sm text-gray-400 mb-3">{tech.category}</div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                  <span className="text-green-400 text-sm">{tech.status}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* All Agents Have These */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="p-8 rounded-3xl bg-gradient-to-r from-purple-900/50 via-pink-900/50 to-purple-900/50 border border-white/20">
          <h2 className="text-3xl font-black text-center mb-8">
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              كل وكيل يتم بناؤه يحتوي على:
            </span>
          </h2>
          
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { icon: '🧠', title: 'ذكاء متقدم', desc: 'GPT-4 + Claude' },
              { icon: '💾', title: 'ذاكرة مستمرة', desc: 'تذكر كل شيء' },
              { icon: '🔍', title: 'بحث RAG', desc: 'فهم المستندات' },
              { icon: '🔧', title: '12+ أداة', desc: 'تنفيذ أي مهمة' },
              { icon: '💬', title: 'متعدد الوسائط', desc: 'نص وصوت وصورة' },
              { icon: '🎯', title: 'استقلالية', desc: 'يعمل تلقائياً' },
              { icon: '📚', title: 'تعلم مستمر', desc: 'يتحسن مع الوقت' },
              { icon: '🚀', title: '128K نافذة', desc: 'سياق كبير' },
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="text-4xl mb-2">{item.icon}</div>
                <div className="font-bold">{item.title}</div>
                <div className="text-sm text-gray-400">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function TabButton({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={`px-8 py-4 font-bold transition border-b-2 ${
        active ? 'text-pink-400 border-pink-400 bg-white/5' : 'text-gray-400 border-transparent hover:text-white'
      }`}
    >
      {children}
    </button>
  );
}

function FeatureCard({ name, feature }: { name: string; feature: any }) {
  return (
    <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-purple-500/30 transition">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-bold text-lg">{feature.name}</h3>
        <span className="text-2xl">
          {feature.name.includes('التفكير') ? '💭' :
           feature.name.includes('الذاكرة') ? '💾' :
           feature.name.includes('RAG') ? '🔍' :
           feature.name.includes('الأدوات') ? '🔧' :
           feature.name.includes('متعدد') ? '🎨' :
           feature.name.includes('الاستقلالية') ? '🚀' :
           feature.name.includes('التعلم') ? '📚' :
           feature.name.includes('البث') ? '📡' :
           feature.name.includes('استدعاء') ? '📞' :
           feature.name.includes('JSON') ? '📋' :
           '✨'}
        </span>
      </div>
      <p className="text-sm text-gray-400 mb-4">{feature.description}</p>
      <div className="flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-green-400"></span>
        <span className="text-green-400 text-sm">مفعّل</span>
      </div>
    </div>
  );
}
