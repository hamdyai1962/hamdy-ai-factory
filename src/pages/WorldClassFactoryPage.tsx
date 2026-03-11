// ============================================
// 🌍 WORLD'S #1 AI FACTORY PAGE
// Ultimate Advanced Platform
// ============================================

import { useState } from 'react';
import { getWorldClassFactory, getFactoryStats } from '../lib/worldClassFactory';

export default function WorldClassFactoryPage() {
  const [activeTab, setActiveTab] = useState<'systems' | 'stats' | 'vision'>('systems');
  
  const factory = getWorldClassFactory();
  const stats = getFactoryStats();
  
  const systems = [
    { key: 'quantumAI', data: factory.systems.quantumAI, icon: '⚛️', color: 'from-purple-600 to-indigo-600' },
    { key: 'neuralArchitecture', data: factory.systems.neuralArchitecture, icon: '🧠', color: 'from-blue-600 to-cyan-600' },
    { key: 'collaboration', data: factory.systems.collaboration, icon: '🤝', color: 'from-green-600 to-emerald-600' },
    { key: 'monitoring', data: factory.systems.monitoring, icon: '🌍', color: 'from-teal-600 to-cyan-600' },
    { key: 'security', data: factory.systems.security, icon: '🛡️', color: 'from-red-600 to-orange-600' },
    { key: 'analytics', data: factory.systems.analytics, icon: '📊', color: 'from-amber-600 to-yellow-600' },
    { key: 'crossPlatform', data: factory.systems.crossPlatform, icon: '🔗', color: 'from-cyan-600 to-blue-600' },
    { key: 'agentBuilder', data: factory.systems.agentBuilder, icon: '🏗️', color: 'from-violet-600 to-purple-600' },
    { key: 'training', data: factory.systems.training, icon: '🎓', color: 'from-emerald-600 to-teal-600' },
    { key: 'innovation', data: factory.systems.innovation, icon: '💡', color: 'from-yellow-600 to-amber-600' },
  ];

  return (
    <div className="min-h-screen bg-black text-white" dir="rtl">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900 py-24 relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <div className="text-8xl mb-6">🌟</div>
          <h1 className="text-6xl md:text-7xl font-black mb-4">
            <span className="bg-gradient-to-r from-purple-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
              المصنع الأعلى في العالم
            </span>
          </h1>
          <p className="text-3xl text-gray-200 mb-4">
            {factory.name}
          </p>
          <p className="text-xl text-gray-400 mb-8">
            {factory.description} - {factory.version}
          </p>
          
          {/* Hero Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            <div className="p-6 rounded-2xl bg-white/10 backdrop-blur border border-white/20">
              <div className="text-4xl font-bold text-purple-400">{stats.agents}</div>
              <div className="text-sm text-gray-300">وكيل ذكي</div>
            </div>
            <div className="p-6 rounded-2xl bg-white/10 backdrop-blur border border-white/20">
              <div className="text-4xl font-bold text-cyan-400">{stats.tools}</div>
              <div className="text-sm text-gray-300">أداة متقدمة</div>
            </div>
            <div className="p-6 rounded-2xl bg-white/10 backdrop-blur border border-white/20">
              <div className="text-4xl font-bold text-green-400">{stats.users}</div>
              <div className="text-sm text-gray-300">مستخدم</div>
            </div>
            <div className="p-6 rounded-2xl bg-white/10 backdrop-blur border border-white/20">
              <div className="text-4xl font-bold text-yellow-400">{stats.uptime}</div>
              <div className="text-sm text-gray-300">تشغيل</div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white/5 border-b border-white/10 sticky top-0 z-50 backdrop-blur">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-2 px-6 py-4">
          <button
            onClick={() => setActiveTab('systems')}
            className={`px-6 py-3 font-bold rounded-xl transition ${
              activeTab === 'systems' 
                ? 'bg-gradient-to-r from-purple-600 to-cyan-600 text-white' 
                : 'bg-white/10 text-gray-300 hover:bg-white/20'
            }`}
          >
            🔬 الأنظمة العشرة
          </button>
          <button
            onClick={() => setActiveTab('stats')}
            className={`px-6 py-3 font-bold rounded-xl transition ${
              activeTab === 'stats' 
                ? 'bg-gradient-to-r from-purple-600 to-cyan-600 text-white' 
                : 'bg-white/10 text-gray-300 hover:bg-white/20'
            }`}
          >
            📊 الإحصائيات
          </button>
          <button
            onClick={() => setActiveTab('vision')}
            className={`px-6 py-3 font-bold rounded-xl transition ${
              activeTab === 'vision' 
                ? 'bg-gradient-to-r from-purple-600 to-cyan-600 text-white' 
                : 'bg-white/10 text-gray-300 hover:bg-white/20'
            }`}
          >
            🚀 الرؤية
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {activeTab === 'systems' && (
          <div className="grid md:grid-cols-2 gap-6">
            {systems.map((sys: any, index: number) => (
              <div key={sys.key} className={`p-8 rounded-3xl bg-gradient-to-br ${sys.color} bg-opacity-10 border border-white/10 hover:border-white/30 transition hover:scale-[1.02]`}>
                <div className="flex items-start gap-4">
                  <div className="text-5xl">{sys.icon}</div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-2xl font-bold">{sys.data.name}</h3>
                      <span className="px-3 py-1 rounded-full bg-white/10 text-xs">#{index + 1}</span>
                    </div>
                    <p className="text-gray-300 mb-4">{sys.data.description}</p>
                    
                    {sys.data.metrics && (
                      <div className="grid grid-cols-2 gap-2">
                        {Object.entries(sys.data.metrics).slice(0, 4).map(([key, value]) => (
                          <div key={key} className="p-2 rounded-lg bg-white/5">
                            <div className="text-lg font-bold text-white">{String(value)}</div>
                            <div className="text-xs text-gray-400">{key.replace(/_/g, ' ')}</div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'stats' && (
          <div className="grid md:grid-cols-3 gap-4">
            {Object.entries(stats).map(([key, value]) => (
              <div key={key} className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-purple-500/30 transition">
                <div className="text-5xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                  {String(value)}
                </div>
                <div className="text-gray-400 mt-3 text-lg">{key.replace(/([A-Z])/g, ' $1').trim()}</div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'vision' && (
          <div className="space-y-8">
            <div className="p-8 rounded-3xl bg-gradient-to-r from-purple-600/20 to-cyan-600/20 border border-white/10">
              <h2 className="text-4xl font-bold mb-6 flex items-center gap-4">
                <span>🚀</span> الرؤية المستقبلية
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-purple-400">السنوات 2026-2027</h3>
                  <ul className="space-y-3 text-lg text-gray-300">
                    <li>✅ إطلاق 10 ملايين وكيل ذكي</li>
                    <li>✅ التكامل الكمومي الكامل</li>
                    <li>✅ حضور في 200 دولة</li>
                    <li>✅ 1 تريليون طلب/يوم</li>
                  </ul>
                </div>
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-cyan-400">السنوات 2027-2030</h3>
                  <ul className="space-y-3 text-lg text-gray-300">
                    <li>🎯 الوصول للذكاء الاصطناعي العام (AGI)</li>
                    <li>🎯 الوكلاء ذاتي التعلم</li>
                    <li>🎯 بنية كمومية كاملة</li>
                    <li>🎯 ابتكار مستمر ذاتي</li>
                  </ul>
                </div>
              </div>
            </div>
            
            <div className="p-8 rounded-3xl bg-white/5 border border-white/10">
              <h2 className="text-3xl font-bold mb-6 text-center">🌍 هدفنا</h2>
              <p className="text-2xl text-center text-gray-300 leading-relaxed">
                أن نصبح <span className="text-purple-400 font-bold">أقوى منظومة ذكاء اصطناعي في العالم</span>، 
                قادرة على حل أعقد المشاكل البشرية، وتسريع الاكتشافات العلمية، 
                وتمكين البشرية من مستقبل أفضل من خلال الذكاء الاصطناعي.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
