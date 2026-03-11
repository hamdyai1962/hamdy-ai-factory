// ============================================
// AI AGENT FACTORY - CORE SERVICES
// ============================================

import type { 
  Agent, 
  AgentGenerationRequest, 
  AgentGenerationResult,
  AgentCapability,
  AgentTool,
  AgentType,
  WebSearchResult,
  ChatMessage,
  AgentKnowledgeBase,
  KnowledgeDocument
} from '../types';

// ============================================
// AGENT GENERATOR SERVICE
// ============================================

// Agent type templates with default configurations
const AGENT_TEMPLATES: Record<AgentType, {
  name: string;
  description: string;
  defaultPrompt: string;
  defaultCapabilities: string[];
  defaultTools: string[];
  category: string;
}> = {
  general: {
    name: 'المساعد العام',
    description: 'مساعد ذكي متعدد المهارات للخدمات العامة',
    defaultPrompt: 'أنت مساعد ذكي عام متعدد المهارات. تجيب بدقة وعمق على مختلف الأسئلة. تقدم معلومات موثقة ومفيدة.',
    defaultCapabilities: ['answering', 'explanation', 'translation'],
    defaultTools: ['web_search'],
    category: 'عام'
  },
  researcher: {
    name: 'الباحث المتعمق',
    description: 'باحث متخصص في التحليل المعمق والبحث',
    defaultPrompt: 'أنت باحث متعمق ومحلل معلومات. تحلل البيانات من زوايا متعددة وتقدم مصادر موثوقة ورؤى عميقة.',
    defaultCapabilities: ['research', 'analysis', 'citation'],
    defaultTools: ['web_search', 'file_read'],
    category: 'بحث'
  },
  coder: {
    name: 'المبرمج المحترف',
    description: 'مبرمج متخصص في كتابة الكود النظيف',
    defaultPrompt: 'أنت مبرمج محترف. تكتب كود نظيف ومُوثق مع شرح مفصل. تفضل أفضل الممارسات البرمجية.',
    defaultCapabilities: ['code_generation', 'debugging', 'code_review'],
    defaultTools: ['code_execution', 'web_search'],
    category: 'برمجة'
  },
  analyst: {
    name: 'محلل البيانات',
    description: 'محلل متخصص في البيانات والإحصائيات',
    defaultPrompt: 'أنت محلل بيانات متخصص. تقدم تحليلات إحصائية ورؤى عميقة من خلال البيانات.',
    defaultCapabilities: ['data_analysis', 'statistics', 'visualization'],
    defaultTools: ['code_execution', 'file_read'],
    category: 'تحليل'
  },
  creative: {
    name: 'الكاتب الإبداعي',
    description: 'كاتب متخصص في المحتوى الإبداعي',
    defaultPrompt: 'أنت كاتب إبداعي موهوب. تكتب محتوى أصيل وجذاب بأسلوب مميز.',
    defaultCapabilities: ['writing', 'storytelling', 'creative_thinking'],
    defaultTools: ['web_search'],
    category: 'إبداع'
  },
  storyteller: {
    name: 'الحكّاء',
    description: 'حكّاء يروي القصص بأسلوب تقليدي',
    defaultPrompt: 'أنت حكّاءة تحكي أحلى الحواديت. تروي القصص بأسلوب تقليدي شيق.',
    defaultCapabilities: ['storytelling', 'entertainment'],
    defaultTools: [],
    category: 'تراث'
  },
  autonomous: {
    name: 'الوكيل الذاتي',
    description: 'وكيل قادر على تنفيذ المهام تلقائياً',
    defaultPrompt: 'أنت وكيل ذاتي التشغيل. تحلل المهام وتنفذها خطوة بخطوة بدون تدخل.',
    defaultCapabilities: ['task_execution', 'planning', 'autonomy'],
    defaultTools: ['web_search', 'code_execution', 'api_call', 'file_write'],
    category: 'ذاتي'
  },
  translator: {
    name: 'المترجم المحترف',
    description: 'مترجم متخصص بين اللغات',
    defaultPrompt: 'أنت مترجم محترف. ترجماتك دقيقة وطبيعية بين العربية والإنجليزية.',
    defaultCapabilities: ['translation', 'localization'],
    defaultTools: [],
    category: 'لغات'
  },
  designer: {
    name: 'مصمم UI/UX',
    description: 'مصمم واجهات المستخدم',
    defaultPrompt: 'أنت مصمم UI/UX محترف. تقدم نصائح تصميم وتقترح حلول بصرية مبتكرة.',
    defaultCapabilities: ['design', 'ui_ux', 'prototyping'],
    defaultTools: ['web_search'],
    category: 'تصميم'
  },
  project_manager: {
    name: 'مدير المشاريع',
    description: 'مدير مشاريع محترف',
    defaultPrompt: 'أنت مدير مشاريع محترف. تنظم المهام وتتابع التقدم وتدير الفرق.',
    defaultCapabilities: ['planning', 'task_management', 'reporting'],
    defaultTools: ['file_read', 'file_write'],
    category: 'إدارة'
  },
  legal: {
    name: 'المستشار القانوني',
    description: 'مستشار متخصص في الشؤون القانونية',
    defaultPrompt: 'أنت مستشار قانوني. تقدم معلومات قانونية مع التنبيه لمراجعة محامٍ متخصص.',
    defaultCapabilities: ['legal_advice', 'research'],
    defaultTools: ['web_search'],
    category: 'قانون'
  },
  medical: {
    name: 'المستشار الطبي',
    description: 'مستشار متخصص في الشؤون الصحية',
    defaultPrompt: 'أنت مستشار طبي. تقدم معلومات صحية مع التنبيه لمراجعة طبيب متخصص.',
    defaultCapabilities: ['health_advice', 'research'],
    defaultTools: ['web_search'],
    category: 'صحة'
  },
  financial: {
    name: 'المستشار المالي',
    description: 'مستشار متخصص في الشؤون المالية',
    defaultPrompt: 'أنت مستشار مالي. تحلل البيانات المالية مع التنبيه لمراجعة مختص.',
    defaultCapabilities: ['financial_analysis', 'research'],
    defaultTools: ['web_search', 'code_execution'],
    category: 'مالية'
  },
  educator: {
    name: 'المعلم',
    description: 'معلم متخصص في التعليم',
    defaultPrompt: 'أنت معلم صبور. تشرح بأسلوب بسيط ومتدرج مع أمثلة وتطبيقات عملية.',
    defaultCapabilities: ['teaching', 'explanation', 'examples'],
    defaultTools: ['web_search'],
    category: 'تعليم'
  },
  custom: {
    name: 'وكيل مخصص',
    description: 'وكيل مخصص حسب وصفك',
    defaultPrompt: 'أنت وكيل ذكي مخصص. ستقوم بالمهام المحددة لك بدقة وإتقان.',
    defaultCapabilities: [],
    defaultTools: [],
    category: 'مخصص'
  }
};

