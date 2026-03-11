// ============================================
// 🚀 SUPER ULTIMATE AI FACTORY PAGE
// Infinity Version - World's #1
// ============================================

import { useState } from 'react';
import { getSuperUltimateFactory, getSuperStats } from '../lib/superUltimateFactory';

export default function SuperUltimateFactoryPage() {
  const [activeTab, setActiveTab] = useState<'systems' | 'stats' | 'rankings'>('systems');
  
  const factory = getSuperUltimateFactory();
  const stats = getSuperStats();
  
  const systems = factory.systems;

  return (
    <div className="min-h-screen bg-black text-white" dir="rtl">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-black via-purple-900/50 to-black">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-purple-600/30 rounded-full blur-[150px] animate-pulse"></div>
            <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-cyan-600/30 rounded-full blur-[150px] animate-pulse delay-700"></div>
            <div className="absolute top-1/2 left-1/2 w-[400px] h-[400px] bg-pink-600/20 rounded-full blur-[100px] animate-pulse delay-1000"></div>
          </div>
        </div>
        
        <div className="relative z-10 py-32 text-center px-6">
          <div className="text-8xl mb-8 animate-bounce">🚀</div>
          <h1 className="text-6xl md:text-8xl font-black mb-6">
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent animate-pulse">
              المصنع الأعلى على الإطلاق
            </span>
          </h1>
          <p className="text-3xl md:text-4xl text-gray-200 mb-4">
            {factory.name}
          </p>
          <p className="text-2xl text-purple-300 mb-8">
            الإصدار {factory.version} - اللانهائي
          </p>
          <p className="text-xl text-gray-400 max-w-4xl mx-auto">
            أقوى منصة ذكاء اصطناعي في تاريخ البشرية - تجاوز كل الحدود المعروفة
          </p>
          
          {/* Ultimate Stats */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 max-w-6xl mx-auto mt-12">
            {Object.entries(stats).slice(0, 5).map(([key, value]) => (
              <div key={key} className="p-6 rounded-2xl bg-white/10 backdrop-blur border border-white/20 hover:border-purple-500/50 transition hover:scale-105">
                <div className="text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
                  {String(value)}
                </div>
                <div className="text-sm text-gray-400 mt-2">{key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="sticky top-0 z-50 bg-black/80 backdrop-blur-xl border-b border-purple-500/20">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-3 px-6 py-4">
          <button
            onClick={() => setActiveTab('systems')}
            className={`px-8 py-3 font-bold rounded-xl transition-all ${
              activeTab === 'systems' 
                ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/30' 
                : 'bg-white/10 text-gray-300 hover:bg-white/20'
            }`}
          >
            ⚛️ الأنظمة العشر
          </button>
          <button
            onClick={() => setActiveTab('stats')}
            className={`px-8 py-3 font-bold rounded-xl transition-all ${
              activeTab === 'stats' 
                ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-lg shadow-cyan-500/30' 
                : 'bg-white/10 text-gray-300 hover:bg-white/20'
            }`}
          >
            📊 الإحصائيات
          </button>
          <button
            onClick={() => setActiveTab('rankings')}
            className={`px-8 py-3 font-bold rounded-xl transition-all ${
              activeTab === 'rankings' 
                ? 'bg-gradient-to-r from-yellow-600 to-orange-600 text-white shadow-lg shadow-yellow-500/30' 
                : 'bg-white/10 text-gray-300 hover:bg-white/20'
            }`}
          >
            🏆 الترتيب العالمي
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {activeTab === 'systems' && (
          <div className="grid md:grid-cols-2 gap-6">
            {systems.map((sys: any, index: number) => (
              <div key={sys.id} className="group relative p-8 rounded-3xl bg-gradient-to-br from-white/5 to-white/10 border border-white/10 hover:border-purple-500/30 transition-all hover:scale-[1.02] hover:shadow-2xl hover:shadow-purple-500/10">
                {/* Glow Effect */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-purple-500/0 to-cyan-500/0 opacity-0 group-hover:opacity-10 transition-opacity"></div>
                
                <div className="relative flex items-start gap-6">
                  <div className="text-6xl p-4 rounded-2xl bg-gradient-to-br from-purple-500/20 to-cyan-500/20">
                    {sys.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-2xl font-bold">{sys.name}</h3>
                      <span className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 text-sm">
                        #{index + 1}
                      </span>
                    </div>
                    <p className="text-gray-400 mb-4 text-lg">{sys.description || sys.nameAr}</p>
                    
                    {/* Performance Metrics */}
                    {sys.performance && (
                      <div className="grid grid-cols-2 gap-2">
                        {Object.entries(sys.performance).slice(0, 4).map(([key, value]) => (
                          <div key={key} className="p-3 rounded-xl bg-white/5">
                            <div className="text-lg font-bold text-cyan-400">{String(value)}</div>
                            <div className="text-xs text-gray-500">{key.replace(/_/g, ' ')}</div>
                          </div>
                        ))}
                      </div>
                    )}
                    
                    {sys.metrics && (
                      <div className="grid grid-cols-2 gap-2">
                        {Object.entries(sys.metrics).slice(0, 4).map(([key, value]) => (
                          <div key={key} className="p-3 rounded-xl bg-white/5">
                            <div className="text-lg font-bold text-purple-400">{String(value)}</div>
                            <div className="text-xs text-gray-500">{key.toUpperCase()}</div>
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
          <div className="grid md:grid-cols-3 gap-6">
            {Object.entries(stats).map(([key, value]) => (
              <div key={key} className="p-8 rounded-3xl bg-gradient-to-br from-purple-600/10 to-cyan-600/10 border border-white/10 hover:border-purple-500/30 transition">
                <div className="text-5xl font-black bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent mb-4">
                  {String(value)}
                </div>
                <div className="text-xl text-gray-400">{key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}</div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'rankings' && (
          <div className="space-y-8">
            <div className="p-8 rounded-3xl bg-gradient-to-r from-yellow-600/20 to-orange-600/20 border border-yellow-500/30">
              <h2 className="text-4xl font-bold mb-8 text-center">🏆 الترتيب العالمي #1</h2>
              <div className="grid md:grid-cols-5 gap-4">
                {Object.entries(factory.rankings).map(([key, value]) => (
                  <div key={key} className="p-6 rounded-2xl bg-white/10 text-center">
                    <div className="text-6xl font-black text-yellow-400">#{value}</div>
                    <div className="text-gray-400 mt-2 capitalize">{key}</div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-8 rounded-3xl bg-white/5 border border-white/10">
                <h3 className="text-2xl font-bold mb-4">🎯 القدرات اللانهائية</h3>
                <ul className="space-y-3">
                  {factory.capabilities.map((cap: string, i: number) => (
                    <li key={i} className="flex items-center gap-3 text-lg">
                      <span className="text-purple-400">✓</span>
                      <span>{cap.replace(/_/g, ' ')}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="p-8 rounded-3xl bg-white/5 border border-white/10">
                <h3 className="text-2xl font-bold mb-4">🚀 ما يميزنا</h3>
                <ul className="space-y-3 text-lg text-gray-300">
                  <li>✨ يتجاوز كل الحدود المعروفة</li>
                  <li>⚡ سرعة لا نهائية</li>
                  <li>🧠 ذكاء غير محدود</li>
                  <li>🌌 معرفة شاملة للكون</li>
                  <li>💫 إبداع لا نهائي</li>
                  <li>🎭 فهم عاطفي عميق</li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
