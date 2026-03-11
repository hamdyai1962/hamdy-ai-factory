// ============================================
// 🌟 ULTIMATE OMNI DIMENSIONAL PAGE
// Complete Advanced System
// ============================================

import { useState } from 'react';
import { OMNI_DIMENSIONAL_SYSTEM } from '../lib/omniDimensionalSystem';

export default function OmniDimensionalPage() {
  const [activeTab, setActiveTab] = useState<'systems' | 'capabilities'>('systems');
  
  const systems = OMNI_DIMENSIONAL_SYSTEM.systems;
  const stats = OMNI_DIMENSIONAL_SYSTEM.stats;

  return (
    <div className="min-h-screen bg-black text-white" dir="rtl">
      {/* Hero */}
      <div className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-indigo-900/50 to-black">
          <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-indigo-600/30 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-1/3 right-1/4 w-[500px] h-[500px] bg-pink-600/30 rounded-full blur-[120px]"></div>
        </div>
        
        <div className="relative z-10 text-center px-6">
          <div className="text-8xl mb-6">🌟</div>
          <h1 className="text-5xl md:text-7xl font-black mb-4">
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              النظام متعدد الأبعاد
            </span>
          </h1>
          <p className="text-2xl text-indigo-200 mb-4">{OMNI_DIMENSIONAL_SYSTEM.nameAr}</p>
          <p className="text-xl text-gray-400">أقصى درجات التطور والذكاء</p>
          
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 max-w-5xl mx-auto mt-10">
            {Object.entries(stats).map(([key, value]) => (
              <div key={key} className="p-4 rounded-2xl bg-white/10 backdrop-blur">
                <div className="text-2xl font-bold text-indigo-400">{String(value)}</div>
                <div className="text-xs text-gray-400">{key}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="sticky top-0 z-50 bg-black/80 backdrop-blur border-b border-indigo-500/20">
        <div className="max-w-7xl mx-auto flex justify-center gap-3 px-6 py-4">
          <button onClick={() => setActiveTab('systems')} className={`px-6 py-3 font-bold rounded-xl ${activeTab === 'systems' ? 'bg-indigo-600' : 'bg-white/10'}`}>
            ⚡ الأنظمة
          </button>
          <button onClick={() => setActiveTab('capabilities')} className={`px-6 py-3 font-bold rounded-xl ${activeTab === 'capabilities' ? 'bg-indigo-600' : 'bg-white/10'}`}>
            💫 القدرات
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {activeTab === 'systems' && (
          <div className="grid md:grid-cols-2 gap-6">
            {systems.map((sys: any, i: number) => (
              <div key={i} className="p-8 rounded-3xl bg-gradient-to-br from-indigo-600/10 to-purple-600/10 border border-white/10 hover:border-indigo-500/30 transition">
                <div className="flex items-center gap-4 mb-4">
                  <div className="text-5xl">{sys.icon}</div>
                  <div>
                    <h3 className="text-2xl font-bold">{sys.name}</h3>
                    <p className="text-indigo-300">{sys.nameAr}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
        
        {activeTab === 'capabilities' && (
          <div className="p-8 rounded-3xl bg-white/5 border border-white/10">
            <h2 className="text-3xl font-bold mb-6">القدرات الكاملة</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {Object.entries(OMNI_DIMENSIONAL_SYSTEM.total_capabilities).map(([key, value]) => (
                <div key={key} className="p-4 rounded-xl bg-white/5 flex justify-between">
                  <span className="text-gray-400">{key}</span>
                  <span className="text-indigo-400 font-bold">{String(value)}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