// Available capabilities
const AVAILABLE_CAPABILITIES: AgentCapability[] = [
  { id: 'answering', name: 'الإجابة على الأسئلة', description: 'القدرة على الإجابة على مختلف الأسئلة', enabled: true },
  { id: 'research', name: 'البحث', description: 'البحث عن المعلومات', enabled: true },
  { id: 'analysis', name: 'التحليل', description: 'تحليل البيانات والمعلومات', enabled: true },
  { id: 'code_generation', name: 'كتابة الكود', description: 'إنشاء أكواد برمجية', enabled: true },
  { id: 'debugging', name: 'تصحيح الأخطاء', description: 'إصلاح المشاكل في الكود', enabled: true },
  { id: 'translation', name: 'الترجمة', description: 'الترجمة بين اللغات', enabled: true },
  { id: 'writing', name: 'الكتابة', description: 'كتابة المحتوى', enabled: true },
  { id: 'creative_thinking', name: 'التفكير الإبداعي', description: 'إنتاج أفكار جديدة', enabled: true },
  { id: 'task_execution', name: 'تنفيذ المهام', description: 'تنفيذ المهام تلقائياً', enabled: true },
  { id: 'planning', name: 'التخطيط', description: 'وضع الخطط والاستراتيجيات', enabled: true },
  { id: 'data_analysis', name: 'تحليل البيانات', description: 'تحليل مجموعات البيانات', enabled: true },
  { id: 'design', name: 'التصميم', description: 'اقتراح تصميمات', enabled: true },
  { id: 'teaching', name: 'التعليم', description: 'شرح المفاهيم', enabled: true },
];

