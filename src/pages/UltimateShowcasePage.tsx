// ============================================
// 🏆 ULTIMATE FACTORY SHOWCASE
// All Capabilities - All Tools - All Technologies
// ============================================

import { useState } from 'react';
import { 
  ADVANCED_TOOLS, 
  INTEGRATIONS, 
  PROTOCOLS, 
  ALGORITHMS, 
  NEURAL_NETWORKS, 
  UX_FEATURES 
} from '../lib/ultimateFactorySystem';
import { getFactoryStats, ULTIMATE_FEATURES } from '../lib/ultimateAgent';

export default function UltimateShowcasePage() {
  const [activeSection, setActiveSection] = useState('overview');
  
  const stats = getFactoryStats();

  return (
    <div className="min-h-screen bg-black text-white" dir="rtl">
      {/* Hero */}
      <div className="relative overflow-hidden bg-gradient-to-br from-purple-900 via-pink-900 to-red-900 py-24">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.1) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
        
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-6xl md:text-8xl font-black mb-6">
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 bg-clip-text text-transparent">
              المصنع الأقصى
            </span>
          </h1>
          <p className="text-2xl text-purple-200 mb-8">
            كل القدرات. كل الأدوات. كل التقنيات. في مكان واحد.
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 max-w-5xl mx-auto">
            <StatBox icon="🔧" value={stats.totalTools} label="أداة" />
            <StatBox icon="✨" value={stats.totalFeatures} label="ميزة" />
            <StatBox icon="🧮" value={stats.algorithms} label="خوارزمية" />
            <StatBox icon="📡" value={stats.protocols} label="بروتوكول" />
            <StatBox icon="🔗" value={stats.integrations} label="تكامل" />
            <StatBox icon="🧠" value={stats.neuralNetworks} label="شبكة عصبية" />
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="sticky top-0 z-50 bg-black/80 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-2 p-4">
          {['overview', 'tools', 'algorithms', 'protocols', 'integrations', 'ux'].map(section => (
            <button
              key={section}
              onClick={() => setActiveSection(section)}
              className={`px-4 py-2 rounded-full font-bold transition ${
                activeSection === section 
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600' 
                  : 'bg-white/10 hover:bg-white/20'
              }`}
            >
              {section === 'overview' && '📊 overview'}
              {section === 'tools' && '🔧 الأدوات'}
              {section === 'algorithms' && '🧮 الخوارزميات'}
              {section === 'protocols' && '📡 البروتوكولات'}
              {section === 'integrations' && '🔗 التكاملات'}
              {section === 'ux' && '🎨 تجربة المستخدم'}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        
        {activeSection === 'overview' && (
          <div className="space-y-8">
            <h2 className="text-3xl font-black">✨ كل وكيل يُبنى يحتوي على:</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {Object.entries(ULTIMATE_FEATURES).map(([key, value]) => (
                <div key={key} className="p-6 rounded-2xl bg-gradient-to-br from-purple-900/30 to-pink-900/30 border border-purple-500/30">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl">
                      {key === 'chainOfThought' ? '💭' : key === 'toolUse' ? '🔧' : key === 'rag' ? '🔍' : key === 'multiModal' ? '🎨' : key === 'autonomous' ? '🚀' : key === 'continuousLearning' ? '📚' : key === 'streaming' ? '⚡' : key === 'functionCalling' ? '📞' : '📋'}
                    </span>
                    <span className="font-bold">{key}</span>
                  </div>
                  <div className="text-green-400 text-sm">✅ مفعّل</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeSection === 'tools' && (
          <div className="space-y-8">
            <h2 className="text-3xl font-black">🔧 الأدوات (54+ أداة)</h2>
            {Object.entries(ADVANCED_TOOLS).map(([category, tools]) => (
              <div key={category}>
                <h3 className="text-xl font-bold mb-4 text-purple-400 capitalize">{category}</h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {tools.map((tool: any) => (
                    <div key={tool.id} className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-green-500/30 transition">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{tool.icon}</span>
                        <div>
                          <div className="font-bold">{tool.name}</div>
                          <div className="text-xs text-gray-400">{tool.description}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeSection === 'algorithms' && (
          <div className="space-y-8">
            <h2 className="text-3xl font-black">🧮 الخوارزميات</h2>
            {Object.entries(ALGORITHMS).map(([category, algos]) => (
              <div key={category}>
                <h3 className="text-xl font-bold mb-4 text-blue-400 capitalize">{category}</h3>
                <div className="flex flex-wrap gap-2">
                  {Object.values(algos).map((algo: any) => (
                    <span key={algo} className="px-4 py-2 rounded-full bg-blue-900/30 border border-blue-500/30">{algo}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeSection === 'protocols' && (
          <div className="space-y-8">
            <h2 className="text-3xl font-black">📡 البروتوكولات</h2>
            {Object.entries(PROTOCOLS).map(([category, protos]) => (
              <div key={category}>
                <h3 className="text-xl font-bold mb-4 text-green-400 capitalize">{category}</h3>
                <div className="space-y-2">
                  {protos.map((proto: any) => (
                    <div key={proto.name} className="flex items-center justify-between p-3 rounded-lg bg-green-900/20 border border-green-500/20">
                      <span className="font-bold">{proto.name}</span>
                      <span className="text-sm text-gray-400">{proto.description}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeSection === 'integrations' && (
          <div className="space-y-8">
            <h2 className="text-3xl font-black">🔗 التكاملات</h2>
            {Object.entries(INTEGRATIONS).map(([category, items]) => (
              <div key={category}>
                <h3 className="text-xl font-bold mb-4 text-pink-400 capitalize">{category}</h3>
                <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-3">
                  {items.map((item: any) => (
                    <div key={item.id} className="p-4 rounded-xl bg-white/5 border border-white/10 text-center">
                      <div className="text-2xl mb-2">{item.icon}</div>
                      <div className="font-bold">{item.name}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeSection === 'ux' && (
          <div className="space-y-8">
            <h2 className="text-3xl font-black">🎨 تحسينات تجربة المستخدم</h2>
            {Object.entries(UX_FEATURES).map(([category, features]) => (
              <div key={category}>
                <h3 className="text-xl font-bold mb-4 text-amber-400 capitalize">{category}</h3>
                <div className="flex flex-wrap gap-2">
                  {Object.values(features).map((feature: any) => (
                    <span key={feature} className="px-3 py-1 rounded-full bg-amber-900/30 border border-amber-500/30 text-sm">✅ {feature}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function StatBox({ icon, value, label }: { icon: string; value: number; label: string }) {
  return (
    <div className="p-4 rounded-2xl bg-white/10 backdrop-blur border border-white/20">
      <div className="text-3xl mb-1">{icon}</div>
      <div className="text-2xl font-black text-white">{value}</div>
      <div className="text-sm text-gray-400">{label}</div>
    </div>
  );
}
