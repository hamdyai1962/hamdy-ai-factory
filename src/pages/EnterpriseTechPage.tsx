// ============================================
// 🏢 ENTERPRISE AI TECHNOLOGIES PAGE
// ============================================

import { useState } from 'react';
import { 
  LangGraph, CrewAI, AutoGen, SemanticKernel, 
  Haystack, LlamaIndex, Ray, Kubernetes,
  VectorDB, KnowledgeGraph, getEnterpriseStats 
} from '../lib/enterpriseTech';

const categories = [
  { id: 'orchestration', name: 'تنسيق Agents', icon: '🔄' },
  { id: 'sdks', name: 'SDKs', icon: '🛠️' },
  { id: 'nlp', name: 'NLP & RAG', icon: '🔍' },
  { id: 'infrastructure', name: 'البنية التحتية', icon: '🏗️' },
  { id: 'storage', name: 'التخزين', icon: '💾' },
];

export default function EnterpriseTechPage() {
  const [activeCat, setActiveCat] = useState('orchestration');
  const stats = getEnterpriseStats();

  return (
    <div className="min-h-screen bg-black text-white" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-900 via-purple-900 to-blue-900 py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-black mb-4">
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
              تقنيات المؤسسات
            </span>
          </h1>
          <p className="text-xl text-blue-200 mb-8">
            LangGraph, CrewAI, AutoGen, Semantic Kernel, Haystack, LlamaIndex, Ray, Kubernetes
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 max-w-3xl mx-auto">
            <div className="p-4 rounded-xl bg-white/10">
              <div className="text-2xl font-bold">{stats.orchestration}</div>
              <div className="text-sm text-blue-200">تنسيق</div>
            </div>
            <div className="p-4 rounded-xl bg-white/10">
              <div className="text-2xl font-bold">{stats.sdks}</div>
              <div className="text-sm text-blue-200">SDKs</div>
            </div>
            <div className="p-4 rounded-xl bg-white/10">
              <div className="text-2xl font-bold">{stats.nlp}</div>
              <div className="text-sm text-blue-200">NLP/RAG</div>
            </div>
            <div className="p-4 rounded-xl bg-white/10">
              <div className="text-2xl font-bold">{stats.infrastructure}</div>
              <div className="text-sm text-blue-200">بنية</div>
            </div>
            <div className="p-4 rounded-xl bg-white/10">
              <div className="text-2xl font-bold">{stats.storage}</div>
              <div className="text-sm text-blue-200">تخزين</div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="bg-white/5 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-2 p-4">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCat(cat.id)}
              className={`px-4 py-2 rounded-full font-bold transition ${
                activeCat === cat.id 
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600' 
                  : 'bg-white/10 hover:bg-white/20'
              }`}
            >
              {cat.icon} {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        
        {/* Orchestration */}
        {activeCat === 'orchestration' && (
          <div className="space-y-8">
            <TechCard tech={LangGraph} color="from-purple-600 to-pink-600" />
            <TechCard tech={CrewAI} color="from-blue-600 to-cyan-600" />
            <TechCard tech={AutoGen} color="from-green-600 to-teal-600" />
          </div>
        )}

        {/* SDKs */}
        {activeCat === 'sdks' && (
          <div className="space-y-8">
            <TechCard tech={SemanticKernel} color="from-orange-600 to-red-600" />
          </div>
        )}

        {/* NLP/RAG */}
        {activeCat === 'nlp' && (
          <div className="space-y-8">
            <TechCard tech={Haystack} color="from-yellow-600 to-orange-600" />
            <TechCard tech={LlamaIndex} color="from-teal-600 to-cyan-600" />
          </div>
        )}

        {/* Infrastructure */}
        {activeCat === 'infrastructure' && (
          <div className="space-y-8">
            <TechCard tech={Ray} color="from-red-600 to-pink-600" />
            <TechCard tech={Kubernetes} color="from-blue-600 to-indigo-600" />
          </div>
        )}

        {/* Storage */}
        {activeCat === 'storage' && (
          <div className="space-y-8">
            <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-900/50 to-blue-900/50 border border-purple-500/30">
              <h2 className="text-2xl font-bold mb-4">💾 Vector Databases</h2>
              <div className="grid md:grid-cols-4 gap-4">
                {VectorDB.databases.map(db => (
                  <div key={db.id} className="p-4 rounded-xl bg-white/5 border border-white/10">
                    <div className="text-2xl mb-2">{db.icon}</div>
                    <div className="font-bold">{db.name}</div>
                    <div className="text-xs text-gray-400">{db.type}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-gradient-to-br from-green-900/50 to-teal-900/50 border border-green-500/30">
              <h2 className="text-2xl font-bold mb-4">🕸️ Knowledge Graphs</h2>
              <div className="grid md:grid-cols-5 gap-4">
                {KnowledgeGraph.databases.map(db => (
                  <div key={db.id} className="p-4 rounded-xl bg-white/5 border border-white/10">
                    <div className="text-2xl mb-2">{db.icon}</div>
                    <div className="font-bold">{db.name}</div>
                    <div className="text-xs text-gray-400">{db.type}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function TechCard({ tech, color }: { tech: any; color: string }) {
  return (
    <div className={`p-6 rounded-2xl bg-gradient-to-br ${color} bg-opacity-10 border border-white/10`}>
      <div className="flex items-start justify-between mb-4">
        <div>
          <h2 className="text-2xl font-bold">{tech.name}</h2>
          <p className="text-sm opacity-80">{tech.description}</p>
        </div>
        <span className="px-3 py-1 rounded-full bg-white/20 text-sm">v{tech.version}</span>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <h3 className="font-bold mb-2">✨ المكونات</h3>
          <div className="flex flex-wrap gap-2">
            {Object.entries(tech.components).slice(0, 6).map(([key, value]) => (
              <span key={key} className="px-3 py-1 rounded-full bg-white/10 text-sm">
                {value as string}
              </span>
            ))}
          </div>
        </div>
        
        <div>
          <h3 className="font-bold mb-2">🎯 الاستخدامات</h3>
          <div className="flex flex-wrap gap-2">
            {tech.useCases.map((useCase: string) => (
              <span key={useCase} className="px-3 py-1 rounded-full bg-white/10 text-sm">
                {useCase}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-4">
        <h3 className="font-bold mb-2">⚡ المميزات</h3>
        <div className="grid md:grid-cols-3 gap-2">
          {tech.features.map((feature: string) => (
            <div key={feature} className="flex items-center gap-2 text-sm">
              <span className="text-green-400">✓</span>
              {feature}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
