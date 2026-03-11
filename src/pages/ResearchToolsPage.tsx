// ============================================
// 🔍 RESEARCH & BROWSER TOOLS PAGE
// ============================================

import { useState } from 'react';
import { SearchTools, BrowserTools, getResearchToolsCount } from '../lib/researchTools';

export default function ResearchToolsPage() {
  const [activeTab, setActiveTab] = useState<'search' | 'browser'>('search');
  const counts = getResearchToolsCount();

  const allSearchTools = Object.values(SearchTools);
  const allBrowserTools = Object.values(BrowserTools);

  return (
    <div className="min-h-screen bg-black text-white" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-cyan-900 via-blue-900 to-cyan-900 py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-black mb-4">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              أدوات البحث والتصفح
            </span>
          </h1>
          <p className="text-xl text-cyan-200 mb-8">
            25 أداة متقدمة للبحث وجمع المعلومات والتحكم بالمتصفح
          </p>
          
          <div className="grid grid-cols-2 gap-4 max-w-lg mx-auto">
            <div className="p-4 rounded-xl bg-white/10">
              <div className="text-3xl font-bold">{counts.search}</div>
              <div className="text-sm text-cyan-200">أدوات البحث</div>
            </div>
            <div className="p-4 rounded-xl bg-white/10">
              <div className="text-3xl font-bold">{counts.browser}</div>
              <div className="text-sm text-cyan-200">أدوات التصفح</div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white/5 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex">
          <button
            onClick={() => setActiveTab('search')}
            className={`px-8 py-4 font-bold transition border-b-2 ${
              activeTab === 'search' 
                ? 'text-cyan-400 border-cyan-400 bg-white/5' 
                : 'text-gray-400 border-transparent hover:text-white'
            }`}
          >
            🔍 أدوات البحث ({counts.search})
          </button>
          <button
            onClick={() => setActiveTab('browser')}
            className={`px-8 py-4 font-bold transition border-b-2 ${
              activeTab === 'browser' 
                ? 'text-blue-400 border-blue-400 bg-white/5' 
                : 'text-gray-400 border-transparent hover:text-white'
            }`}
          >
            🌐 أدوات التصفح ({counts.browser})
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {activeTab === 'search' && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {allSearchTools.map((tool, index) => (
              <ToolCard key={tool.id} tool={tool} index={index} color="from-cyan-600 to-blue-600" />
            ))}
          </div>
        )}

        {activeTab === 'browser' && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {allBrowserTools.map((tool, index) => (
              <ToolCard key={tool.id} tool={tool} index={index} color="from-blue-600 to-purple-600" />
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