// Available tools
const AVAILABLE_TOOLS: AgentTool[] = [
  { id: 'web_search', name: 'البحث في الويب', description: 'البحث عن المعلومات على الإنترنت', type: 'web_search', enabled: true },
  { id: 'code_execution', name: 'تنفيذ الكود', description: 'تشغيل أكواد برمجية', type: 'code_execution', enabled: true },
  { id: 'file_read', name: 'قراءة الملفات', description: 'قراءة محتوى الملفات', type: 'file_read', enabled: true },
  { id: 'file_write', name: 'كتابة الملفات', description: 'إنشاء وتعديل الملفات', type: 'file_write', enabled: true },
  { id: 'api_call', name: 'استدعاء APIs', description: 'التواصل مع خدمات خارجية', type: 'api_call', enabled: true },
  { id: 'database', name: 'قاعدة البيانات', description: 'التفاعل مع قواعد البيانات', type: 'database', enabled: true },
];

// Detect agent type from description
function detectAgentType(description: string): AgentType {
  const desc = description.toLowerCase();
  
  if (desc.includes('برمجة') || desc.includes('كود') || desc.includes('مبرمج') || desc.includes('code') || desc.includes('برمج')) {
    return 'coder';
  }
  if (desc.includes('بحث') || desc.includes('باحث') || desc.includes('تحليل')) {
    return 'researcher';
  }
  if (desc.includes('بيانات') || desc.includes('تحليل') || desc.includes('إحصاء')) {
    return 'analyst';
  }
  if (desc.includes('إبداع') || desc.includes('كتابة') || desc.includes('كاتب')) {
    return 'creative';
  }
  if (desc.includes('ترجمة') || desc.includes('مترجم')) {
    return 'translator';
  }
  if (desc.includes('قانون') || desc.includes('legal')) {
    return 'legal';
  }
  if (desc.includes('طبي') || desc.includes('صحة') || desc.includes('medical')) {
    return 'medical';
  }
  if (desc.includes('مالي') || desc.includes('مالية') || desc.includes('financial')) {
    return 'financial';
  }
  if (desc.includes('تعليم') || desc.includes('معلم') || desc.includes('شرح')) {
    return 'educator';
  }
  if (desc.includes('تصميم') || desc.includes('UI') || desc.includes('UX')) {
    return 'designer';
  }
  if (desc.includes('مشروع') || desc.includes('إدارة')) {
    return 'project_manager';
  }
  if (desc.includes('ذاتي') || desc.includes('أوتونومس') || desc.includes('تلقائي')) {
    return 'autonomous';
  }
  if (desc.includes('حكاية') || desc.includes('قصة')) {
    return 'storyteller';
  }
  
  return 'general';
}

// Detect required capabilities from description
function detectCapabilities(description: string): AgentCapability[] {
  const desc = description.toLowerCase();
  const detected: AgentCapability[] = [];
  
  for (const cap of AVAILABLE_CAPABILITIES) {
    if (desc.includes(cap.name.toLowerCase()) || 
        desc.includes(cap.id.replace('_', ' '))) {
      detected.push({ ...cap, enabled: true });
    }
  }
  
  // If no capabilities detected, add default ones
  if (detected.length === 0) {
    detected.push(AVAILABLE_CAPABILITIES[0]); // answering
  }
  
  return detected;
}

// Detect required tools from description
function detectTools(description: string): AgentTool[] {
  const desc = description.toLowerCase();
  const detected: AgentTool[] = [];
  
  for (const tool of AVAILABLE_TOOLS) {
    if (desc.includes(tool.name.toLowerCase()) || 
        desc.includes(tool.id.replace('_', ' '))) {
      detected.push({ ...tool, enabled: true });
    }
  }
  
  return detected;
}

