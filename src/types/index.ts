// ============================================
// AI AGENT FACTORY - COMPREHENSIVE TYPES
// ============================================

// Base Types
export type AgentType = 
  | 'general' | 'researcher' | 'coder' | 'analyst' | 'creative'
  | 'storyteller' | 'autonomous' | 'translator' | 'designer' 
  | 'project_manager' | 'legal' | 'medical' | 'financial' | 'educator'
  | 'custom';

export type AgentStatus = 'draft' | 'active' | 'published' | 'archived';

export type FilterLevel = 0 | 1 | 2 | 3 | 4 | 5;

// Agent Capabilities
export interface AgentCapability {
  id: string;
  name: string;
  description: string;
  enabled: boolean;
  config?: Record<string, any>;
}

export interface AgentTool {
  id: string;
  name: string;
  description: string;
  type: 'web_search' | 'code_execution' | 'file_read' | 'file_write' | 'api_call' | 'database' | 'custom';
  enabled: boolean;
  config?: {
    apiKey?: string;
    endpoint?: string;
    parameters?: Record<string, any>;
  };
}

export interface AgentIntegration {
  id: string;
  name: string;
  provider: 'openai' | 'anthropic' | 'google' | 'cohere' | 'custom';
  model: string;
  apiKey?: string;
  enabled: boolean;
}

export interface AgentKnowledgeBase {
  id: string;
  name: string;
  description: string;
  documents: KnowledgeDocument[];
  embeddingModel?: string;
  createdAt: string;
}

export interface KnowledgeDocument {
  id: string;
  title: string;
  content: string;
  source: string;
  createdAt: string;
}

// Memory Types
export interface AgentMemory {
  id: string;
  type: 'short_term' | 'long_term' | 'working';
  content: string;
  importance: number;
  createdAt: string;
  accessedAt: string;
}

// Agent Definition
export interface AgentFeatures {
  chainOfThought: boolean;      // التفكير المتسلسل
  toolUse: boolean;            // استخدام الأدوات
  rag: boolean;               // البحث الدلالي
  multiModal: boolean;        // متعدد الوسائط
  autonomous: boolean;         // الاستقلالية
  continuousLearning: boolean; // التعلم المستمر
  contextWindow: number;       // نافذة السياق
  streaming: boolean;          // البث المباشر
  functionCalling: boolean;    // استدعاء الدوال
  jsonMode: boolean;          // وضع JSON
}

export interface Agent {
  id: string;
  userId: string;
  name: string;
  description: string;
  avatar?: string;
  
  // Core Configuration
  type: AgentType;
  status: AgentStatus;
  
  // Prompt Configuration
  systemPrompt: string;
  userPromptTemplate?: string;
  
  // Capabilities & Tools
  capabilities: AgentCapability[];
  tools: AgentTool[];
  integrations: AgentIntegration[];
  
  // Knowledge & Memory
  knowledgeBase?: AgentKnowledgeBase;
  memory: AgentMemory[];
  ragEnabled?: boolean;
  memoryEnabled?: boolean;
  
  // AI Configuration
  defaultModel: string;
  temperature: number;
  maxTokens: number;
  filterLevel: FilterLevel;
  settings?: {
    temperature: number;
    maxTokens: number;
    topP: number;
    frequencyPenalty: number;
    presencePenalty: number;
  };
  
  // Enhanced Features
  features?: AgentFeatures;
  
  // Behavior
  responseFormat?: 'text' | 'json' | 'markdown' | 'html';
  streamingEnabled: boolean;
  
  // Metadata
  tags: string[];
  category: string;
  usageCount: number;
  rating: number;
  createdAt: string;
  updatedAt: string;
  publishedAt?: string;
  publishedUrl?: string;
}

// Conversation & Messages
export interface Conversation {
  id: string;
  agentId: string;
  userId: string;
  title: string;
  messages: ChatMessage[];
  createdAt: string;
  updatedAt: string;
}

export interface ChatMessage {
  id: string;
  conversationId: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  metadata?: {
    model?: string;
    tokens?: number;
    latency?: number;
  };
}

// User Types
export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  role: 'user' | 'admin';
  createdAt: string;
}

// Agent Generation Request
export interface AgentGenerationRequest {
  description: string;
  name?: string;
  type?: AgentType;
  capabilities?: string[];
  tools?: string[];
  knowledge?: string;
}

// Agent Generation Result
export interface AgentGenerationResult {
  agent: Partial<Agent>;
  systemPrompt: string;
  suggestedCapabilities: AgentCapability[];
  suggestedTools: AgentTool[];
  confidence: number;
}

// Web Search Types
export interface WebSearchResult {
  title: string;
  url: string;
  snippet: string;
  source: string;
  publishedAt?: string;
}

// Analytics Types
export interface AgentAnalytics {
  agentId: string;
  totalConversations: number;
  totalMessages: number;
  totalTokens: number;
  averageRating: number;
  dailyUsage: DailyUsage[];
}

export interface DailyUsage {
  date: string;
  messages: number;
  tokens: number;
}
