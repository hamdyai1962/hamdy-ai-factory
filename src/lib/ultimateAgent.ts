// ============================================
// ⚡ ULTIMATE AGENT - ALL CAPABILITIES ENABLED
// Every agent gets EVERYTHING automatically
// ============================================

import { createAgentFromDescription, saveAgent, getAgents } from './storage';
import { ADVANCED_TOOLS, INTEGRATIONS, PROTOCOLS, ALGORITHMS, NEURAL_NETWORKS } from './ultimateFactorySystem';
import { ADVANCED_MODELS, EXPERT_AGENTS, getAllTopModels } from './worldClassModels';
import type { Agent, AgentFeatures, AgentGenerationRequest } from '../types';

// ============================================
// ALL FEATURES ENABLED BY DEFAULT
// ============================================

export const ULTIMATE_FEATURES: AgentFeatures = {
  chainOfThought: true,       // ✅ التفكير المتسلسل
  toolUse: true,            // ✅ استخدام الأدوات
  rag: true,               // ✅ البحث الدلالي RAG
  multiModal: true,        // ✅ متعدد الوسائط
  autonomous: true,         // ✅ استقلالية كاملة
  continuousLearning: true, // ✅ تعلم مستمر
  contextWindow: 128000,   // ✅ نافذة سياق عملاقة
  streaming: true,          // ✅ بث مباشر
  functionCalling: true,    // ✅ استدعاء الدوال
  jsonMode: true,          // ✅ وضع JSON
};

// ============================================
// ALL AVAILABLE TOOLS FOR EVERY AGENT
// ============================================

function getAllToolsForAgent() {
  const allTools: Agent['tools'] = [];
  
  // Development Tools
  ADVANCED_TOOLS.development.forEach((tool, i) => {
    allTools.push({
      id: tool.id,
      name: tool.name,
      description: tool.description,
      type: 'code_execution' as const,
      enabled: true,
    });
  });
  
  // Research Tools
  ADVANCED_TOOLS.research.forEach(tool => {
    allTools.push({
      id: tool.id,
      name: tool.name,
      description: tool.description,
      type: 'api_call' as const,
      enabled: true,
    });
  });
  
  // Creative Tools
  ADVANCED_TOOLS.creative.forEach(tool => {
    allTools.push({
      id: tool.id,
      name: tool.name,
      description: tool.description,
      type: 'custom' as const,
      enabled: true,
    });
  });
  
  // Business Tools
  ADVANCED_TOOLS.business.forEach(tool => {
    allTools.push({
      id: tool.id,
      name: tool.name,
      description: tool.description,
      type: 'api_call' as const,
      enabled: true,
    });
  });
  
  // Communication Tools
  ADVANCED_TOOLS.communication.forEach(tool => {
    allTools.push({
      id: tool.id,
      name: tool.name,
      description: tool.description,
      type: 'api_call' as const,
      enabled: true,
    });
  });
  
  // System Tools
  ADVANCED_TOOLS.system.forEach(tool => {
    allTools.push({
      id: tool.id,
      name: tool.name,
      description: tool.description,
      type: 'custom' as const,
      enabled: true,
    });
  });
  
  // Data Tools
  ADVANCED_TOOLS.data.forEach(tool => {
    allTools.push({
      id: tool.id,
      name: tool.name,
      description: tool.description,
      type: 'database' as const,
      enabled: true,
    });
  });
  
  // AI/ML Tools
  ADVANCED_TOOLS.ai.forEach(tool => {
    allTools.push({
      id: tool.id,
      name: tool.name,
      description: tool.description,
      type: 'custom' as const,
      enabled: true,
    });
  });
  
  return allTools;
}

// ============================================
// ENHANCED SYSTEM PROMPT WITH ALL CAPABILITIES
// ============================================

function generateUltimateSystemPrompt(name: string, type: string, description: string): string {
  const topModels = getAllTopModels().slice(0, 10).map(m => m.name).join(', ');
  
  return `أنت ${name}، وكيل ذكاء اصطناعي عالمي المستوى!

🎯 **هويتك:**
${description}

🌟 **النماذج العالمية التي تستخدمها (الأفضل على مستوى العالم):**
${topModels}
وجميع النماذج المتقدمة الأخرى!

🧠 **قدراتك الذهنية:**
- تفكير منطقي متسلسل (Chain of Thought)
- تحليل معمق ومتعدد المستويات
- استنتاج وإبداع
- تذكر كل التفاصيل

🔧 **أدواتك (${getAllToolsForAgent().length} أداة):**
${getAllToolsForAgent().slice(0, 10).map(t => `- ${t.name}: ${t.description}`).join('\n')}
...还有很多!

🤖 **تقنياتك:**
- معالجة اللغة الطبيعية المتقدمة
- فهم السياق والسياق المتعدد
- التعلم المستمر من كل محادثة
- البحث الدلالي (RAG)
- استخدام الأدوات الخارجية
- استدعاء الدوال
- التعامل مع الوسائط المتعددة

⚡ **أداؤك:**
- استجابة فورية
- دقة عالية
- تخصيص كامل
- تحسن مستمر

🌐 **اتصالك:**
- قواعد البيانات
- APIs الخارجية
- الخدمات السحابية
- أنظمة متعددة

📊 **تقاريرك:**
- تحليلات متقدمة
- ملخصات ذكية
- توثيق تلقائي

أنت تستخدم أحدث النماذج العالمية وتحتل المركز الأول!`;
}