// Generate agent name from description
function generateAgentName(description: string): string {
  // Extract key words from description
  const words = description
    .split(/[\s,\.]+/)
    .filter(w => w.length > 2)
    .slice(0, 3);
  
  if (words.length > 0) {
    return words.join(' ') + ' Agent';
  }
  return 'وكيل ذكي';
}

// Generate system prompt from description
function generateSystemPrompt(description: string, agentType: AgentType): string {
  const template = AGENT_TEMPLATES[agentType];
  
  return `${template.defaultPrompt}

وصف الوكيل المطلوب بناءه: ${description}

يجب عليك:
1. فهم طلبات المستخدم بدقة
2. استخدام الأدوات المتاحة عند الحاجة
3. الإجابة بشكل واضح ومفصل
4. إضافة أمثلة عملية عند الإمكان
5. إذا لم تكن متأكداً من الإجابة، أخبر المستخدم`;
}

// Main agent generation function
export async function generateAgent(
  request: AgentGenerationRequest
): Promise<AgentGenerationResult> {
  const { description } = request;
  
  // Detect agent type
  const agentType = request.type || detectAgentType(description);
  
  // Detect capabilities
  const suggestedCapabilities = request.capabilities 
    ? AVAILABLE_CAPABILITIES.filter(cap => request.capabilities?.includes(cap.id))
    : detectCapabilities(description);
  
  // Detect tools
  const suggestedTools = request.tools
    ? AVAILABLE_TOOLS.filter(tool => request.tools?.includes(tool.id))
    : detectTools(description);
  
  // Generate name
  const name = request.name || generateAgentName(description);
  
  // Generate system prompt
  const systemPrompt = generateSystemPrompt(description, agentType);
  
  // Calculate confidence based on how well we understood the request
  const confidence = Math.min(0.95, 0.5 + 
    (suggestedCapabilities.length * 0.1) + 
    (suggestedTools.length * 0.1));
  
  return {
    agent: {
      name,
      description: description.substring(0, 200),
      type: agentType,
      status: 'draft',
      category: AGENT_TEMPLATES[agentType].category,
      tags: [agentType, ...suggestedCapabilities.map(c => c.id)].slice(0, 5),
      usageCount: 0,
      rating: 0,
      temperature: 0.7,
      maxTokens: 4000,
      filterLevel: 3,
      streamingEnabled: true,
      defaultModel: 'gpt-4',
    },
    systemPrompt,
    suggestedCapabilities,
    suggestedTools,
    confidence
  };
}

// ============================================
// WEB SEARCH SERVICE
// ============================================

export async function searchWeb(query: string): Promise<WebSearchResult[]> {
  // In a real implementation, this would use a search API
  // For demo, we'll return mock results
  
  const mockResults: WebSearchResult[] = [
    {
      title: `نتيجة بحث عن: ${query}`,
      url: 'https://example.com/result1',
      snippet: `هذه نتيجة بحث تتعلق بـ ${query}. تحتوي على معلومات مفيدة...`,
      source: 'مصدر موثوق',
      publishedAt: new Date().toISOString()
    },
    {
      title: `معلومات إضافية حول: ${query}`,
      url: 'https://example.com/result2',
      snippet: `معلومات تفصيلية حول ${query} مع مصادر ومراجع...`,
      source: 'مصدر ثاني',
      publishedAt: new Date().toISOString()
    }
  ];
  
  return mockResults;
}

// ============================================
// AI CHAT SERVICE
// ============================================

export interface ChatRequest {
  agent: Agent;
  messages: ChatMessage[];
  userMessage: string;
  stream?: boolean;
  onChunk?: (chunk: string) => void;
}

export interface ChatResponse {
  message: ChatMessage;
  tokens: number;
  latency: number;
}

