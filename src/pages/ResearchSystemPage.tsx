// ============================================
// 🔬 RESEARCH SYSTEM PAGE
// ============================================

import { useState } from 'react';
import { getResearchPipeline, getResearchMetrics } from '../lib/researchSystem';

export default function ResearchSystemPage() {
  const [activeTab, setActiveTab] = useState<'pipeline' | 'capabilities' | 'metrics'>('pipeline');
  
  const pipeline = getResearchPipeline();
  const metrics = getResearchMetrics();

  return (
    <div className="min-h-screen bg-black text-white" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-teal-900 via-cyan-900 to-teal-900 py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-black mb-4">
            <span className="bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent">
              نظام البحث العلمي
            </span>
          </h1>
          <p className="text-xl text-teal-200 mb-8">
            🔬 6 وكلاء للبحث والاستكشاف والابتكار
          </p>
          
          <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto">
            <div className="p-3 rounded-xl bg-white/10">
              <div className="text-xl font-bold">{metrics.papersDiscovered}</div>
              <div className="text-xs text-teal-200">أوراق/يوم</div>
            </div>
            <div className="p-3 rounded-xl bg-white/10">
              <div className="text-xl font-bold">{metrics.papersAnalyzed}</div>
              <div className="text-xs text-teal-200">تحليل/يوم</div>
            </div>
            <div className="p-3 rounded-xl bg-white/10">
              <div className="text-xl font-bold">{metrics.techniquesExtracted}</div>
              <div className="text-xs text-teal-200">تقنيات/شهر</div>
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
                ? 'text-teal-400 border-teal-400 bg-white/5' 
                : 'text-gray-400 border-transparent hover:text-white'
            }`}
          >
            🔬 خط الأنابيب (6)
          </button>
          <button
            onClick={() => setActiveTab('capabilities')}
            className={`px-6 py-4 font-bold transition border-b-2 ${
              activeTab === 'capabilities' 
                ? 'text-cyan-400 border-cyan-400 bg-white/5' 
                : 'text-gray-400 border-transparent hover:text-white'
            }`}
          >
            ✨ القدرات
          </button>
          <button
            onClick={() => setActiveTab('metrics')}
            className={`px-6 py-4 font-bold transition border-b-2 ${
              activeTab === 'metrics' 
                ? 'text-emerald-400 border-emerald-400 bg-white/5' 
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
            <div className="p-6 rounded-2xl bg-gradient-to-r from-teal-600/20 to-cyan-600/20 border border-white/10">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                📊 خط أنابيب البحث
              </h2>
              
              <div className="flex flex-col items-center gap-2">
                {pipeline.map((agent: any, index: number) => (
                  <div key={agent.id} className="flex items-center gap-4">
                    <div className="flex items-center gap-3 px-6 py-3 rounded-xl bg-white/10 border border-white/20">
                      <div className="text-2xl">{agent.icon}</div>
                      <div className="font-bold">{agent.name}</div>
                    </div>
                    {index < pipeline.length - 1 && (
                      <div className="text-teal-400">↓</div>
                    )}
                  </div>
                ))}
              </div>
            </div>
            
            {/* Agent Details */}
            <div className="grid md:grid-cols-2 gap-4">
              {pipeline.map((agent: any) => (
                <AgentCard key={agent.id} agent={agent} />
              ))}
            </div>
          </div>
        )}

        {activeTab === 'capabilities' && (
          <div className="grid md:grid-cols-2 gap-4">
            <CapabilityCard 
              title="📖 قراءة الأوراق"
              description="قراءة وفهم الأوراق البحثية بشكل عميق"
              features={['Fast Reading', 'Standard', 'Deep Analysis', 'Critical Review']}
            />
            <CapabilityCard 
              title="🛠️ استخراج التقنيات"
              description="استخراج التقنيات والأساليب الجديدة"
              features={['Architectures', 'Training Methods', 'Evaluation', 'Applications']}
            />
            <CapabilityCard 
              title="🧪 التجارب"
              description="تشغيل التجارب واختبار الأفكار"
              features={['Reproduction', 'Ablation', 'Comparison', 'Extension']}
            />
            <CapabilityCard 
              title="📊 التقييم"
              description="تقييم النتائج والأداء"
              features={['Quantitative', 'Qualitative', 'Efficiency', 'Fairness']}
            />
            <CapabilityCard 
              title="🔗 التكامل"
              description="دمج النتائج في قاعدة المعرفة"
              features={['Knowledge Graph', 'Vector DB', 'Documentation', 'Code']}
            />
            <CapabilityCard 
              title="💡 الاقتراحات"
              description="اقتراح تحسينات وأفكار جديدة"
              features={['Novel Ideas', 'Extensions', 'Applications', 'Research Gaps']}
            />
          </div>
        )}

        {activeTab === 'metrics' && (
          <div className="grid md:grid-cols-3 gap-4">
            {Object.entries(metrics).map(([key, value]) => (
              <div key={key} className="p-6 rounded-xl bg-white/5 border border-white/10">
                <div className="text-3xl font-bold text-teal-400">{String(value)}</div>
                <div className="text-gray-400 mt-2">{key.replace(/_/g, ' ')}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function AgentCard({ agent }: { agent: any }) {
  const capabilities = agent.searchCapabilities || agent.extraction || 
    (agent.types && Object.keys(agent.types)) || 
    (agent.evaluation && Object.keys(agent.evaluation)) ||
    (agent.integration && Object.keys(agent.integration)) ||
    [];
  
  return (
    <div className="p-5 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 transition">
      <div className="flex items-center gap-3 mb-3">
        <div className="text-3xl">{agent.icon}</div>
        <div>
          <div className="font-bold">{agent.name}</div>
          <div className="text-xs text-teal-400">{agent.role}</div>
        </div>
      </div>
      <p className="text-sm text-gray-400 mb-3">{agent.description}</p>
      <div className="flex flex-wrap gap-1">
        {capabilities.slice(0, 5).map((cap: string) => (
          <span key={cap} className="px-2 py-1 rounded bg-white/10 text-xs">
            {String(cap).replace(/_/g, ' ')}
          </span>
        ))}
      </div>
    </div>
  );
}

function CapabilityCard({ title, description, features }: { title: string; description: string; features: string[] }) {
  return (
    <div className="p-6 rounded-xl bg-gradient-to-br from-teal-600/10 to-cyan-600/10 border border-white/10">
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-gray-400 mb-4">{description}</p>
      <div className="space-y-2">
        {features.map((feature, index) => (
          <div key={index} className="flex items-center gap-2 text-sm">
            <span className="text-teal-400">✓</span>
            <span>{feature}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
