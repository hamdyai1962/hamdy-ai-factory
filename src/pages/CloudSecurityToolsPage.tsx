// ============================================
// ☁️ CLOUD & SECURITY TOOLS PAGE
// ============================================

import { useState } from 'react';
import { CloudTools, getCloudToolsCount } from '../lib/cloudSecurityTools';
import { SecurityTools, getSecurityToolsCount } from '../lib/cloudSecurityTools';

export default function CloudSecurityToolsPage() {
  const [activeTab, setActiveTab] = useState<'cloud' | 'security'>('cloud');
  
  const cloudCount = getCloudToolsCount();
  const securityCount = getSecurityToolsCount();
  
  const cloudTools = Object.values(CloudTools);
  const securityTools = Object.values(SecurityTools);

  return (
    <div className="min-h-screen bg-black text-white" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-gray-900 to-slate-900 py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-black mb-4">
            <span className="bg-gradient-to-r from-slate-400 to-gray-400 bg-clip-text text-transparent">
              أدوات السحابة والأمان
            </span>
          </h1>
          <p className="text-xl text-slate-200 mb-8">
            14 أداة متقدمة للسحابة والأمن
          </p>
          
          <div className="grid grid-cols-2 gap-4 max-w-lg mx-auto">
            <div className="p-4 rounded-xl bg-white/10">
              <div className="text-3xl font-bold">{cloudCount}</div>
              <div className="text-sm text-slate-200">أدوات السحابة</div>
            </div>
            <div className="p-4 rounded-xl bg-white/10">
              <div className="text-3xl font-bold">{securityCount}</div>
              <div className="text-sm text-slate-200">أدوات الأمان</div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white/5 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex">
          <button
            onClick={() => setActiveTab('cloud')}
            className={`px-8 py-4 font-bold transition border-b-2 ${
              activeTab === 'cloud' 
                ? 'text-slate-400 border-slate-400 bg-white/5' 
                : 'text-gray-400 border-transparent hover:text-white'
            }`}
          >
            ☁️ أدوات السحابة ({cloudCount})
          </button>
          <button
            onClick={() => setActiveTab('security')}
            className={`px-8 py-4 font-bold transition border-b-2 ${
              activeTab === 'security' 
                ? 'text-red-400 border-red-400 bg-white/5' 
                : 'text-gray-400 border-transparent hover:text-white'
            }`}
          >
            🔐 أدوات الأمان ({securityCount})
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {activeTab === 'cloud' && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {cloudTools.map((tool: any, index: number) => (
              <ToolCard key={tool.id} tool={tool} index={index} color="from-slate-600 to-gray-600" />
            ))}
          </div>
        )}

        {activeTab === 'security' && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {securityTools.map((tool: any, index: number) => (
              <ToolCard key={tool.id} tool={tool} index={index} color="from-red-600 to-orange-600" />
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
