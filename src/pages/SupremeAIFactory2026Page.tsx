// ============================================
// 🏆 SUPREME AI FACTORY 2026 PAGE
// Most Advanced AI Platform
// ============================================

import { useState } from 'react';
import { getSupremeFactory, getFactorySystems, getFactoryStats } from '../lib/supremeAIFactory2026';

export default function SupremeAIFactory2026Page() {
  const [activeTab, setActiveTab] = useState<'systems' | 'capabilities' | 'stats'>('systems');
  
  const factory = getSupremeFactory();
  const systems = getFactorySystems();
  const stats = getFactoryStats();

  const systemList = [
    { key: 'agentSwarm', data: systems.agentSwarm, icon: '🐝', color: 'from-yellow-500 to-orange-500' },
    { key: 'research', data: systems.research, icon: '🔬', color: 'from-teal-500 to-cyan-500' },
    { key: 'selfImproving', data: systems.selfImproving, icon: '🧬', color: 'from-purple-500 to-pink-500' },
    { key: 'tools', data: systems.tools, icon: '🛠️', color: 'from-blue-500 to-indigo-500' },
    { key: 'knowledge', data: systems.knowledge, icon: '🧠', color: 'from-emerald-500 to-green-500' },
  ];

  return (
    <div className="min-h-screen bg-black text-white" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-amber-900 via-yellow-900 to-amber-900 py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="text-6xl mb-4">🏆</div>
          <h1 className="text-6xl font-black mb-4">
            <span className="bg-gradient-to-r from-yellow-400 via-amber-400 to-yellow-400 bg-clip-text text-transparent">
              المصنع الأعلى للذكاء الاصطناعي
            </span>
          </h1>
          <p className="text-2xl text-yellow-200 mb-4">
            الإصدار 2026.1 - أحدث وأقوى منصة ذكاء اصطناعي في العالم
          </p>
          <p className="text-lg text-yellow-300/70 mb-8">
            الأكثر تطوراً وشمولاً وحداثة
          </p>
          
          {/* Hero Stats */}
          <div className="grid grid-cols-4 gap-4 max-w-3xl mx-auto">
            <div className="p-4 rounded-2xl bg-white/10 backdrop-blur">
              <div className="text-3xl font-bold text-yellow-400">{stats.totalAgents}</div>
              <div className="text-sm text-yellow-200">وكيل</div>
            </div>
            <div className="p-4 rounded-2xl bg-white/10 backdrop-blur">
              <div className="text-3xl font-bold text-yellow-400">{stats.totalTools}</div>
              <div className="text-sm text-yellow-200">أداة</div>
            </div>
            <div className="p-4 rounded-2xl bg-white/10 backdrop-blur">
              <div className="text-3xl font-bold text-yellow-400">{stats.totalModels}</div>
              <div className="text-sm text-yellow-200">نموذج</div>
            </div>
            <div className="p-4 rounded-2xl bg-white/10 backdrop-blur">
              <div className="text-3xl font-bold text-yellow-400">{stats.uptime}</div>
              <div className="text-sm text-yellow-200">تشغيل</div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white/5 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex">
          <button
            onClick={() => setActiveTab('systems')}
            className={`px-8 py-4 font-bold transition border-b-2 ${
              activeTab === 'systems' 
                ? 'text-yellow-400 border-yellow-400 bg-white/5' 
                : 'text-gray-400 border-transparent hover:text-white'
            }`}
          >
            🏗️ الأنظمة الخمسة (5)
          </button>
          <button
            onClick={() => setActiveTab('capabilities')}
            className={`px-8 py-4 font-bold transition border-b-2 ${
              activeTab === 'capabilities' 
                ? 'text-amber-400 border-amber-400 bg-white/5' 
                : 'text-gray-400 border-transparent hover:text-white'
            }`}
          >
            ✨ القدرات
          </button>
          <button
            onClick={() => setActiveTab('stats')}
            className={`px-8 py-4 font-bold transition border-b-2 ${
              activeTab === 'stats' 
                ? 'text-orange-400 border-orange-400 bg-white/5' 
                : 'text-gray-400 border-transparent hover:text-white'
            }`}
          >
            📊 الإحصائيات
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {activeTab === 'systems' && (
          <div className="space-y-8">
            {systemList.map((sys: any, index: number) => (
              <SystemCard key={sys.key} system={sys} index={index} />
            ))}
          </div>
        )}

        {activeTab === 'capabilities' && (
          <div className="grid md:grid-cols-2 gap-4">
            {factory.capabilities.map((cap: string, index: number) => (
              <div key={index} className="p-6 rounded-2xl bg-gradient-to-br from-yellow-600/10 to-amber-600/10 border border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-yellow-500 to-amber-500 flex items-center justify-center text-xl">
                    {index + 1}
                  </div>
                  <div className="font-bold text-lg">{cap.replace(/_/g, ' ')}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'stats' && (
          <div className="grid md:grid-cols-3 gap-4">
            {Object.entries(stats).map(([key, value]) => (
              <div key={key} className="p-6 rounded-2xl bg-white/5 border border-white/10">
                <div className="text-4xl font-bold text-yellow-400">{String(value)}</div>
                <div className="text-gray-400 mt-2">{key.replace(/([A-Z])/g, ' $1').trim()}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function SystemCard({ system, index }: { system: any; index: number }) {
  const data = system.data;
  
  return (
    <div className={`p-8 rounded-3xl bg-gradient-to-r ${system.color} bg-opacity-10 border border-white/10`}>
      <div className="flex items-start gap-6">
        <div className="text-6xl">{system.icon}</div>
        <div className="flex-1">
          <div className="flex items-center gap-4 mb-2">
            <h2 className="text-3xl font-bold">{data.name}</h2>
            <span className="px-3 py-1 rounded-full bg-white/10 text-sm">#{index + 1}</span>
          </div>
          <p className="text-xl text-gray-300 mb-4">{data.description}</p>
          
          {/* Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {data.metrics && Object.entries(data.metrics).map(([key, value]) => (
              <div key={key} className="p-3 rounded-xl bg-white/5">
                <div className="text-lg font-bold text-yellow-300">{String(value)}</div>
                <div className="text-xs text-gray-400">{key.replace(/_/g, ' ')}</div>
              </div>
            ))}
          </div>
          
          {/* Capabilities Preview */}
          {data.capabilities && (
            <div className="mt-4 flex flex-wrap gap-2">
              {data.capabilities.slice(0, 6).map((cap: string) => (
                <span key={cap} className="px-3 py-1 rounded-full bg-white/10 text-sm">
                  {cap.replace(/_/g, ' ')}
                </span>
              ))}
              {data.capabilities.length > 6 && (
                <span className="px-3 py-1 rounded-full bg-white/10 text-sm text-gray-400">
                  +{data.capabilities.length - 6} more
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
