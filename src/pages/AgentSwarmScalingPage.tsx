// ============================================
// 🚀 AGENT SWARM SCALING PAGE
// From Hundreds → Thousands → Millions
// ============================================

import { useState } from 'react';
import { SCALING_TIERS, MASSIVE_AGENT_TYPES, COORDINATION_SYSTEMS, getMaxAgentTypes } from '../lib/agentSwarmScaling';

export default function AgentSwarmScalingPage() {
  const [activeTab, setActiveTab] = useState<'scale' | 'agents' | 'coordination'>('scale');
  
  const tiers = Object.values(SCALING_TIERS);
  const agentTypes = Object.values(MASSIVE_AGENT_TYPES);
  const coordination = Object.values(COORDINATION_SYSTEMS);
  const maxAgentTypes = getMaxAgentTypes();

  return (
    <div className="min-h-screen bg-black text-white" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-black mb-4">
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              توسع الأسراب
            </span>
          </h1>
          <p className="text-xl text-blue-200 mb-8">
            مئات → آلاف → ملايين الوكلاء
          </p>
          
          <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto">
            <div className="p-4 rounded-xl bg-white/10">
              <div className="text-2xl font-bold">100-999</div>
              <div className="text-sm text-green-300">مئات</div>
            </div>
            <div className="p-4 rounded-xl bg-white/10">
              <div className="text-2xl font-bold">1K-100K</div>
              <div className="text-sm text-blue-300">آلاف</div>
            </div>
            <div className="p-4 rounded-xl bg-white/10">
              <div className="text-2xl font-bold">1M+</div>
              <div className="text-sm text-purple-300">ملايين</div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white/5 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex">
          <button
            onClick={() => setActiveTab('scale')}
            className={`px-6 py-4 font-bold transition border-b-2 ${
              activeTab === 'scale' 
                ? 'text-blue-400 border-blue-400 bg-white/5' 
                : 'text-gray-400 border-transparent hover:text-white'
            }`}
          >
            🚀 مستويات التوسع
          </button>
          <button
            onClick={() => setActiveTab('agents')}
            className={`px-6 py-4 font-bold transition border-b-2 ${
              activeTab === 'agents' 
                ? 'text-cyan-400 border-cyan-400 bg-white/5' 
                : 'text-gray-400 border-transparent hover:text-white'
            }`}
          >
            🤖 أنواع الوكلاء ({maxAgentTypes}+)
          </button>
          <button
            onClick={() => setActiveTab('coordination')}
            className={`px-6 py-4 font-bold transition border-b-2 ${
              activeTab === 'coordination' 
                ? 'text-purple-400 border-purple-400 bg-white/5' 
                : 'text-gray-400 border-transparent hover:text-white'
            }`}
          >
            🕸️ أنظمة التنسيق
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {activeTab === 'scale' && (
          <div className="space-y-6">
            {tiers.map((tier: any) => (
              <ScalingTierCard key={tier.id} tier={tier} />
            ))}
          </div>
        )}

        {activeTab === 'agents' && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {agentTypes.map((agent: any) => (
              <AgentTypeCard key={agent.id} agent={agent} />
            ))}
          </div>
        )}

        {activeTab === 'coordination' && (
          <div className="grid md:grid-cols-2 gap-6">
            {coordination.map((sys: any) => (
              <CoordinationCard key={sys.id} system={sys} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function ScalingTierCard({ tier }: { tier: any }) {
  const colors = {
    hundreds: 'from-green-600 to-emerald-600',
    thousands: 'from-blue-600 to-cyan-600',
    millions: 'from-purple-600 to-pink-600',
  };
  
  return (
    <div className={`p-6 rounded-2xl bg-gradient-to-r ${colors[tier.id as keyof typeof colors]} bg-opacity-10 border border-white/10`}>
      <div className="flex items-center gap-4 mb-4">
        <div className="text-4xl">{tier.icon}</div>
        <div>
          <h3 className="text-2xl font-bold">{tier.name}</h3>
          <p className="text-gray-400">{tier.description}</p>
        </div>
        <div className="mr-auto text-left">
          <div className="text-3xl font-bold">{tier.maxAgents.toLocaleString()}</div>
          <div className="text-sm text-gray-400">وكيل كحد أقصى</div>
        </div>
      </div>
      
      <div className="grid md:grid-cols-2 gap-4 mt-4">
        <div className="p-3 rounded-lg bg-white/5">
          <h4 className="font-bold mb-2">🏗️ البنية التحتية</h4>
          <ul className="text-sm text-gray-300 space-y-1">
            <li>🖥️ {tier.infrastructure.nodes}Nodes</li>
            <li>⚡ {tier.infrastructure.cpu}</li>
            <li>💾 {tier.infrastructure.memory}</li>
            <li>🌐 {tier.infrastructure.network}</li>
          </ul>
        </div>
        <div className="p-3 rounded-lg bg-white/5">
          <h4 className="font-bold mb-2">✨ القدرات</h4>
          <div className="flex flex-wrap gap-1">
            {tier.capabilities.map((cap: string) => (
              <span key={cap} className="px-2 py-1 rounded bg-white/10 text-xs">
                {cap.replace(/_/g, ' ')}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function AgentTypeCard({ agent }: { agent: any }) {
  return (
    <div className="p-5 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 transition">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center text-2xl">
          {agent.icon}
        </div>
        <div>
          <div className="font-bold">{agent.name}</div>
          <div className="text-xs text-gray-400">{agent.scalingTier}</div>
        </div>
        {agent.variants && (
          <span className="mr-auto px-2 py-1 rounded-full bg-blue-500/20 text-blue-400 text-xs">
            {agent.variants} variant
          </span>
        )}
      </div>
      <p className="text-sm text-gray-400">{agent.description}</p>
    </div>
  );
}

function CoordinationCard({ system }: { system: any }) {
  return (
    <div className="p-6 rounded-xl bg-gradient-to-br from-purple-600/10 to-pink-600/10 border border-white/10">
      <div className="flex items-center gap-3 mb-4">
        <div className="text-3xl">{system.icon}</div>
        <div>
          <h3 className="text-xl font-bold">{system.name}</h3>
          <p className="text-gray-400">{system.description}</p>
        </div>
      </div>
      <div className="space-y-2">
        {system.tiers && (
          <div className="p-2 rounded bg-white/5 text-sm">
            <span className="text-gray-400">�层次: </span>
            {Array.isArray(system.tiers) ? system.tiers.join(' → ') : system.tiers}
          </div>
        )}
        {system.topology && (
          <div className="p-2 rounded bg-white/5 text-sm">
            <span className="text-gray-400">🕸️ Topology: </span>
            {system.topology}
          </div>
        )}
        {system.principles && (
          <div className="flex flex-wrap gap-1">
            {system.principles.map((p: string) => (
              <span key={p} className="px-2 py-1 rounded bg-white/10 text-xs">{p}</span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
