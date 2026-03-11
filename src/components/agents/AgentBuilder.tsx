// ============================================
// AGENT BUILDER COMPONENT
// Build AI Agents from Text Description
// ============================================

import { useState } from 'react';
import { createAgentFromDescription, saveAgent, getAgent } from '../../lib/storage';
import type { Agent, AgentType, AgentCapability, AgentTool } from '../../types';

interface AgentBuilderProps {
  agentId?: string;
  onAgentCreated?: (agent: Agent) => void;
  onCancel?: () => void;
}

const AGENT_TYPES: { value: AgentType; label: string; icon: string; description: string }[] = [
  { value: 'general', icon: '🤖', label: 'مساعد عام', description: 'مساعد ذكي متعدد المهام' },
  { value: 'coder', icon: '💻', label: 'مبرمج', description: 'كتابة وتحليل الكود' },
  { value: 'researcher', icon: '🔍', label: 'باحث', description: 'بحث وتحليل معمق' },
  { value: 'analyst', icon: '📊', label: 'محلل', description: 'تحليل البيانات' },
  { value: 'creative', icon: '🎨', label: 'مبدع', description: 'كتابة إبداعية' },
  { value: 'translator', icon: '🌐', label: 'مترجم', description: 'ترجمة بين اللغات' },
  { value: 'designer', icon: '🎯', label: 'مصمم', description: 'تصميم واجهات' },
  { value: 'educator', icon: '📚', label: 'معلم', description: 'شرح وتعليم' },
  { value: 'legal', icon: '⚖️', label: 'قانوني', description: 'استشارات قانونية' },
  { value: 'medical', icon: '🏥', label: 'طبي', description: 'استشارات صحية' },
  { value: 'financial', icon: '💰', label: 'مالي', description: 'تحليل مالي' },
  { value: 'autonomous', icon: '🚀', label: 'ذاتي', description: 'تنفيذ مهام تلقائي' },
  { value: 'storyteller', icon: '📖', label: 'حكّاء', description: 'روايات وقصص' },
  { value: 'project_manager', icon: '📋', label: 'مدير مشاريع', description: 'إدارة المشاريع' },
];

