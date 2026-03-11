// ============================================
// 🧠 REASONING & AGENT TOOLS PAGE
// ============================================

import { useState } from 'react';
import { ReasoningTools, getReasoningToolsCount } from '../lib/reasoningAgentTools';
import { AgentManagementTools, getAgentManagementToolsCount } from '../lib/reasoningAgentTools';

export default function ReasoningAgentToolsPage() {
  const [activeTab, setActiveTab] = useState<'reasoning' | 'agent'>('reasoning');
  
  const reasoningCount = getReasoningToolsCount();
  const agentCount = getAgentManagementToolsCount();
  
  const reasoningTools = Object.values(ReasoningTools);
  const agentTools = Object.values(AgentManagementTools);

  return (
    <div className="min-h-screen bg-black text-white" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-900 via-cyan-900 to-blue-900 py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-black mb-4">
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              أدوات التفكير وإدارة الوكلاء
            </span>
          </h1>
          <p className="text-xl text-blue-200 mb-8">
            20 أداة متقدمة للتفكير وإدارة الوكلاء
          </p>
          
          <div className="grid grid-cols-2 gap-4 max-w-lg mx-auto">
            <div className="p-4 rounded-xl bg-white/10">
              <div className="text-3xl font-bold">{reasoningCount}</div>
              <div className="text-sm text-blue-200">أدوات التفكير</div>
            </div>
            <div className="p-4 rounded-xl bg-white/10">
              <div className="text-3xl font-bold">{agentCount}</div>
              <div className="text-sm text-blue-200">إدارة الوكلاء</div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white/5 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex">
          <button
            onClick={() => setActiveTab('reasoning')}
            className={`px-8 py-4 font-bold transition border-b-2 ${
              activeTab === 'reasoning' 
                ? 'text-blue-400 border-blue-400 bg-white/5' 
                : 'text-gray-400 border-transparent hover:text-white'
            }`}
          >
            🧠 أدوات التفكير ({reasoningCount})
          </button>
          <button
            onClick={() => setActiveTab('agent')}
            className={`px-8 py-4 font-bold transition border-b-2 ${
              activeTab === 'agent' 
                ? 'text-cyan-400 border-cyan-400 bg-white/5' 
                : 'text-gray-400 border-transparent hover:text-white'
            }`}
          >
            🤖 إدارة الوكلاء ({agentCount})
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {activeTab === 'reasoning' && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {reasoningTools.map((tool: any, index: number) => (
              <ToolCard key={tool.id} tool={tool} index={index} color="from-blue-600 to-cyan-600" />
            ))}
          </div>
        )}

        {activeTab === 'agent' && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {agentTools.map((tool: any, index: number) => (
              <ToolCard key={tool.id} tool={tool} index={index} color="from-cyan-600 to-blue-600" />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function ToolCard({ tool, index, color }: { tool: any; index: number; color: string }) {
  return (
    <div className={`p-5 rounded-2xl bg-gradient-to-br ${color} bg-opacity-10 border border-white/10 hover:border-white/30 transition`}>
      <div className="flex items-center gap-3 mb-3">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-white/20 to-white/5 flex items-center justify-center text-2xl">
          {tool.icon}
        </div>
        <div>
          <div className="font-bold text-lg">{tool.name}</div>
          <div className="text-xs text-gray-400">{tool.category}</div>
        </div>
      </div>
      
      <p className="text-sm text-gray-300 mb-3">{tool.description}</p>
      
      <div className="flex flex-wrap gap-1">
        {tool.capabilities.map((cap: string) => (
          <span key={cap} className="px-2 py-1 rounded-full bg-white/10 text-xs">
            {cap}
          </span>
        ))}
      </div>
    </div>
  );
}