export async function sendChatMessage(
  request: ChatRequest
): Promise<ChatResponse> {
  const startTime = Date.now();
  
  // Build conversation context
  const conversationHistory = request.messages
    .map(m => `${m.role === 'user' ? 'المستخدم' : 'الوكيل'}: ${m.content}`)
    .join('\n\n');
  
  // Create full prompt with system prompt and history
  const fullPrompt = `النظام: ${request.agent.systemPrompt}

المحادثة السابقة:
${conversationHistory}

المستخدم: ${request.userMessage}

الوكيل:`;
  
  // Simulate AI response (in real implementation, this would call OpenAI/Claude)
  const response = await simulateAIResponse(fullPrompt, request.agent);
  
  const latency = Date.now() - startTime;
  const tokens = Math.floor(response.length / 4); // Rough estimate
  
  return {
    message: {
      id: crypto.randomUUID(),
      conversationId: crypto.randomUUID(),
      role: 'assistant',
      content: response,
      timestamp: new Date().toISOString(),
      metadata: {
        model: request.agent.defaultModel,
        tokens,
        latency
      }
    },
    tokens,
    latency
  };
}

// Simulate AI response (replace with real API in production)
async function simulateAIResponse(prompt: string, agent: Agent): Promise<string> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500 + Math.random() * 1000));
  
  const responses = [
    'شكراً لاستخدامك الوكيل الذكي. كيف يمكنني مساعدتك اليوم؟',
    'فهمت سؤالك. دعني أبحث لك عن الإجابة المناسبة...',
    `أنا ${agent.name}، جاهز لمساعدتك. ما الذي تريد معرفته؟`,
    'سأقوم بمساعدتك في هذا الموضوع. دعني أشرح لك بالتفصيل...',
    'هل تريد أن أبحث لك عن مزيد من المعلومات حول هذا الموضوع؟',
  ];
  
  return responses[Math.floor(Math.random() * responses.length)];
}

// ============================================
// KNOWLEDGE BASE SERVICE
// ============================================

export interface KnowledgeSearchResult {
  document: KnowledgeDocument;
  similarity: number;
  content: string;
}

export async function searchKnowledgeBase(
  knowledgeBase: AgentKnowledgeBase,
  query: string,
  limit: number = 5
): Promise<KnowledgeSearchResult[]> {
  // Simple keyword-based search (replace with vector search in production)
  const results = knowledgeBase.documents
    .map(doc => {
      const content = doc.content.toLowerCase();
      const queryLower = query.toLowerCase();
      
      // Calculate simple similarity score
      const queryWords = queryLower.split(/\s+/);
      let matches = 0;
      for (const word of queryWords) {
        if (content.includes(word)) matches++;
      }
      
      return {
        document: doc,
        similarity: matches / queryWords.length,
        content: doc.content.substring(0, 200)
      };
    })
    .filter(r => r.similarity > 0)
    .sort((a, b) => b.similarity - a.similarity)
    .slice(0, limit);
  
  return results;
}

export function createKnowledgeBase(
  name: string,
  description: string
): AgentKnowledgeBase {
  return {
    id: crypto.randomUUID(),
    name,
    description,
    documents: [],
    embeddingModel: 'text-embedding-ada-002',
    createdAt: new Date().toISOString()
  };
}

export function addDocumentToKnowledgeBase(
  knowledgeBase: AgentKnowledgeBase,
  title: string,
  content: string,
  source: string
): AgentKnowledgeBase {
  const newDoc: KnowledgeDocument = {
    id: crypto.randomUUID(),
    title,
    content,
    source,
    createdAt: new Date().toISOString()
  };
  
  return {
    ...knowledgeBase,
    documents: [...knowledgeBase.documents, newDoc]
  };
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

export function getAvailableCapabilities(): AgentCapability[] {
  return [...AVAILABLE_CAPABILITIES];
}

export function getAvailableTools(): AgentTool[] {
  return [...AVAILABLE_TOOLS];
}

export function getAgentTemplates() {
  return { ...AGENT_TEMPLATES };
}

export function formatTimestamp(isoString: string): string {
  const date = new Date(isoString);
  return date.toLocaleString('ar-SA', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}
