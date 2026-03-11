// ============================================
// 🏢 ENTERPRISE SUITE PAGE
// Complete Enterprise Solutions
// ============================================

import { useState } from 'react';
import { COMPLETE_ENTERPRISE } from '../lib/enterpriseSolutions';

export default function EnterpriseSuitePage() {
  const [activeTab, setActiveTab] = useState<'solutions' | 'features'>('solutions');
  const solutions = COMPLETE_ENTERPRISE.solutions;

  return (
    <div className="min-h-screen bg-black text-white" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 py-24">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="text-7xl mb-6">🏢</div>
          <h1 className="text-5xl font-black mb-4">
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              حلول المؤسسات الشاملة
            </span>
          </h1>
          <p className="text-2xl text-blue-200 mb-4">{COMPLETE_ENTERPRISE.nameAr}</p>
          <p className="text-gray-400">كل ما يحتاجه مؤسستك في مكان واحد</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white/5 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex gap-4 px-6 py-4">
          <button onClick={() => setActiveTab('solutions')} className={`px-6 py-3 font-bold rounded-xl ${activeTab === 'solutions' ? 'bg-blue-600' : 'bg-white/10'}`}>
            💼 الحلول ({solutions.length})
          </button>
          <button onClick={() => setActiveTab('features')} className={`px-6 py-3 font-bold rounded-xl ${activeTab === 'features' ? 'bg-blue-600' : 'bg-white/10'}`}>
            ✨ المميزات
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {activeTab === 'solutions' && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {solutions.map((sol: any, i: number) => (
              <div key={i} className="p-6 rounded-3xl bg-gradient-to-br from-blue-600/10 to-cyan-600/10 border border-white/10 hover:border-blue-500/30 transition hover:scale-105">
                <div className="text-5xl mb-4">{sol.icon}</div>
                <h3 className="text-xl font-bold mb-2">{sol.name}</h3>
                <p className="text-blue-300 mb-4">{sol.nameAr}</p>
                
                {sol.modules && (
                  <div className="flex flex-wrap gap-2">
                    {sol.modules.slice(0, 4).map((m: string, idx: number) => (
                      <span key={idx} className="px-2 py-1 rounded bg-white/10 text-xs">{m}</span>
                    ))}
                  </div>
                )}
                
                {sol.pipeline && (
                  <div className="flex flex-wrap gap-2">
                    {sol.pipeline.slice(0, 4).map((m: string, idx: number) => (
                      <span key={idx} className="px-2 py-1 rounded bg-white/10 text-xs">{m}</span>
                    ))}
                  </div>
                )}
                
                {sol.databases && (
                  <div className="flex flex-wrap gap-2">
                    {sol.databases.slice(0, 4).map((m: string, idx: number) => (
                      <span key={idx} className="px-2 py-1 rounded bg-white/10 text-xs">{m}</span>
                    ))}
                  </div>
                )}
                
                {sol.types && (
                  <div className="flex flex-wrap gap-2">
                    {sol.types.slice(0, 4).map((m: string, idx: number) => (
                      <span key={idx} className="px-2 py-1 rounded bg-white/10 text-xs">{m}</span>
                    ))}
                  </div>
                )}
                
                {sol.channels && (
                  <div className="flex flex-wrap gap-2">
                    {sol.channels.slice(0, 4).map((m: string, idx: number) => (
                      <span key={idx} className="px-2 py-1 rounded bg-white/10 text-xs">{m}</span>
                    ))}
                  </div>
                )}
                
                {sol.regions && (
                  <div className="flex flex-wrap gap-2">
                    {sol.regions.slice(0, 4).map((m: string, idx: number) => (
                      <span key={idx} className="px-2 py-1 rounded bg-white/10 text-xs">{m}</span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
        
        {activeTab === 'features' && (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-8 rounded-3xl bg-white/5 border border-white/10">
              <h3 className="text-2xl font-bold mb-6">🛡️ الأمان</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2"><span className="text-green-400">✓</span> تشفير AES-256</li>
                <li className="flex items-center gap-2"><span className="text-green-400">✓</span> Zero Trust</li>
                <li className="flex items-center gap-2"><span className="text-green-400">✓</span> حماية AI</li>
                <li className="flex items-center gap-2"><span className="text-green-400">✓</span> الامتثال</li>
              </ul>
            </div>
            <div className="p-8 rounded-3xl bg-white/5 border border-white/10">
              <h3 className="text-2xl font-bold mb-6">⚡ الأداء</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2"><span className="text-blue-400">✓</span> 99.99% uptime</li>
                <li className="flex items-center gap-2"><span className="text-blue-400">✓</span> 全球分布</li>
                <li className="flex items-center gap-2"><span className="text-blue-400">✓</span> تلقائي التوسع</li>
                <li className="flex items-center gap-2"><span className="text-blue-400">✓</span> CDN عالمي</li>
              </ul>
            </div>
            <div className="p-8 rounded-3xl bg-white/5 border border-white/10">
              <h3 className="text-2xl font-bold mb-6">📊 التحليلات</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2"><span className="text-purple-400">✓</span> لحظي</li>
                <li className="flex items-center gap-2"><span className="text-purple-400">✓</span> تنبؤي</li>
                <li className="flex items-center gap-2"><span className="text-purple-400">✓</span> تقارير مخصصة</li>
                <li className="flex items-center gap-2"><span className="text-purple-400">✓</span> AI insights</li>
              </ul>
            </div>
            <div className="p-8 rounded-3xl bg-white/5 border border-white/10">
              <h3 className="text-2xl font-bold mb-6">🔧 العمليات</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2"><span className="text-cyan-400">✓</span> CI/CD</li>
                <li className="flex items-center gap-2"><span className="text-cyan-400">✓</span> Kubernetes</li>
                <li className="flex items-center gap-2"><span className="text-cyan-400">✓</span> IaC</li>
                <li className="flex items-center gap-2"><span className="text-cyan-400">✓</span> GitOps</li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