export default function AgentBuilder({ agentId, onAgentCreated, onCancel }: AgentBuilderProps) {
  const [step, setStep] = useState<'describe' | 'configure' | 'review'>(agentId ? 'review' : 'describe');
  const [description, setDescription] = useState('');
  const [agentType, setAgentType] = useState<AgentType>('general');
  const [agentName, setAgentName] = useState('');
  const [systemPrompt, setSystemPrompt] = useState('');
  const [temperature, setTemperature] = useState(0.7);
  const [maxTokens, setMaxTokens] = useState(4000);
  const [capabilities, setCapabilities] = useState<AgentCapability[]>([]);
  const [tools, setTools] = useState<AgentTool[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  // Load existing agent if editing
  if (agentId && step === 'review' && !systemPrompt) {
    const existingAgent = getAgent(agentId);
    if (existingAgent) {
      setAgentName(existingAgent.name);
      setSystemPrompt(existingAgent.systemPrompt);
      setAgentType(existingAgent.type);
      setTemperature(existingAgent.temperature);
      setMaxTokens(existingAgent.maxTokens);
      setCapabilities(existingAgent.capabilities);
      setTools(existingAgent.tools);
    }
  }

  const handleGenerate = () => {
    if (!description.trim()) {
      setError('الرجاء إدخال وصف للوكيل');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const result = createAgentFromDescription({
        description,
        type: agentType,
        name: agentName || undefined
      });

      setAgentName(result.agent.name || '');
      setSystemPrompt(result.systemPrompt);
      setCapabilities(result.suggestedCapabilities);
      setTools(result.suggestedTools);
      setStep('configure');
    } catch (err) {
      setError('حدث خطأ في إنشاء الوكيل');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = () => {
    if (!agentName.trim()) {
      setError('الرجاء إدخال اسم للوكيل');
      return;
    }

    const agent: Agent = {
      id: agentId || crypto.randomUUID(),
      userId: 'local-user',
      name: agentName,
      description: description.substring(0, 200),
      type: agentType,
      status: 'draft',
      systemPrompt,
      capabilities,
      tools,
      integrations: [],
      memory: [],
      defaultModel: 'gpt-4',
      temperature,
      maxTokens,
      filterLevel: 3,
      streamingEnabled: true,
      tags: [agentType],
      category: AGENT_TYPES.find(t => t.value === agentType)?.label || 'عام',
      usageCount: 0,
      rating: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    saveAgent(agent);
    onAgentCreated?.(agent);
  };

  return (
    <div className="max-w-4xl mx-auto p-6" dir="rtl">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          {agentId ? 'تعديل الوكيل' : 'بناء وكيل ذكي جديد'}
        </h1>
        <p className="text-gray-600">
          قم بوصف الوكيل الذي تريده وسنقوم ببنائه لك تلقائياً
        </p>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center justify-center mb-8">
        {['describe', 'configure', 'review'].map((s, i) => (
          <div key={s} className="flex items-center">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
              step === s 
                ? 'bg-blue-600 text-white' 
                : ['describe', 'configure', 'review'].indexOf(step) > i
                  ? 'bg-green-500 text-white'
                  : 'bg-gray-200 text-gray-500'
            }`}>
              {i + 1}
            </div>
            {i < 2 && (
              <div className={`w-20 h-1 mx-2 ${
                ['describe', 'configure', 'review'].indexOf(step) > i
                  ? 'bg-green-500'
                  : 'bg-gray-200'
              }`} />
            )}
          </div>
        ))}
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
          {error}
        </div>
      )}

      {/* Step 1: Description */}
      {step === 'describe' && (
        <div className="space-y-6">
          {/* Agent Type Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              نوع الوكيل
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {AGENT_TYPES.map(type => (
                <button
                  key={type.value}
                  onClick={() => setAgentType(type.value)}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    agentType === type.value
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="text-2xl mb-1">{type.icon}</div>
                  <div className="font-medium text-sm">{type.label}</div>
                  <div className="text-xs text-gray-500">{type.description}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Description Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              وصف الوكيل *
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="مثال: أريد بناء وكيل متخصص في تحليل البيانات المالية للشركات الناشئة، يستطيع قراءة ملفات Excel وتقديم تقارير شاملة مع رسوم بيانية..."
              className="w-full h-40 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              dir="rtl"
            />
            <div className="text-sm text-gray-500 mt-1">
              كلما كان الوصف أكثر تفصيلاً، كان الوكيل أفضل
            </div>
          </div>

          {/* Generate Button */}
          <button
            onClick={handleGenerate}
            disabled={isLoading || !description.trim()}
            className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-lg hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            {isLoading ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin h-5 w-5 ml-2" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                جاري بناء الوكيل...
              </span>
            ) : (
              '🚀 بناء الوكيل الذكي'
            )}
          </button>
        </div>
      )}

      {/* Step 2: Configure */}
      {step === 'configure' && (
        <div className="space-y-6">
          {/* Agent Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              اسم الوكيل *
            </label>
            <input
              type="text"
              value={agentName}
              onChange={(e) => setAgentName(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              placeholder="أدخل اسم الوكيل"
              dir="rtl"
            />
          </div>

          {/* System Prompt */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              تعليمات الوكيل (System Prompt)
            </label>
            <textarea
              value={systemPrompt}
              onChange={(e) => setSystemPrompt(e.target.value)}
              className="w-full h-48 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 resize-none font-mono text-sm"
              dir="rtl"
            />
          </div>

          {/* AI Settings */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                درجة الإبداع (Temperature): {temperature}
              </label>
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={temperature}
                onChange={(e) => setTemperature(parseFloat(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500">
                <span>دقيق</span>
                <span>متوازن</span>
                <span>مبدع</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                الحد الأقصى للرموز: {maxTokens}
              </label>
              <input
                type="range"
                min="100"
                max="8000"
                step="100"
                value={maxTokens}
                onChange={(e) => setMaxTokens(parseInt(e.target.value))}
                className="w-full"
              />
            </div>
          </div>

          {/* Capabilities */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              قدرات الوكيل
            </label>
            <div className="flex flex-wrap gap-2">
              {capabilities.map((cap, i) => (
                <span key={i} className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                  ✓ {cap.name}
                </span>
              ))}
            </div>
          </div>

          {/* Tools */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              أدوات الوكيل
            </label>
            <div className="flex flex-wrap gap-2">
              {tools.length > 0 ? (
                tools.map((tool, i) => (
                  <span key={i} className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">
                    🔧 {tool.name}
                  </span>
                ))
              ) : (
                <span className="text-gray-500 text-sm">لا توجد أدوات محددة</span>
              )}
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex gap-4">
            <button
              onClick={() => setStep('describe')}
              className="flex-1 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
            >
              رجوع
            </button>
            <button
              onClick={handleSave}
              className="flex-1 py-3 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700"
            >
              💾 حفظ الوكيل
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Review */}
      {step === 'review' && (
        <div className="space-y-6">
          <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
            <div className="text-5xl mb-4">✅</div>
            <h2 className="text-2xl font-bold text-green-800 mb-2">
              تم إنشاء الوكيل بنجاح!
            </h2>
            <p className="text-green-700">
              الوكيل "{agentName}" جاهز للاستخدام
            </p>
          </div>

          <div className="bg-gray-50 rounded-lg p-6">
            <h3 className="font-bold text-gray-800 mb-3">تفاصيل الوكيل:</h3>
            <div className="space-y-2 text-sm">
              <div><strong>الاسم:</strong> {agentName}</div>
              <div><strong>النوع:</strong> {AGENT_TYPES.find(t => t.value === agentType)?.label}</div>
              <div><strong>الإبداع:</strong> {temperature}</div>
              <div><strong>الحد الأقصى:</strong> {maxTokens} رمز</div>
            </div>
          </div>

          <div className="flex gap-4">
            {onCancel ? (
              <button
                onClick={onCancel}
                className="flex-1 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
              >
                إغلاق
              </button>
            ) : (
              <button
                onClick={() => window.location.href = '/dashboard'}
                className="flex-1 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700"
              >
                الذهاب للوحة التحكم
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
