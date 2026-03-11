// ============================================
// 💻 CODE EXECUTION TOOLS
// 10 Tools for Code Execution
// ============================================

export const CodeTools = {
  // 1. Python Executor
  python_executor: {
    id: 'python_executor',
    name: 'مترجم Python',
    description: 'تنفيذ أكواد Python',
    icon: '🐍',
    category: 'تنفيذ',
    capabilities: ['python_execution', 'libraries', 'data_science'],
  },
  
  // 2. JavaScript Executor
  javascript_executor: {
    id: 'javascript_executor',
    name: 'مترجم JavaScript',
    description: 'تنفيذ أكواد JavaScript',
    icon: '📜',
    category: 'تنفيذ',
    capabilities: ['js_execution', 'node_apis', 'web_apis'],
  },
  
  // 3. Code Interpreter
  code_interpreter: {
    id: 'code_interpreter',
    name: 'مترجم الكود',
    description: 'تفسير وتنفيذ الكود',
    icon: '⚡',
    category: 'تنفيذ',
    capabilities: ['code_parsing', 'execution', 'results'],
  },
  
  // 4. Jupyter Runtime
  jupyter_runtime: {
    id: 'jupyter_runtime',
    name: 'Jupyter',
    description: 'تنفيذ Jupyter Notebooks',
    icon: '📓',
    category: 'تنفيذ',
    capabilities: ['notebooks', 'cells', 'interactive'],
  },
  
  // 5. Shell Command Runner
  shell_runner: {
    id: 'shell_runner',
    name: 'سطر الأوامر',
    description: 'تنفيذ أوامر Shell',
    icon: '💻',
    category: 'تنفيذ',
    capabilities: ['bash_commands', 'system_commands', 'scripts'],
  },
  
  // 6. Docker Execution
  docker_execution: {
    id: 'docker_execution',
    name: 'Docker',
    description: 'تنفيذ الحاويات',
    icon: '🐳',
    category: 'تنفيذ',
    capabilities: ['containers', 'images', 'orchestration'],
  },
  
  // 7. Code Sandbox
  code_sandbox: {
    id: 'code_sandbox',
    name: 'صندوق الرمل',
    description: 'بيئة تنفيذ معزولة',
    icon: '🏖️',
    category: 'تنفيذ',
    capabilities: ['isolation', 'security', 'sandboxing'],
  },
  
  // 8. Code Debugger
  code_debugger: {
    id: 'code_debugger',
    name: 'المصحح',
    description: 'تصحيح الأخطاء البرمجية',
    icon: '🐛',
    category: 'تنفيذ',
    capabilities: ['breakpoints', 'step_debug', 'variables'],
  },
  
  // 9. Code Refactoring Tool
  code_refactorer: {
    id: 'code_refactorer',
    name: 'إعادة الهيكلة',
    description: 'تحسين بنية الكود',
    icon: '🔨',
    category: 'تنفيذ',
    capabilities: ['refactoring', 'optimization', 'cleaning'],
  },
  
  // 10. Code Performance Analyzer
  performance_analyzer: {
    id: 'performance_analyzer',
    name: 'محلل الأداء',
    description: 'تحليل أداء الكود',
    icon: '📊',
    category: 'تنفيذ',
    capabilities: ['profiling', 'optimization', 'metrics'],
  },
};

// ============================================
// DATA ANALYSIS TOOLS
// 10 Tools for Data Analysis
// ============================================

export const DataTools = {
  // 1. Data Cleaning
  data_cleaning: {
    id: 'data_cleaning',
    name: 'تنظيف البيانات',
    description: 'تنظيف البيانات من الأخطاء',
    icon: '🧹',
    category: 'تحليل',
    capabilities: ['missing_values', 'duplicates', 'outliers'],
  },
  
  // 2. Data Transformation
  data_transformation: {
    id: 'data_transformation',
    name: 'تحويل البيانات',
    description: 'تحويل البيانات بين الصيغ',
    icon: '🔄',
    category: 'تحليل',
    capabilities: ['format_conversion', 'normalization', 'aggregation'],
  },
  
  // 3. Data Visualization
  data_visualization: {
    id: 'data_visualization',
    name: 'تصور البيانات',
    description: 'إنشاء رسوم بيانية',
    icon: '📈',
    category: 'تحليل',
    capabilities: ['charts', 'graphs', 'dashboards'],
  },
  
  // 4. Statistical Analysis
  statistical_analysis: {
    id: 'statistical_analysis',
    name: 'تحليل إحصائي',
    description: 'تحليل إحصائي متقدم',
    icon: '📐',
    category: 'تحليل',
    capabilities: ['hypothesis', 'regression', 'correlations'],
  },
  
  // 5. Machine Learning Training
  ml_training: {
    id: 'ml_training',
    name: 'تدريب ML',
    description: 'تدريب نماذج تعلم آلي',
    icon: '🤖',
    category: 'تحليل',
    capabilities: ['model_training', 'hyperparameters', 'validation'],
  },
  
  // 6. Dataset Loader
  dataset_loader: {
    id: 'dataset_loader',
    name: 'تحميل البيانات',
    description: 'تحميل مجموعات البيانات',
    icon: '📦',
    category: 'تحليل',
    capabilities: ['csv_loader', 'api_loader', 'db_loader'],
  },
  
  // 7. CSV Analyzer
  csv_analyzer: {
    id: 'csv_analyzer',
    name: 'محلل CSV',
    description: 'تحليل ملفات CSV',
    icon: '📋',
    category: 'تحليل',
    capabilities: ['parsing', 'filtering', 'aggregation'],
  },
  
  // 8. JSON Processor
  json_processor: {
    id: 'json_processor',
    name: 'معالج JSON',
    description: 'معالجة بيانات JSON',
    icon: '{}',
    category: 'تحليل',
    capabilities: ['parsing', 'transformation', 'validation'],
  },
  
  // 9. SQL Query Engine
  sql_engine: {
    id: 'sql_engine',
    name: 'محرك SQL',
    description: 'تنفيذ استعلامات SQL',
    icon: '🗄️',
    category: 'تحليل',
    capabilities: ['queries', 'joins', 'aggregations'],
  },
  
  // 10. Data Pipeline Builder
  data_pipeline: {
    id: 'data_pipeline',
    name: 'بناء خطوط البيانات',
    description: 'إنشاء خطوط بيانات',
    icon: '🔗',
    category: 'تحليل',
    capabilities: ['etl', 'orchestration', 'scheduling'],
  },
};

// ============================================
// EXPORT
// ============================================

export const AllCodeDataTools = {
  code: CodeTools,
  data: DataTools,
};

export function getCodeToolsCount() {
  return Object.keys(CodeTools).length;
}

export function getDataToolsCount() {
  return Object.keys(DataTools).length;
}

export function getAllCodeDataTools() {
  return {
    code: Object.values(CodeTools),
    data: Object.values(DataTools),
  };
}
