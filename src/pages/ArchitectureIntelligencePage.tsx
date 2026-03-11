// ============================================
// 🏗️ ARCHITECTURE INTELLIGENCE PAGE
// ============================================

import { useState } from 'react';
import { getArchitecturePipeline, getArchitectureMetrics } from '../lib/architectureIntelligenceSystem';

export default function ArchitectureIntelligencePage() {
  const [activeTab, setActiveTab] = useState<'pipeline' | 'capabilities' | 'metrics'>('pipeline');
  
  const pipeline = getArchitecturePipeline();
  const metrics = getArchitectureMetrics();

  return (
    <div className="min-h-screen bg-black text-white" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-900 via-purple-900 to-indigo-900 py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-black mb-4">
            <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              ذكاء البنية المعمارية
            </span>
          </h1>
          <p className="text-xl text-indigo-200 mb-8">
            🏗️ 5 محركات لتحليل وتحسين ونشر البنى
          </p>
          
          <div className="grid grid-cols-4 gap-4 max-w-3xl mx-auto">
            <div className="p-3 rounded-xl bg-white/10">
              <div className="text-xl font-bold">{metrics.architecturesAnalyzed}</div>
              <div className="text-xs text-indigo-200">تحليل/شهر</div>
            </div>
            <div className="p-3 rounded-xl bg-white/10">
              <div className="text-xl font-bold">{metrics.optimizationsProposed}</div>
              <div className="text-xs text-indigo-200">تحسين/شهر</div>
            </div>
            <div className="p-3 rounded-xl bg-white/10">
              <div className="text-xl font-bold">{metrics.improvementsImplemented}</div>
              <div className="text-xs text-indigo-200">تنفيذ/شهر</div>
            </div>
            <div className="p-3 rounded-xl bg-white/10">
              <div className="text-xl font-bold">{metrics.avgPerformanceGain}</div>
              <div className="text-xs text-indigo-200">تحسن أداء</div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white/5 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex">
          <button
            onClick={() => setActiveTab('pipeline')}
            className={`px-6 py-4 font-bold transition border-b-2 ${
              activeTab === 'pipeline' 
                ? 'text-indigo-400 border-indigo-400 bg-white/5' 
                : 'text-gray-400 border-transparent hover:text-white'
            }`}
          >
            🏗️ المحركات (5)
          </button>
          <button
            onClick={() => setActiveTab('capabilities')}
            className={`px-6 py-4 font-bold transition border-b-2 ${
              activeTab === 'capabilities' 
                ? 'text-purple-400 border-purple-400 bg-white/5' 
                : 'text-gray-400 border-transparent hover:text-white'
            }`}
          >
            ✨ القدرات
          </button>
          <button
            onClick={() => setActiveTab('metrics')}
            className={`px-6 py-4 font-bold transition border-b-2 ${
              activeTab === 'metrics' 
                ? 'text-violet-400 border-violet-400 bg-white/5' 
                : 'text-gray-400 border-transparent hover:text-white'
            }`}
          >
            📊 المقاييس
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {activeTab === 'pipeline' && (
          <div className="space-y-6">
            {/* Pipeline Flow */}
            <div className="p-6 rounded-2xl bg-gradient-to-r from-indigo-600/20 to-purple-600/20 border border-white/10">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                🔄 خط أنابيب ذكاء البنية
              </h2>
              
              <div className="flex flex-wrap justify-center gap-4">
                {pipeline.map((engine: any, index: number) => (
                  <div key={engine.id} className="flex items-center gap-4">
                    <div className="flex items-center gap-3 px-6 py-4 rounded-xl bg-white/10 border border-white/20">
                      <div className="text-3xl">{engine.icon}</div>
                      <div className="text-center">
                        <div className="font-bold">{engine.name}</div>
                        <div className="text-xs text-indigo-300">{engine.role}</div>
                      </div>
                    </div>
                    {index < pipeline.length - 1 && (
                      <div className="text-indigo-400 text-2xl">→</div>
                    )}
                  </div>
                ))}
              </div>
            </div>
            
            {/* Engine Details */}
            <div className="grid md:grid-cols-2 gap-4">
              {pipeline.map((engine: any) => (
                <EngineCard key={engine.id} engine={engine} />
              ))}
            </div>
          </div>
        )}

        {activeTab === 'capabilities' && (
          <div className="grid md:grid-cols-2 gap-4">
            <CapabilityCard 
              title="🔬 تحليل البنية"
              description="تحليل وفهم هياكل الأنظمة المعقدة"
              features={['Code Analysis', 'System Design', 'Infrastructure', 'Data Flow']}
            />
            <CapabilityCard 
              title="⚡ تحليل الأداء"
              description="قياس وتحليل أداء النظام"
              features={['CPU Profiling', 'Memory Analysis', 'Network Monitoring', 'Database Tuning']}
            />
            <CapabilityCard 
              title="📋 تخطيط التحسين"
              description="وضع خطط التحسين الشاملة"
              features={['Code Optimization', 'Database Tuning', 'Infrastructure', 'Architecture']}
            />
            <CapabilityCard 
              title="🏗️ توليد البنية"
              description="توليد هياكل محسنة"
              features={['Greenfield Design', 'Redesign', 'Component Generation', 'IaC']}
            />
            <CapabilityCard 
              title="🚀 محرك النشر"
              description="نشر البنى المحسنة"
              features={['Blue-Green', 'Canary', 'Rolling', 'GitOps']}
            />
          </div>
        )}

        {activeTab === 'metrics' && (
          <div className="grid md:grid-cols-3 gap-4">
            {Object.entries(metrics).map(([key, value]) => (
              <div key={key} className="p-6 rounded-xl bg-white/5 border border-white/10">
                <div className="text-3xl font-bold text-indigo-400">{String(value)}</div>
                <div className="text-gray-400 mt-2">{key.replace(/_/g, ' ')}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function EngineCard({ engine }: { engine: any }) {
  const analysisTypes = engine.analysisTypes || engine.types || {};
  const types = Object.keys(analysisTypes);
  
  return (
    <div className="p-5 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 transition">
      <div className="flex items-center gap-3 mb-3">
        <div className="text-3xl">{engine.icon}</div>
        <div>
          <div className="font-bold">{engine.name}</div>
          <div className="text-xs text-indigo-400">{engine.role}</div>
        </div>
      </div>
      <p className="text-sm text-gray-400 mb-3">{engine.description}</p>
      <div className="flex flex-wrap gap-1">
        {types.slice(0, 4).map((type: string) => (
          <span key={type} className="px-2 py-1 rounded bg-white/10 text-xs">
            {type.replace(/_/g, ' ')}
          </span>
        ))}
      </div>
    </div>
  );
}

function CapabilityCard({ title, description, features }: { title: string; description: string; features: string[] }) {
  return (
    <div className="p-6 rounded-xl bg-gradient-to-br from-indigo-600/10 to-purple-600/10 border border-white/10">
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-gray-400 mb-4">{description}</p>
      <div className="space-y-2">
        {features.map((feature, index) => (
          <div key={index} className="flex items-center gap-2 text-sm">
            <span className="text-indigo-400">✓</span>
            <span>{feature}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
