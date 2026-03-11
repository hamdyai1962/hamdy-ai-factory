// ============================================
// 🔬 RESEARCH & IMAGE TOOLS PAGE
// ============================================

import { useState } from 'react';
import { ResearchTools2, getResearchToolsCount2 } from '../lib/researchImageTools';
import { ImageTools, getImageToolsCount } from '../lib/researchImageTools';

export default function ResearchImageToolsPage() {
  const [activeTab, setActiveTab] = useState<'research' | 'image'>('research');
  
  const researchCount = getResearchToolsCount2();
  const imageCount = getImageToolsCount();
  
  const researchTools = Object.values(ResearchTools2);
  const imageTools = Object.values(ImageTools);

  return (
    <div className="min-h-screen bg-black text-white" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-red-900 via-orange-900 to-red-900 py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-black mb-4">
            <span className="bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
              أدوات البحث العلمي والصور
            </span>
          </h1>
          <p className="text-xl text-red-200 mb-8">
            20 أداة متقدمة للبحث العلمي ومعالجة الصور
          </p>
          
          <div className="grid grid-cols-2 gap-4 max-w-lg mx-auto">
            <div className="p-4 rounded-xl bg-white/10">
              <div className="text-3xl font-bold">{researchCount}</div>
              <div className="text-sm text-red-200">أدوات البحث</div>
            </div>
            <div className="p-4 rounded-xl bg-white/10">
              <div className="text-3xl font-bold">{imageCount}</div>
              <div className="text-sm text-red-200">أدوات الصور</div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white/5 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex">
          <button
            onClick={() => setActiveTab('research')}
            className={`px-8 py-4 font-bold transition border-b-2 ${
              activeTab === 'research' 
                ? 'text-red-400 border-red-400 bg-white/5' 
                : 'text-gray-400 border-transparent hover:text-white'
            }`}
          >
            🔬 أدوات البحث ({researchCount})
          </button>
          <button
            onClick={() => setActiveTab('image')}
            className={`px-8 py-4 font-bold transition border-b-2 ${
              activeTab === 'image' 
                ? 'text-orange-400 border-orange-400 bg-white/5' 
                : 'text-gray-400 border-transparent hover:text-white'
            }`}
          >
            🎨 أدوات الصور ({imageCount})
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {activeTab === 'research' && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {researchTools.map((tool: any, index: number) => (
              <ToolCard key={tool.id} tool={tool} index={index} color="from-red-600 to-orange-600" />
            ))}
          </div>
        )}

        {activeTab === 'image' && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {imageTools.map((tool: any, index: number) => (
              <ToolCard key={tool.id} tool={tool} index={index} color="from-orange-600 to-yellow-600" />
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
