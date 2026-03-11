// ============================================
// 🔬 ADVANCED RESEARCH COMPLEX PAGE
// ============================================

import { useState } from 'react';
import { RESEARCH_COMPLEX } from '../lib/researchComplex';

export default function ResearchComplexPage() {
  const [activeLab, setActiveLab] = useState<number | null>(null);
  const labs = RESEARCH_COMPLEX.labs;
  const stats = RESEARCH_COMPLEX.stats;

  return (
    <div className="min-h-screen bg-black text-white" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-purple-900 py-24">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="text-7xl mb-6">🔬</div>
          <h1 className="text-5xl font-black mb-4">
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              مجمع البحث المتقدم
            </span>
          </h1>
          <p className="text-2xl text-blue-200 mb-4">{RESEARCH_COMPLEX.nameAr}</p>
          <p className="text-gray-400">7 مختبرات متقدمة للبحث والتطوير</p>
          
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 max-w-4xl mx-auto mt-8">
            {Object.entries(stats).map(([key, value]) => (
              <div key={key} className="p-4 rounded-xl bg-white/10">
                <div className="text-2xl font-bold text-blue-400">{String(value)}</div>
                <div className="text-xs text-gray-400">{key.replace(/_/g, ' ')}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Labs Grid */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {labs.map((lab: any, index: number) => (
            <div 
              key={lab.id}
              onClick={() => setActiveLab(activeLab === index ? null : index)}
              className={`p-6 rounded-3xl cursor-pointer transition-all hover:scale-105 ${
                activeLab === index 
                  ? 'bg-gradient-to-br from-blue-600/30 to-purple-600/30 border-2 border-blue-500' 
                  : 'bg-white/5 border border-white/10 hover:border-blue-500/30'
              }`}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="text-5xl">{lab.icon}</div>
                <div>
                  <h3 className="text-xl font-bold">{lab.name}</h3>
                  <p className="text-blue-300">{lab.nameAr}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className={`px-3 py-1 rounded-full text-xs ${lab.status === 'operational' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                  {lab.status}
                </span>
              </div>
              
              {activeLab === index && (
                <div className="mt-4 pt-4 border-t border-white/10">
                  {lab.hardware && (
                    <div className="mb-3">
                      <h4 className="font-bold mb-2">Hardware</h4>
                      <div className="space-y-1 text-sm text-gray-400">
                        {Object.entries(lab.hardware).map(([k, v]) => (
                          <div key={k}>{k}: {String(v)}</div>
                        ))}
                      </div>
                    </div>
                  )}
                  {lab.applications && (
                    <div>
                      <h4 className="font-bold mb-2">Applications</h4>
                      <div className="flex flex-wrap gap-2">
                        {lab.applications.slice(0, 4).map((app: string, i: number) => (
                          <span key={i} className="px-2 py-1 rounded bg-white/10 text-xs">{app}</span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
