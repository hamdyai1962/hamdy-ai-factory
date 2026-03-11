// ============================================
// ☁️ CLOUD & INFRASTRUCTURE TOOLS
// 8 Tools for Cloud & DevOps
// ============================================

export const CloudTools = {
  // 1. Cloud Deployment
  cloud_deployment: {
    id: 'cloud_deployment',
    name: 'النشر السحابي',
    description: 'نشر التطبيقات على السحابة',
    icon: '☁️',
    category: 'سحابة',
    capabilities: ['aws', 'gcp', 'azure', 'deployment'],
  },
  
  // 2. Container Builder
  container_builder: {
    id: 'container_builder',
    name: 'بناء الحاويات',
    description: 'بناء حاويات Docker',
    icon: '📦',
    category: 'سحابة',
    capabilities: ['docker', 'images', 'registries'],
  },
  
  // 3. Kubernetes Controller
  kubernetes_controller: {
    id: 'kubernetes_controller',
    name: 'تحكم Kubernetes',
    description: 'إدارة Kubernetes',
    icon: '☸️',
    category: 'سحابة',
    capabilities: ['pods', 'services', 'deployments'],
  },
  
  // 4. Serverless Runner
  serverless_runner: {
    id: 'serverless_runner',
    name: 'تشغيل Serverless',
    description: 'تشغيل دوال بدون خادم',
    icon: '⚡',
    category: 'سحابة',
    capabilities: ['lambda', 'functions', 'triggers'],
  },
  
  // 5. API Gateway
  api_gateway: {
    id: 'api_gateway',
    name: 'بوابة API',
    description: 'إدارة واجهة برمجة التطبيقات',
    icon: '🚪',
    category: 'سحابة',
    capabilities: ['routes', 'authentication', 'rate_limiting'],
  },
  
  // 6. Load Balancer
  load_balancer: {
    id: 'load_balancer',
    name: 'موازن الحمل',
    description: 'موازنة الحمل بين الخوادم',
    icon: '⚖️',
    category: 'سحابة',
    capabilities: ['distribution', 'health_checks', 'failover'],
  },
  
  // 7. Infrastructure Monitor
  infrastructure_monitor: {
    id: 'infrastructure_monitor',
    name: 'مراقبة البنية',
    description: 'مراقبة البنية التحتية',
    icon: '📊',
    category: 'سحابة',
    capabilities: ['metrics', 'alerts', 'dashboards'],
  },
  
  // 8. Auto Scaling System
  auto_scaling: {
    id: 'auto_scaling',
    name: 'التوسع التلقائي',
    description: 'التوسع التلقائي للموارد',
    icon: '📈',
    category: 'سحابة',
    capabilities: ['scaling_policies', 'auto_scaling', 'optimization'],
  },
};

// ============================================
// 🔐 SECURITY TOOLS
// 6 Tools for Security
// ============================================

export const SecurityTools = {
  // 1. Security Scanner
  security_scanner: {
    id: 'security_scanner',
    name: 'ماسح الأمان',
    description: 'فحص الثغرات الأمنية',
    icon: '🔍',
    category: 'أمان',
    capabilities: ['vulnerability_scan', 'penetration', 'audit'],
  },
  
  // 2. Permission Manager
  permission_manager: {
    id: 'permission_manager',
    name: 'مدير الصلاحيات',
    description: 'إدارة صلاحيات المستخدمين',
    icon: '🔑',
    category: 'أمان',
    capabilities: ['rbac', 'access_control', 'roles'],
  },
  
  // 3. API Security Checker
  api_security_checker: {
    id: 'api_security_checker',
    name: 'فحص أمان API',
    description: 'فحص أمان واجهات البرمجة',
    icon: '🛡️',
    category: 'أمان',
    capabilities: ['authentication', 'authorization', 'validation'],
  },
  
  // 4. Sandbox Execution
  sandbox_execution: {
    id: 'sandbox_execution',
    name: 'تنفيذ sandbox',
    description: 'تنفيذ الكود في بيئة آمنة',
    icon: '🏖️',
    category: 'أمان',
    capabilities: ['isolation', 'security', 'sandboxing'],
  },
  
  // 5. Data Privacy Guard
  data_privacy_guard: {
    id: 'data_privacy_guard',
    name: 'حماية الخصوصية',
    description: 'حماية بيانات المستخدمين',
    icon: '🔒',
    category: 'أمان',
    capabilities: ['encryption', 'anonymization', 'gdpr'],
  },
  
  // 6. Threat Detection
  threat_detection: {
    id: 'threat_detection',
    name: 'اكتشاف التهديدات',
    description: 'اكتشاف التهديدات الأمنية',
    icon: '🚨',
    category: 'أمان',
    capabilities: ['monitoring', 'anomaly_detection', 'alerts'],
  },
};

// ============================================
// EXPORT
// ============================================

export const CloudSecurityTools = {
  cloud: CloudTools,
  security: SecurityTools,
};

export function getCloudToolsCount() {
  return Object.keys(CloudTools).length;
}

export function getSecurityToolsCount() {
  return Object.keys(SecurityTools).length;
}
