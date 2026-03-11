// ============================================
// 🌍 GLOBAL AI PLATFORM ROADMAP PAGE
// ============================================

import { useState } from 'react';
import { getRoadmapPhases, getPlatformComponents, getRoadmapStats } from '../lib/globalPlatformRoadmap';

export default function GlobalPlatformRoadmapPage() {
  const [activeTab, setActiveTab] = useState<'phases' | 'platform' | 'stats'>('phases');
  
  const phases = getRoadmapPhases();
  const components = getPlatformComponents();
  const stats = getRoadmapStats();

  return (
    <div className="min-h-screen bg-black text-white" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-900 via-teal-900 to-emerald-900 py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-black mb-4">
            <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
              خريطة بناء المنصة العالمية
            </span>
          </h1>
          <p className="text-xl text-emerald-200 mb-8">
            🌍 5 مراحل لبناء أقوى منظومة ذكاء اصطناعي في العالم
          </p>
          
          {/* Progress Bar */}
          <div className="max-w-xl mx-auto">
            <div className="flex justify-between text-sm mb-2">
              <span>التقدم</span>
              <span>75%</span>
            </div>
            <div className="h-4 bg-white/10 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 w-[75%]"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white/5 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex">
          <button
            onClick={() => setActiveTab('phases')}
            className={`px-6 py-4 font-bold transition border-b-2 ${
              activeTab === 'phases' 
                ? 'text-emerald-400 border-emerald-400 bg-white/5' 
                : 'text-gray-400 border-transparent hover:text-white'
            }`}
          >
            📈 المراحل (5)
          </button>
          <button
            onClick={() => setActiveTab('platform')}
            className={`px-6 py-4 font-bold transition border-b-2 ${
              activeTab === 'platform' 
                ? 'text-teal-400 border-teal-400 bg-white/5' 
                : 'text-gray-400 border-transparent hover:text-white'
            }`}
          >
            🌍 مكونات المنصة
          </button>
          <button
            onClick={() => setActiveTab('stats')}
            className={`px-6 py-4 font-bold transition border-b-2 ${
              activeTab === 'stats' 
                ? 'text-cyan-400 border-cyan-400 bg-white/5' 
                : 'text-gray-400 border-transparent hover:text-white'
            }`}
          >
            📊 الإحصائيات
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {activeTab === 'phases' && (
          <div className="space-y-4">
            {phases.map((phase: any, index: number) => (
              <PhaseCard key={phase.id} phase={phase} index={index} />
            ))}
          </div>
        )}

        {activeTab === 'platform' && (
          <div className="space-y-6">
            {/* Platform Diagram */}
            <div className="p-6 rounded-2xl bg-gradient-to-r from-emerald-600/20 to-teal-600/20 border border-white/10">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                🌍 هيكل المنصة العالمية
              </h2>
              
              <div className="flex flex-col items-center gap-2">
                <PlatformNode name="Global AI Platform" icon="🌍" color="bg-emerald-500" />
                <div className="w-px h-6 bg-white/20"></div>
                <div className="grid grid-cols-2 gap-4">
                  {components.slice(0, 4).map((comp: any) => (
                    <PlatformNode key={comp.id} name={comp.name} icon={comp.icon} color="bg-teal-500" />
                  ))}
                </div>
                <div className="w-px h-4 bg-white/20"></div>
                <div className="grid grid-cols-3 gap-4">
                  {components.slice(4).map((comp: any) => (
                    <PlatformNode key={comp.id} name={comp.name} icon={comp.icon} color="bg-emerald-500" />
                  ))}
                </div>
              </div>
            </div>
            
            {/* Component Details */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {components.map((comp: any) => (
                <ComponentCard key={comp.id} component={comp} />
              ))}
            </div>
          </div>
        )}

        {activeTab === 'stats' && (
          <div className="grid md:grid-cols-3 gap-4">
            {Object.entries(stats).map(([key, value]) => (
              <div key={key} className="p-6 rounded-xl bg-white/5 border border-white/10">
                <div className="text-3xl font-bold text-emerald-400">{String(value)}</div>
                <div className="text-gray-400 mt-2">{key.replace(/([A-Z])/g, ' $1').trim()}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function PhaseCard({ phase, index }: { phase: any; index: number }) {
  const colors = {
    completed: 'from-green-600 to-emerald-600',
    in_progress: 'from-blue-600 to-cyan-600',
    planned: 'from-gray-600 to-slate-600',
  };
  
  const statusColors = {
    completed: 'bg-green-500',
    in_progress: 'bg-blue-500',
    planned: 'bg-gray-500',
  };
  
  return (
    <div className={`p-6 rounded-2xl bg-gradient-to-r ${colors[phase.status as keyof typeof colors] || colors.planned} bg-opacity-10 border border-white/10`}>
      <div className="flex items-center gap-4">
        <div className={`w-12 h-12 rounded-xl ${statusColors[phase.status as keyof typeof statusColors] || statusColors.planned} flex items-center justify-center text-2xl font-bold`}>
          {index + 1}
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h3 className="text-xl font-bold">{phase.name}</h3>
            <span className={`px-2 py-1 rounded-full text-xs ${
              phase.status === 'completed' ? 'bg-green-500/20 text-green-400' :
              phase.status === 'in_progress' ? 'bg-blue-500/20 text-blue-400' :
              'bg-gray-500/20 text-gray-400'
            }`}>
              {phase.status === 'completed' ? 'مكتمل' : phase.status === 'in_progress' ? 'قيد التنفيذ' : 'مخطط'}
            </span>
          </div>
          <p className="text-gray-400">{phase.description}</p>
          <div className="text-sm text-emerald-300 mt-1">{phase.timeline}</div>
        </div>
        <div className="text-4xl">{phase.icon}</div>
      </div>
      
      <div className="mt-4 flex flex-wrap gap-2">
        {phase.capabilities.slice(0, 4).map((cap: string) => (
          <span key={cap} className="px-3 py-1 rounded-full bg-white/10 text-sm">
            {cap}
          </span>
        ))}
      </div>
    </div>
  );
}

function PlatformNode({ name, icon, color }: { name: string; icon: string; color: string }) {
  return (
    <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 border border-white/20">
      <div className={`w-8 h-8 rounded-lg ${color} flex items-center justify-center text-lg`}>
        {icon}
      </div>
      <div className="font-bold text-sm">{name}</div>
    </div>
  );
}

function ComponentCard({ component }: { component: any }) {
  return (
    <div className="p-5 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 transition">
      <div className="flex items-center gap-3 mb-3">
        <div className="text-3xl">{component.icon}</div>
        <div>
          <div className="font-bold">{component.name}</div>
          <div className={`text-xs ${component.status === 'operational' ? 'text-green-400' : 'text-gray-400'}`}>
            {component.status === 'operational' ? '✅ نشط' : component.status}
          </div>
        </div>
      </div>
      <p className="text-sm text-gray-400">{component.description}</p>
    </div>
  );
}