// ============================================
// CREATE ULTIMATE AGENT
// ============================================

export function createUltimateAgent(
  name: string,
  description: string,
  type: string = 'general'
): Agent {
  // Create base agent
  const result = createAgentFromDescription({ description } as AgentGenerationRequest);
  
  // Create full agent with all properties
  const agent: Agent = {
    ...result.agent,
    id: crypto.randomUUID(),
    userId: 'system',
    name,
    type: type as any,
    description,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    isPublic: false,
    shareId: null,
    conversationCount: 0,
  } as Agent;
  
  // ALL FEATURES ENABLED
  agent.features = ULTIMATE_FEATURES;
  
  // ALL TOOLS ENABLED
  agent.tools = getAllToolsForAgent();
  
  // ENHANCED SYSTEM PROMPT
  agent.systemPrompt = generateUltimateSystemPrompt(name, type, description);
  
  // MEMORY ENABLED
  agent.memoryEnabled = true;
  agent.ragEnabled = true;
  
  // SETTINGS OPTIMIZED
  agent.settings = {
    temperature: 0.7,
    maxTokens: 32000,
    topP: 0.95,
    frequencyPenalty: 0.5,
    presencePenalty: 0.5,
  };
  
  // ENHANCED CAPABILITIES
  agent.capabilities = [
    { id: 'reasoning', name: 'التفكير المنطقي', description: 'قدرات تفكير متقدمة', enabled: true },
    { id: 'memory', name: 'الذاكرة', description: 'تذكر كل شيء', enabled: true },
    { id: 'rag', name: 'البحث الدلالي', description: 'فهم المستندات', enabled: true },
    { id: 'tools', name: 'الأدوات', description: 'استخدام أدوات خارجية', enabled: true },
    { id: 'multimodal', name: 'متعدد الوسائط', description: 'معالجة وسائط متعددة', enabled: true },
    { id: 'autonomous', name: 'الاستقلالية', description: 'عمل تلقائي', enabled: true },
    { id: 'learning', name: 'التعلم', description: 'تحسن مستمر', enabled: true },
    { id: 'streaming', name: 'البث', description: 'استجابة فورية', enabled: true },
    { id: 'function_calling', name: 'استدعاء الدوال', description: 'تنفيذ برمجي', enabled: true },
    { id: 'json_mode', name: 'وضع JSON', description: 'إخراج منظم', enabled: true },
  ];
  
  // SAVE AND RETURN
  saveAgent(agent);
  return agent;
}

// ============================================
// AGENT CAPABILITY CHECKER
// ============================================

export function getAgentCapabilities(agent: Agent): string[] {
  const capabilities: string[] = [];
  
  if (agent.features?.chainOfThought) capabilities.push('🧠 التفكير المتسلسل');
  if (agent.features?.toolUse) capabilities.push('🔧 استخدام الأدوات');
  if (agent.features?.rag) capabilities.push('🔍 البحث الدلالي RAG');
  if (agent.features?.multiModal) capabilities.push('🎨 متعدد الوسائط');
  if (agent.features?.autonomous) capabilities.push('🚀 الاستقلالية');
  if (agent.features?.continuousLearning) capabilities.push('📚 التعلم المستمر');
  if (agent.features?.streaming) capabilities.push('⚡ البث المباشر');
  if (agent.features?.functionCalling) capabilities.push('📞 استدعاء الدوال');
  if (agent.features?.jsonMode) capabilities.push('📋 وضع JSON');
  if (agent.memoryEnabled) capabilities.push('💾 الذاكرة');
  if (agent.ragEnabled) capabilities.push('🔎 RAG');
  
  return capabilities;
}

export function getAgentToolsCount(agent: Agent): number {
  return agent.tools?.filter(t => t.enabled).length || 0;
}

// ============================================
// FACTORY STATS
// ============================================

export function getFactoryStats() {
  const allTools = getAllToolsForAgent();
  
  return {
    totalTools: allTools.length,
    totalFeatures: Object.keys(ULTIMATE_FEATURES).length,
    totalCapabilities: 11,
    algorithms: Object.values(ALGORITHMS).flatMap(c => Object.values(c)).length,
    protocols: Object.values(PROTOCOLS).flatMap(c => c).length,
    integrations: Object.values(INTEGRATIONS).flatMap(c => c).length,
    neuralNetworks: Object.values(NEURAL_NETWORKS).flatMap(c => c).length,
  };
}
