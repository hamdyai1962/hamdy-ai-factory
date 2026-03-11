// ============================================
// 🔄 AUTOMATION & LEARNING TOOLS PAGE
// ============================================

import { useState } from 'react';
import { AutomationTools, getAutomationToolsCount } from '../lib/automationLearningTools';
import { SelfLearningTools, getSelfLearningToolsCount } from '../lib/automationLearningTools';

export default function AutomationLearningToolsPage() {
  const [activeTab, setActiveTab] = useState<'automation' | 'learning'>('automation');
  
  const automationCount = getAutomationToolsCount();
  const learningCount = getSelfLearningToolsCount();
  
  const automationTools = Object.values(AutomationTools);
  const learningTools = Object.values(SelfLearningTools);

  return (
    <div className="min-h-screen bg-black text-white" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-violet-900 via-purple-900 to-violet-900 py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-black mb-4">
            <span className="bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent">
              أدوات الأتمتة والتعلم الذاتي
            </span>
          </h1>
          <p className="text-xl text-violet-200 mb-8">
            15 أداة متقدمة للأتمتة والتعلم الذاتي
          </p>
          
          <div className="grid grid-cols-2 gap-4 max-w-lg mx-auto">
            <div className="p-4 rounded-xl bg-white/10">
              <div className="text-3xl font-bold">{automationCount}</div>
              <div className="text-sm text-violet-200">أدوات الأتمتة</div>
            </div>
            <div className="p-4 rounded-xl bg-white/10">
              <div className="text-3xl font-bold">{learningCount}</div>
              <div className="text-sm text-violet-200">أدوات التعلم</div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white/5 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex">
          <button
            onClick={() => setActiveTab('automation')}
            className={`px-8 py-4 font-bold transition border-b-2 ${
              activeTab === 'automation' 
                ? 'text-violet-400 border-violet-400 bg-white/5' 
                : 'text-gray-400 border-transparent hover:text-white'
            }`}
          >
            🔄 أدوات الأتمتة ({automationCount})
          </button>
          <button
            onClick={() => setActiveTab('learning')}
            className={`px-8 py-4 font-bold transition border-b-2 ${
              activeTab === 'learning' 
                ? 'text-purple-400 border-purple-400 bg-white/5' 
                : 'text-gray-400 border-transparent hover:text-white'
            }`}
          >
            🧠 أدوات التعلم ({learningCount})
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {activeTab === 'automation' && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {automationTools.map((tool: any, index: number) => (
              <ToolCard key={tool.id} tool={tool} index={index} color="from-violet-600 to-purple-600" />
            ))}
          </div>
        )}

        {activeTab === 'learning' && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {learningTools.map((tool: any, index: number) => (
              <ToolCard key={tool.id} tool={tool} index={index} color="from-purple-600 to-violet-600" />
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
