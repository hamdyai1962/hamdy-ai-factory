// ============================================
// 🚀 CUTTING EDGE TECHNOLOGIES PAGE
// Latest & Most Advanced
// ============================================

import { useState } from 'react';
import { ALL_TECHNOLOGIES } from '../lib/cuttingEdgeTech';

export default function CuttingEdgeTechPage() {
  const [activeTech, setActiveTech] = useState<string | null>(null);
  const techs = ALL_TECHNOLOGIES.categories;
  
  const techList = Object.entries(techs).map(([key, value]: [string, any]) => ({
    key,
    ...value,
  }));

  return (
    <div className="min-h-screen bg-black text-white" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-900 via-red-900 to-orange-900 py-24">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="text-7xl mb-6">🚀</div>
          <h1 className="text-5xl font-black mb-4">
            <span className="bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">
              التقنيات المتقدمة
            </span>
          </h1>
          <p className="text-2xl text-orange-200 mb-4">{ALL_TECHNOLOGIES.nameAr}</p>
          <p className="text-gray-400">أحدث التقنيات في العالم</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {techList.map((tech: any, i: number) => (
            <div 
              key={tech.key}
              onClick={() => setActiveTech(activeTech === tech.key ? null : tech.key)}
              className={`p-6 rounded-3xl cursor-pointer transition-all hover:scale-105 ${
                activeTech === tech.key 
                  ? 'bg-gradient-to-br from-orange-600/30 to-red-600/30 border-2 border-orange-500' 
                  : 'bg-white/5 border border-white/10 hover:border-orange-500/30'
              }`}
            >
              <h3 className="text-xl font-bold mb-3">{tech.name}</h3>
              <div className="flex flex-wrap gap-2">
                {tech.features.slice(0, 3).map((f: string, idx: number) => (
                  <span key={idx} className="px-2 py-1 rounded bg-white/10 text-xs">{f}</span>
                ))}
              </div>
              
              {activeTech === tech.key && (
                <div className="mt-4 pt-4 border-t border-white/10">
                  <div className="flex flex-wrap gap-2">
                    {tech.features.map((f: string, idx: number) => (
                      <span key={idx} className="px-3 py-1 rounded-full bg-orange-500/20 text-orange-300 text-sm">
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
