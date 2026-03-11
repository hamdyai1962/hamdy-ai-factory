// ============================================
// 🐝 COMPLETE SWARM SYSTEM PAGE
// ============================================

import { useState } from 'react';
import { getSwarmComponents, getSwarmMetrics } from '../lib/swarmSystemComplete';

export default function SwarmSystemCompletePage() {
  const [activeTab, setActiveTab] = useState<'overview' | 'components' | 'metrics'>('overview');
  
  const components = getSwarmComponents();
  const metrics = getSwarmMetrics();

  return (
    <div className="min-h-screen bg-black text-white" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-yellow-900 via-orange-900 to-yellow-900 py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-black mb-4">
            <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
              نظام الأسراب الكامل
            </span>
          </h1>
          <p className="text-xl text-yellow-200 mb-8">
            🐝 6 مكونات أساسية + توسع لملايين الوكلاء
          </p>
          
          <div className="grid grid-cols-5 gap-4 max-w-4xl mx-auto">
            <div className="p-3 rounded-xl bg-white/10">
              <div className="text-xl font-bold">{metrics.totalAgents}</div>
              <div className="text-xs text-yellow-200">وكيل</div>
            </div>
            <div className="p-3 rounded-xl bg-white/10">
              <div className="text-xl font-bold">{metrics.tasksPerSecond}</div>
              <div className="text-xs text-yellow-200">مهمة/ثانية</div>
            </div>
            <div className="p-3 rounded-xl bg-white/10">
              <div className="text-xl font-bold">{metrics.avgLatency}</div>
              <div className="text-xs text-yellow-200">زمن الاستجابة</div>
            </div>
            <div className="p-3 rounded-xl bg-white/10">
              <div className="text-xl font-bold">{metrics.uptime}</div>
              <div className="text-xs text-yellow-200">التشغيل</div>
            </div>
            <div className="p-3 rounded-xl bg-white/10">
              <div className="text-xl font-bold">{metrics.dataProcessed}</div>
              <div className="text-xs text-yellow-200">معالجة بيانات</div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white/5 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-6 py-4 font-bold transition border-b-2 ${
              activeTab === 'overview' 
                ? 'text-yellow-400 border-yellow-400 bg-white/5' 
                : 'text-gray-400 border-transparent hover:text-white'
            }`}
          >
            📋 نظرة عامة
          </button>
          <button
            onClick={() => setActiveTab('components')}
            className={`px-6 py-4 font-bold transition border-b-2 ${
              activeTab === 'components' 
                ? 'text-orange-400 border-orange-400 bg-white/5' 
                : 'text-gray-400 border-transparent hover:text-white'
            }`}
          >
            🧩 المكونات (6)
          </button>
          <button
            onClick={() => setActiveTab('metrics')}
            className={`px-6 py-4 font-bold transition border-b-2 ${
              activeTab === 'metrics' 
                ? 'text-amber-400 border-amber-400 bg-white/5' 
                : 'text-gray-400 border-transparent hover:text-white'
            }`}
          >
            📊 المقاييس
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* System Architecture */}
            <div className="p-6 rounded-2xl bg-gradient-to-r from-yellow-600/20 to-orange-600/20 border border-white/10">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                🐝 هيكل نظام الأسراب
              </h2>
              
              <div className="flex flex-col items-center gap-4">
                <SwarmNode name="Swarm Controller" icon="🎛️" color="bg-yellow-500" />
                <div className="w-px h-8 bg-white/20"></div>
                <SwarmNode name="Task Distributor" icon="📤" color="bg-orange-500" />
                <div className="flex gap-4">
                  <div className="w-px h-8 bg-white/20"></div>
                  <SwarmNode name="Agent Workers" icon="👷" color="bg-amber-500" />
                  <div className="w-px h-8 bg-white/20"></div>
                </div>
                <div className="flex gap-8">
                  <SwarmNode name="Collective Memory" icon="🧠" color="bg-yellow-500" />
                  <SwarmNode name="Consensus Engine" icon="⚖️" color="bg-orange-500" />
                  <SwarmNode name="Result Aggregator" icon="📊" color="bg-amber-500" />
                </div>
              </div>
            </div>
            
            {/* Component Summary */}
            <div className="grid md:grid-cols-3 gap-4">
              {components.map((comp: any) => (
                <div key={comp.key} className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <div className="text-2xl mb-2">{comp.icon}</div>
                  <div className="font-bold">{comp.name}</div>
                  <div className="text-sm text-gray-400">{comp.description}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'components' && (
          <div className="grid md:grid-cols-2 gap-6">
            {components.map((comp: any) => (
              <ComponentCard key={comp.key} component={comp} />
            ))}
          </div>
        )}

        {activeTab === 'metrics' && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Object.entries(metrics).map(([key, value]) => (
              <div key={key} className="p-6 rounded-xl bg-white/5 border border-white/10">
                <div className="text-3xl font-bold text-yellow-400">{String(value)}</div>
                <div className="text-gray-400 mt-2">{key.replace(/_/g, ' ')}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function SwarmNode({ name, icon, color }: { name: string; icon: string; color: string }) {
  return (
    <div className="flex items-center gap-3 px-6 py-3 rounded-xl bg-white/10 border border-white/20">
      <div className={`w-10 h-10 rounded-lg ${color} flex items-center justify-center text-xl`}>
        {icon}
      </div>
      <div className="font-bold">{name}</div>
    </div>
  );
}

function ComponentCard({ component }: { component: any }) {
  const colorMap: Record<string, string> = {
    controller: 'from-yellow-600 to-orange-600',
    distributor: 'from-orange-600 to-red-600',
    workers: 'from-amber-600 to-yellow-600',
    memory: 'from-yellow-500 to-green-600',
    consensus: 'from-orange-500 to-amber-600',
    aggregator: 'from-red-600 to-orange-600',
  };
  
  const color = colorMap[component.key] || 'from-gray-600 to-gray-600';
  
  return (
    <div className={`p-6 rounded-2xl bg-gradient-to-br ${color} bg-opacity-10 border border-white/10`}>
      <div className="flex items-center gap-4 mb-4">
        <div className="text-4xl">{component.icon}</div>
        <div>
          <h3 className="text-xl font-bold">{component.name}</h3>
          <p className="text-sm text-gray-400">{component.description}</p>
        </div>
      </div>
      
      {component.capabilities && (
        <div className="space-y-2">
          <h4 className="font-bold text-sm">القدرات:</h4>
          <div className="flex flex-wrap gap-1">
            {component.capabilities.slice(0, 6).map((cap: string) => (
              <span key={cap} className="px-2 py-1 rounded bg-white/10 text-xs">
                {cap.replace(/_/g, ' ')}
              </span>
            ))}
          </div>
        </div>
      )}
      
      {component.components && (
        <div className="mt-3 space-y-1">
          {Object.entries(component.components).map(([key, sub]: [string, any]) => (
            <div key={key} className="flex items-center gap-2 text-sm">
              <span>→</span>
              <span>{sub.name}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
