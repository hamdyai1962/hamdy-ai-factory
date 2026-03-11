// ============================================
// 🏆 TOP AI MODELS & AGI SYSTEM PAGE
// ============================================

import { useState } from 'react';
import { getAllTopModels, getTotalModelsCount } from '../lib/topModels2026';
import { SUPER_AGI_SYSTEM, getAGISystemLayers } from '../lib/superAGISystem';

export default function TopModelsAGIPage() {
  const [activeTab, setActiveTab] = useState<'models' | 'agi'>('models');
  
  const models = getAllTopModels();
  const modelCount = getTotalModelsCount();
  const agiLayers = getAGISystemLayers();

  return (
    <div className="min-h-screen bg-black text-white" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-amber-900 via-orange-900 to-amber-900 py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-black mb-4">
            <span className="bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
              أفضل 50 نموذج ذكاء اصطناعي + Super AGI
            </span>
          </h1>
          <p className="text-xl text-amber-200 mb-8">
            النماذج الأحدث (2026) + بنية Super AGI System
          </p>
          
          <div className="grid grid-cols-2 gap-4 max-w-lg mx-auto">
            <div className="p-4 rounded-xl bg-white/10">
              <div className="text-3xl font-bold">{modelCount}</div>
              <div className="text-sm text-amber-200">نموذج ذكاء اصطناعي</div>
            </div>
            <div className="p-4 rounded-xl bg-white/10">
              <div className="text-3xl font-bold">{agiLayers.length}</div>
              <div className="text-sm text-amber-200">طبقة في AGI</div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white/5 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex">
          <button
            onClick={() => setActiveTab('models')}
            className={`px-8 py-4 font-bold transition border-b-2 ${
              activeTab === 'models' 
                ? 'text-amber-400 border-amber-400 bg-white/5' 
                : 'text-gray-400 border-transparent hover:text-white'
            }`}
          >
            🏆 النماذج ({modelCount})
          </button>
          <button
            onClick={() => setActiveTab('agi')}
            className={`px-8 py-4 font-bold transition border-b-2 ${
              activeTab === 'agi' 
                ? 'text-orange-400 border-orange-400 bg-white/5' 
                : 'text-gray-400 border-transparent hover:text-white'
            }`}
          >
            🤖 بنية AGI
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {activeTab === 'models' && (
          <div className="space-y-8">
            <ModelCategory title="🥇 الطبقة الأولى - Frontier Models" models={models.filter(m => m.ranking <= 10)} color="from-amber-600 to-yellow-600" />
            <ModelCategory title="🥈 الطبقة الثانية - النماذج الاحترافية" models={models.filter(m => m.ranking > 10 && m.ranking <= 20)} color="from-orange-600 to-red-600" />
            <ModelCategory title="🥉 الطبقة الثالثة - النماذج المفتوحة" models={models.filter(m => m.ranking > 20 && m.ranking <= 30)} color="from-green-600 to-emerald-600" />
            <ModelCategory title="🌏 الطبقة الرابعة - النماذج الآسيوية" models={models.filter(m => m.ranking > 30 && m.ranking <= 40)} color="from-blue-600 to-cyan-600" />
            <ModelCategory title="🎨 الطبقة الخامسة - النماذج متعددة الوسائط" models={models.filter(m => m.ranking > 40)} color="from-purple-600 to-pink-600" />
          </div>
        )}

        {activeTab === 'agi' && (
          <div className="grid md:grid-cols-2 gap-6">
            {agiLayers.map((layer: any, index: number) => (
              <AGILayerCard key={layer.name} layer={layer} index={index} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function ModelCategory({ title, models, color }: { title: string; models: any[]; color: string }) {
  return (
    <div>
      <h2 className={`text-2xl font-bold mb-4 bg-gradient-to-r ${color} bg-clip-text text-transparent`}>
        {title}
      </h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {models.map((model: any) => (
          <div key={model.id} className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 transition">
            <div className="flex items-center justify-between mb-2">
              <span className="font-bold text-lg">{model.name}</span>
              <span className="px-2 py-1 rounded-full bg-amber-500/20 text-amber-400 text-sm">#{model.ranking}</span>
            </div>
            <div className="text-sm text-gray-400 mb-2">{model.provider}</div>
            <div className="flex gap-2 flex-wrap">
              <span className="px-2 py-1 rounded bg-white/10 text-xs">📚 {model.context}</span>
              {model.multimodal && <span className="px-2 py-1 rounded bg-purple-500/20 text-purple-400 text-xs">🎨 Multimodal</span>}
            </div>
            <div className="mt-2 text-xs text-gray-500">{model.strengths?.join(', ')}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AGILayerCard({ layer, index }: { layer: any; index: number }) {
  const colors = ['from-red-600 to-orange-600', 'from-blue-600 to-cyan-600', 'from-green-600 to-emerald-600', 'from-purple-600 to-pink-600', 'from-amber-600 to-yellow-600', 'from-indigo-600 to-purple-600', 'from-cyan-600 to-blue-600', 'from-rose-600 to-red-600'];
  const color = colors[index % colors.length];
  
  const items = layer.components || layer.algorithms || layer.agents || layer.types || layer.categories || layer.steps || layer.features || [];
  
  return (
    <div className={`p-6 rounded-2xl bg-gradient-to-br ${color} bg-opacity-10 border border-white/10`}>
      <div className="flex items-center gap-3 mb-4">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-white/20 to-white/5 flex items-center justify-center text-2xl">
          {index + 1}
        </div>
        <div>
          <div className="font-bold text-xl">{layer.name}</div>
          <div className="text-sm text-gray-400">{layer.description}</div>
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-2">
        {items.map((item: any) => (
          <div key={item.id} className="p-2 rounded-lg bg-white/5 text-sm">
            <div className="font-bold">{item.icon} {item.name}</div>
            <div className="text-xs text-gray-400">{item.description}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
