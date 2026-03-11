// ============================================
// 🧠 AGENT MEMORY TOOLS
// 10 Tools for Agent Memory Management
// ============================================

export const MemoryTools = {
  // 1. Short Term Memory
  short_term_memory: {
    id: 'short_term_memory',
    name: 'الذاكرة قصيرة المدى',
    description: 'تخزين المعلومات المؤقتة خلال المحادثة الحالية',
    icon: '🔹',
    category: 'ذاكرة',
    capabilities: ['temp_storage', 'context_holding', 'session_data'],
    type: 'working',
  },
  
  // 2. Long Term Memory
  long_term_memory: {
    id: 'long_term_memory',
    name: 'الذاكرة طويلة المدى',
    description: 'تخزين المعلومات لفترات طويلة',
    icon: '💾',
    category: 'ذاكرة',
    capabilities: ['persistent_storage', 'lifetime_storage', 'archive'],
    type: 'persistent',
  },
  
  // 3. Episodic Memory
  episodic_memory: {
    id: 'episodic_memory',
    name: 'الذاكرة العرضية',
    description: 'تخزين التجارب والأحداث',
    icon: '🎬',
    category: 'ذاكرة',
    capabilities: ['experience_storage', 'event_logging', 'timeline'],
    type: 'experience',
  },
  
  // 4. Semantic Memory
  semantic_memory: {
    id: 'semantic_memory',
    name: 'الذاكرة الدلالية',
    description: 'تخزين المعرفة والمفاهيم',
    icon: '🧠',
    category: 'ذاكرة',
    capabilities: ['knowledge_storage', 'concept_storage', 'facts'],
    type: 'knowledge',
  },
  
  // 5. Working Memory
  working_memory: {
    id: 'working_memory',
    name: 'الذاكرة العاملة',
    description: 'معالجة المعلومات النشطة',
    icon: '⚙️',
    category: 'ذاكرة',
    capabilities: ['active_processing', 'task_data', 'temporary'],
    type: 'processing',
  },
  
  // 6. Conversation Memory
  conversation_memory: {
    id: 'conversation_memory',
    name: 'ذاكرة المحادثة',
    description: 'تخزين محادثات سابقة',
    icon: '💬',
    category: 'ذاكرة',
    capabilities: ['chat_history', 'context_remembering', 'user_prefs'],
    type: 'dialogue',
  },
  
  // 7. Agent Memory Store
  agent_memory_store: {
    id: 'agent_memory_store',
    name: 'مخزن ذاكرة الوكيل',
    description: 'تخزين شامل لذاكرة الوكيل',
    icon: '🗄️',
    category: 'ذاكرة',
    capabilities: ['unified_storage', 'cross_session', 'agent_state'],
    type: 'store',
  },
  
  // 8. Memory Compression
  memory_compression: {
    id: 'memory_compression',
    name: 'ضغط الذاكرة',
    description: 'ضغط وتخزين الذاكرة بكفاءة',
    icon: '📦',
    category: 'ذاكرة',
    capabilities: ['compression', 'optimization', 'efficiency'],
    type: 'optimization',
  },
  
  // 9. Memory Summarization
  memory_summarization: {
    id: 'memory_summarization',
    name: 'تلخيص الذاكرة',
    description: 'تلخيص الذكريات لتوفير المساحة',
    icon: '📝',
    category: 'ذاكرة',
    capabilities: ['summarization', 'key_extraction', 'abstraction'],
    type: 'processing',
  },
  
  // 10. Memory Retrieval Engine
  memory_retrieval: {
    id: 'memory_retrieval',
    name: 'محرك استرجاع الذاكرة',
    description: 'استرجاع الذكريات بدقة',
    icon: '🔍',
    category: 'ذاكرة',
    capabilities: ['semantic_retrieval', 'indexed_search', 'relevance'],
    type: 'retrieval',
  },
};

// ============================================
// COMBINE ALL MEMORY TOOLS
// ============================================

export const AllMemoryTools = MemoryTools;

export function getMemoryToolsCount() {
  return Object.keys(MemoryTools).length;
}

export function getAllMemoryTools() {
  return Object.values(MemoryTools);
}
