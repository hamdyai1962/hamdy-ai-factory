// ============================================
// 🔍 RESEARCH & SEARCH TOOLS
// 15 Tools for Information Gathering
// ============================================

export const SearchTools = {
  // 1. Web Search
  web_search: {
    id: 'web_search',
    name: 'بحث الويب',
    description: 'البحث في الإنترنت للحصول على معلومات عامة',
    icon: '🌐',
    category: 'بحث',
    capabilities: ['keyword_search', 'web_scraping', 'result_ranking'],
  },
  
  // 2. Academic Paper Search
  academic_search: {
    id: 'academic_search',
    name: 'بحث أكاديمي',
    description: 'البحث في الأوراق والدراسات الأكاديمية',
    icon: '🎓',
    category: 'بحث',
    capabilities: ['paper_search', 'citations', 'abstracts'],
  },
  
  // 3. ArXiv Search
  arxiv_search: {
    id: 'arxiv_search',
    name: 'بحث ArXiv',
    description: 'البحث في أرشيف الدراسات العلمية',
    icon: '📄',
    category: 'بحث',
    capabilities: ['paper_search', 'pdf_download', 'categories'],
  },
  
  // 4. Google Scholar Search
  scholar_search: {
    id: 'scholar_search',
    name: 'Google Scholar',
    description: 'البحث في Google Scholar',
    icon: '📚',
    category: 'بحث',
    capabilities: ['academic_search', 'citations', 'related_articles'],
  },
  
  // 5. Semantic Scholar
  semantic_scholar: {
    id: 'semantic_scholar',
    name: 'Semantic Scholar',
    description: 'البحث الدلالي في الدراسات العلمية',
    icon: '🧠',
    category: 'بحث',
    capabilities: ['semantic_search', 'paper_analysis', 'influences'],
  },
  
  // 6. Wikipedia Search
  wikipedia_search: {
    id: 'wikipedia_search',
    name: 'ويكيبيديا',
    description: 'البحث في موسوعة ويكيبيديا',
    icon: '📖',
    category: 'بحث',
    capabilities: ['article_search', 'summaries', 'references'],
  },
  
  // 7. News Search
  news_search: {
    id: 'news_search',
    name: 'بحث الأخبار',
    description: 'البحث في الأخبار والمقالات الإخبارية',
    icon: '📰',
    category: 'بحث',
    capabilities: ['news_search', 'trending', 'sentiment'],
  },
  
  // 8. Reddit Search
  reddit_search: {
    id: 'reddit_search',
    name: 'Reddit',
    description: 'البحث في Reddit والمنتديات',
    icon: '🤖',
    category: 'بحث',
    capabilities: ['subreddit_search', 'post_search', 'comments'],
  },
  
  // 9. StackOverflow Search
  stackoverflow_search: {
    id: 'stackoverflow_search',
    name: 'StackOverflow',
    description: 'البحث في StackOverflow للأسئلة البرمجية',
    icon: '💬',
    category: 'بحث',
    capabilities: ['code_answers', 'solutions', 'votes'],
  },
  
  // 10. GitHub Repository Search
  github_search: {
    id: 'github_search',
    name: 'GitHub',
    description: 'البحث في مستودعات GitHub',
    icon: '🐙',
    category: 'بحث',
    capabilities: ['repo_search', 'code_search', 'issues'],
  },
  
  // 11. Dataset Search
  dataset_search: {
    id: 'dataset_search',
    name: 'بحث البيانات',
    description: 'البحث في قواعد البيانات ومجموعات البيانات',
    icon: '💾',
    category: 'بحث',
    capabilities: ['dataset_search', 'data_preview', 'downloads'],
  },
  
  // 12. Patent Search
  patent_search: {
    id: 'patent_search',
    name: 'براءات الاختراع',
    description: 'البحث في براءات الاختراع',
    icon: '💡',
    category: 'بحث',
    capabilities: ['patent_search', 'claims', 'filings'],
  },
  
  // 13. Scientific Database Search
  scientific_db_search: {
    id: 'scientific_db_search',
    name: 'قواعد علمية',
    description: 'البحث في القواعد العلمية المتخصصة',
    icon: '🔬',
    category: 'بحث',
    capabilities: ['db_search', 'cross_ref', 'metadata'],
  },
  
  // 14. Technical Documentation Search
  docs_search: {
    id: 'docs_search',
    name: 'التوثيق التقني',
    description: 'البحث في التوثيق التقني',
    icon: '📋',
    category: 'بحث',
    capabilities: ['api_docs', 'tutorials', 'guides'],
  },
  
  // 15. Knowledge Graph Query
  kg_query: {
    id: 'kg_query',
    name: 'رسم المعرفة',
    description: 'البحث في رسم المعرفة والعلاقات',
    icon: '🕸️',
    category: 'بحث',
    capabilities: ['entity_search', 'relations', 'inference'],
  },
};

