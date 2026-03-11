// ============================================
// AGENT STORAGE SERVICE
// Local Storage Manager for AI Agents
// ============================================

import type { Agent, Conversation, ChatMessage, AgentGenerationRequest, AgentGenerationResult } from '../types';
import { generateAgent, sendChatMessage, ChatRequest, ChatResponse, createKnowledgeBase, addDocumentToKnowledgeBase } from './agentService';

const STORAGE_KEYS = {
  AGENTS: 'ai_factory_agents',
  CONVERSATIONS: 'ai_factory_conversations',
  CURRENT_USER: 'ai_factory_current_user',
  SETTINGS: 'ai_factory_settings'
};

// ============================================
// AGENT MANAGEMENT
// ============================================

export function getAgents(): Agent[] {
  const data = localStorage.getItem(STORAGE_KEYS.AGENTS);
  return data ? JSON.parse(data) : [];
}

export function getAgent(id: string): Agent | undefined {
  const agents = getAgents();
  return agents.find(a => a.id === id);
}

export function saveAgent(agent: Agent): Agent {
  const agents = getAgents();
  const existingIndex = agents.findIndex(a => a.id === agent.id);
  
  if (existingIndex >= 0) {
    agents[existingIndex] = { ...agent, updatedAt: new Date().toISOString() };
  } else {
    agents.push({
      ...agent,
      id: agent.id || crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
  }
  
  localStorage.setItem(STORAGE_KEYS.AGENTS, JSON.stringify(agents));
  return agent;
}

export function deleteAgent(id: string): boolean {
  const agents = getAgents();
  const filtered = agents.filter(a => a.id !== id);
  
  if (filtered.length === agents.length) return false;
  
  localStorage.setItem(STORAGE_KEYS.AGENTS, JSON.stringify(filtered));
  
  // Also delete related conversations
  const conversations = getConversations();
  const filteredConversations = conversations.filter(c => c.agentId !== id);
  localStorage.setItem(STORAGE_KEYS.CONVERSATIONS, JSON.stringify(filteredConversations));
  
  return true;
}

export function createAgentFromDescription(request: AgentGenerationRequest): AgentGenerationResult {
  // This is synchronous for now
  const result = generateAgentSync(request);
  
  const agent: Agent = {
    id: crypto.randomUUID(),
    userId: 'local-user',
    name: result.agent.name || 'وكيل جديد',
    description: result.agent.description || '',
    type: result.agent.type || 'general',
    status: 'draft',
    systemPrompt: result.systemPrompt,
    capabilities: result.suggestedCapabilities,
    tools: result.suggestedTools,
    integrations: [],
    memory: [],
    defaultModel: result.agent.defaultModel || 'gpt-4',
    temperature: result.agent.temperature || 0.7,
    maxTokens: result.agent.maxTokens || 4000,
    filterLevel: result.agent.filterLevel || 3,
    streamingEnabled: true,
    tags: result.agent.tags || [],
    category: result.agent.category || 'عام',
    usageCount: 0,
    rating: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  
  saveAgent(agent);
  
  return {
    ...result,
    agent
  };
}

// Synchronous version of generateAgent
function generateAgentSync(request: AgentGenerationRequest): AgentGenerationResult {
  const { description } = request;
  
  const AGENT_TEMPLATES: Record<string, {
    name: string;
    description: string;
    defaultPrompt: string;
    category: string;
  }> = {
    general: { name: 'المساعد العام', description: 'مساعد ذكي متعدد المهام', defaultPrompt: 'أنت مساعد ذكي عام.', category: 'عام' },
    coder: { name: 'المبرمج', description: 'مبرمج محترف', defaultPrompt: 'أنت مبرمج محترف.', category: 'برمجة' },
    researcher: { name: 'الباحث', description: 'باحث متعمق', defaultPrompt: 'أنت باحث متعمق.', category: 'بحث' },
    // ... more templates
  };
  
  const agentType = request.type || 'general';
  const template = AGENT_TEMPLATES[agentType] || AGENT_TEMPLATES.general;
  
  const words = description.split(/[\s,\.]+/).filter(w => w.length > 2).slice(0, 3);
  const name = request.name || (words.length > 0 ? words.join(' ') + ' Agent' : 'وكيل ذكي');
  
  return {
    agent: {
      name,
      description: description.substring(0, 200),
      type: agentType,
      status: 'draft',
      category: template.category,
      tags: [agentType],
      usageCount: 0,
      rating: 0,
      temperature: 0.7,
      maxTokens: 4000,
      filterLevel: 3,
      streamingEnabled: true,
      defaultModel: 'gpt-4'
    },
    systemPrompt: `${template.defaultPrompt}\n\nوصف الوكيل: ${description}`,
    suggestedCapabilities: [],
    suggestedTools: [],
    confidence: 0.85
  };
}

// ============================================
// CONVERSATION MANAGEMENT
// ============================================

export function getConversations(agentId?: string): Conversation[] {
  const data = localStorage.getItem(STORAGE_KEYS.CONVERSATIONS);
  let conversations: Conversation[] = data ? JSON.parse(data) : [];
  
  if (agentId) {
    conversations = conversations.filter(c => c.agentId === agentId);
  }
  
  return conversations.sort((a, b) => 
    new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
  );
}

export function getConversation(id: string): Conversation | undefined {
  const conversations = getConversations();
  return conversations.find(c => c.id === id);
}

export function createConversation(agentId: string, title: string = 'محادثة جديدة'): Conversation {
  const conversation: Conversation = {
    id: crypto.randomUUID(),
    agentId,
    userId: 'local-user',
    title,
    messages: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  
  const conversations = getConversations();
  conversations.push(conversation);
  localStorage.setItem(STORAGE_KEYS.CONVERSATIONS, JSON.stringify(conversations));
  
  // Update agent usage count
  const agent = getAgent(agentId);
  if (agent) {
    saveAgent({ ...agent, usageCount: agent.usageCount + 1 });
  }
  
  return conversation;
}

export function addMessageToConversation(
  conversationId: string,
  message: ChatMessage
): Conversation | undefined {
  const conversations = getConversations();
  const conversation = conversations.find(c => c.id === conversationId);
  
  if (!conversation) return undefined;
  
  conversation.messages.push(message);
  conversation.updatedAt = new Date().toISOString();
  
  localStorage.setItem(STORAGE_KEYS.CONVERSATIONS, JSON.stringify(conversations));
  
  return conversation;
}

export function deleteConversation(id: string): boolean {
  const conversations = getConversations();
  const filtered = conversations.filter(c => c.id !== id);
  
  if (filtered.length === conversations.length) return false;
  
  localStorage.setItem(STORAGE_KEYS.CONVERSATIONS, JSON.stringify(filtered));
  return true;
}

// ============================================
// CHAT SERVICE
// ============================================

export async function sendMessage(
  conversationId: string,
  agentId: string,
  userMessage: string,
  onChunk?: (chunk: string) => void
): Promise<ChatResponse> {
  const agent = getAgent(agentId);
  if (!agent) {
    throw new Error('الوكيل غير موجود');
  }
  
  const conversation = getConversation(conversationId);
  if (!conversation) {
    throw new Error('المحادثة غير موجودة');
  }
  
  // Add user message
  const userMsg: ChatMessage = {
    id: crypto.randomUUID(),
    conversationId,
    role: 'user',
    content: userMessage,
    timestamp: new Date().toISOString()
  };
  addMessageToConversation(conversationId, userMsg);
  
  // Get chat response
  const response = await sendChatMessage({
    agent,
    messages: conversation.messages,
    userMessage,
    onChunk
  });
  
  // Add assistant message
  addMessageToConversation(conversationId, response.message);
  
  return response;
}

// ============================================
// PUBLISH AGENT
// ============================================

export function publishAgent(agentId: string): string {
  const agent = getAgent(agentId);
  if (!agent) {
    throw new Error('الوكيل غير موجود');
  }
  
  // Generate a shareable URL
  const shareId = crypto.randomUUID().slice(0, 8);
  const publishUrl = `${window.location.origin}/agent/${shareId}`;
  
  // Save published agent
  const publishedAgent: Agent = {
    ...agent,
    status: 'published',
    publishedAt: new Date().toISOString(),
    publishedUrl: publishUrl
  };
  
  saveAgent(publishedAgent);
  
  return publishUrl;
}

export function getPublishedAgent(shareId: string): Agent | undefined {
  const agents = getAgents();
  return agents.find(a => 
    a.status === 'published' && 
    a.publishedUrl?.includes(shareId)
  );
}

// ============================================
// KNOWLEDGE BASE
// ============================================

export function updateAgentKnowledgeBase(
  agentId: string,
  title: string,
  content: string,
  source: string = 'user'
): Agent | undefined {
  const agent = getAgent(agentId);
  if (!agent) return undefined;
  
  let knowledgeBase = agent.knowledgeBase;
  
  if (!knowledgeBase) {
    knowledgeBase = createKnowledgeBase(`${agent.name} - قاعدة المعرفة`, '');
  }
  
  knowledgeBase = addDocumentToKnowledgeBase(knowledgeBase, title, content, source);
  
  const updatedAgent = {
    ...agent,
    knowledgeBase,
    updatedAt: new Date().toISOString()
  };
  
  saveAgent(updatedAgent);
  return updatedAgent;
}

// ============================================
// STATISTICS
// ============================================

export function getAgentStats(agentId: string) {
  const agent = getAgent(agentId);
  const conversations = getConversations(agentId);
  
  const totalMessages = conversations.reduce((sum, c) => sum + c.messages.length, 0);
  const totalTokens = conversations.reduce((sum, c) => 
    sum + c.messages.reduce((mSum, m) => 
      mSum + (m.metadata?.tokens || 0), 0
    ), 0
  );
  
  return {
    agent,
    totalConversations: conversations.length,
    totalMessages,
    totalTokens,
    averageLatency: 0, // Calculate from actual messages
    usageCount: agent?.usageCount || 0
  };
}

export function getAllStats() {
  const agents = getAgents();
  const allConversations = getConversations();
  
  return {
    totalAgents: agents.length,
    publishedAgents: agents.filter(a => a.status === 'published').length,
    totalConversations: allConversations.length,
    totalMessages: allConversations.reduce((sum, c) => sum + c.messages.length, 0)
  };
}
