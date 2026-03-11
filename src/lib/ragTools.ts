// ============================================
// 📚 KNOWLEDGE & RAG TOOLS
// 10 Tools for Knowledge Management & RAG
// ============================================

export const RAGTools = {
  // 1. Vector Database Query
  vector_query: {
    id: 'vector_query',
    name: 'استعلام قاعدة المتجهات',
    description: 'البحث في قاعدة بيانات المتجهات',
    icon: '🔢',
    category: 'RAG',
    capabilities: ['semantic_search', 'similarity', 'vector_matching'],
  },
  
  // 2. Document Loader
  document_loader: {
    id: 'document_loader',
    name: 'تحميل المستندات',
    description: 'تحميل ومعالجة أنواع مختلفة من المستندات',
    icon: '📄',
    category: 'RAG',
    capabilities: ['pdf_loading', 'text_loading', 'html_loading', 'doc_loading'],
  },
  
  // 3. Embedding Generator
  embedding_generator: {
    id: 'embedding_generator',
    name: 'مولد التضمين',
    description: 'إنشاء متجهات التضمين للنصوص',
    icon: '🔢',
    category: 'RAG',
    capabilities: ['text_embedding', 'image_embedding', 'semantic_vectors'],
  },
  
  // 4. Knowledge Graph Builder
  kg_builder: {
    id: 'kg_builder',
    name: 'بناء رسم المعرفة',
    description: 'إنشاء رسم معاملة من البيانات',
    icon: '🕸️',
    category: 'RAG',
    capabilities: ['entity_extraction', 'relation_extraction', 'graph_construction'],
  },
  
  // 5. Document Chunking
  document_chunking: {
    id: 'document_chunking',
    name: 'تقسيم المستندات',
    description: 'تقسيم المستندات إلى أجزاء صغيرة',
    icon: '✂️',
    category: 'RAG',
    capabilities: ['fixed_chunks', 'semantic_chunks', 'overlapping_chunks'],
  },
  
  // 6. Semantic Search
  semantic_search: {
    id: 'semantic_search',
    name: 'البحث الدلالي',
    description: 'بحث يعتمد على المعنى وليس الكلمات',
    icon: '🔍',
    category: 'RAG',
    capabilities: ['meaning_search', 'context_search', 'intent_matching'],
  },
  
  // 7. Context Retrieval
  context_retrieval: {
    id: 'context_retrieval',
    name: 'استرجاع السياق',
    description: 'استرجاع المعلومات السياقية',
    icon: '📦',
    category: 'RAG',
    capabilities: ['context_fetch', 'relevant_docs', 'information_gathering'],
  },
  
  // 8. Knowledge Base Builder
  knowledge_base: {
    id: 'knowledge_base',
    name: 'بناء قاعدة المعرفة',
    description: 'إنشاء وإدارة قاعدة معرفة شاملة',
    icon: '📚',
    category: 'RAG',
    capabilities: ['kb_creation', 'content_organization', 'indexing'],
  },
  
  // 9. Data Indexing
  data_indexing: {
    id: 'data_indexing',
    name: 'فهرسة البيانات',
    description: 'فهرسة البيانات للبحث السريع',
    icon: '📑',
    category: 'RAG',
    capabilities: ['index_creation', 'metadata_indexing', 'search_optimization'],
  },
  
  // 10. Memory Retrieval
  memory_retrieval: {
    id: 'memory_retrieval',
    name: 'استرجاع الذاكرة',
    description: 'استرجاع المعلومات من الذاكرة',
    icon: '💾',
    category: 'RAG',
    capabilities: ['memory_fetch', 'past_interactions', 'learned_info'],
  },
};

// ============================================
// COMBINE ALL RAG TOOLS
// ============================================

export const AllRAGTools = RAGTools;

export function getRAGToolsCount() {
  return Object.keys(RAGTools).length;
}

export function getAllRAGTools() {
  return Object.values(RAGTools);
}