// ============================================
// 🌐 BROWSER AUTOMATION TOOLS
// 10 Tools for Web Control
// ============================================

export const BrowserTools = {
  // 1. Browser Automation
  browser_automation: {
    id: 'browser_automation',
    name: 'أتمتة المتصفح',
    description: 'التحكم التلقائي في المتصفح',
    icon: '🌐',
    category: 'تصفح',
    capabilities: ['navigation', 'clicks', 'forms', 'scroll'],
  },
  
  // 2. Headless Browser
  headless_browser: {
    id: 'headless_browser',
    name: 'متصفح بدون واجهة',
    description: 'تصفح بدون واجهة رسومية',
    icon: '👻',
    category: 'تصفح',
    capabilities: ['fast_loading', 'no_gui', 'automation'],
  },
  
  // 3. Page Scraper
  page_scraper: {
    id: 'page_scraper',
    name: 'كاشط الصفحات',
    description: 'استخراج البيانات من الصفحات',
    icon: '🕷️',
    category: 'تصفح',
    capabilities: ['html_parsing', 'data_extraction', 'export'],
  },
  
  // 4. DOM Analyzer
  dom_analyzer: {
    id: 'dom_analyzer',
    name: 'محلل DOM',
    description: 'تحليل بنية DOM للصفحات',
    icon: '🔍',
    category: 'تصفح',
    capabilities: ['structure_analysis', 'selectors', 'xpath'],
  },
  
  // 5. Screenshot Capture
  screenshot: {
    id: 'screenshot',
    name: 'لقطة شاشة',
    description: 'التقاط صور للصفحات',
    icon: '📸',
    category: 'تصفح',
    capabilities: ['full_page', 'partial', 'annotations'],
  },
  
  // 6. Form Automation
  form_automation: {
    id: 'form_automation',
    name: 'أتمتة النماذج',
    description: 'ملء النماذج تلقائياً',
    icon: '📝',
    category: 'تصفح',
    capabilities: ['auto_fill', 'validation', 'submission'],
  },
  
  // 7. Cookie Manager
  cookie_manager: {
    id: 'cookie_manager',
    name: 'إدارة الكوكيز',
    description: 'إدارة ملفات تعريف الارتباط',
    icon: '🍪',
    category: 'تصفح',
    capabilities: ['read', 'write', 'delete', 'sessions'],
  },
  
  // 8. Session Manager
  session_manager: {
    id: 'session_manager',
    name: 'إدارة الجلسات',
    description: 'إدارة جلسات التصفح',
    icon: '🔐',
    category: 'تصفح',
    capabilities: ['save', 'restore', 'parallel_sessions'],
  },
  
  // 9. Web Interaction Agent
  web_agent: {
    id: 'web_agent',
    name: 'وكيل التصفح',
    description: 'وكيل ذكي للتفاعل مع الويب',
    icon: '🕵️',
    category: 'تصفح',
    capabilities: ['智能交互', 'learning', 'automation'],
  },
  
  // 10. Website Monitoring
  website_monitor: {
    id: 'website_monitor',
    name: 'مراقبة المواقع',
    description: 'مراقبة المواقع والتغييرات',
    icon: '👁️',
    category: 'تصفح',
    capabilities: ['change_detection', 'uptime', 'alerts'],
  },
};

// ============================================
// COMBINE ALL TOOLS
// ============================================

export const ResearchTools = {
  search: SearchTools,
  browser: BrowserTools,
};

export function getAllResearchTools() {
  return {
    search: Object.values(SearchTools),
    browser: Object.values(BrowserTools),
  };
}

export function getResearchToolsCount() {
  return {
    search: Object.keys(SearchTools).length,
    browser: Object.keys(BrowserTools).length,
    total: Object.keys(SearchTools).length + Object.keys(BrowserTools).length,
  };
}
