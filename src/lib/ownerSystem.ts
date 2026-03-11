// ============================================
// 👑 OWNER-ONLY NOTIFICATION & REPORTS SYSTEM
// Private Dashboard for Factory Owner
// ============================================

import { swarmSystem } from './swarmSystem';
import { maintenanceSystem } from './maintenanceSystem';

// ============================================
// VERSION CONTROL SYSTEM
// ============================================

export interface SystemVersion {
  id: string;
  version: string;
  name: string;
  description: string;
  changes: string[];
  timestamp: string;
  author: string;
  status: 'active' | 'rolled_back' | 'archived';
  backup: Record<string, any>;
}

class VersionControlSystem {
  private versions: SystemVersion[] = [];
  private maxVersions: number = 20; // Keep last 20 versions
  private currentVersion: string = '1.0.0';

  constructor() {
    this.initializeVersions();
  }

  private initializeVersions() {
    // Initial version
    this.versions.push({
      id: crypto.randomUUID(),
      version: '1.0.0',
      name: 'الإصدار الأولي',
      description: 'الإصدار الأولي من المصنع',
      changes: ['الإطلاق الأولي'],
      timestamp: new Date().toISOString(),
      author: 'النظام',
      status: 'active',
      backup: {}
    });
  }

  // Create new version before making changes
  createVersion(name: string, description: string, changes: string[]): SystemVersion {
    const versionParts = this.currentVersion.split('.').map(Number);
    versionParts[2]++; // Increment patch
    if (versionParts[2] >= 10) {
      versionParts[2] = 0;
      versionParts[1]++;
    }
    if (versionParts[1] >= 10) {
      versionParts[1] = 0;
      versionParts[0]++;
    }

    const newVersion = versionParts.join('.');
    
    const version: SystemVersion = {
      id: crypto.randomUUID(),
      version: newVersion,
      name,
      description,
      changes,
      timestamp: new Date().toISOString(),
      author: 'المالك',
      status: 'active',
      backup: this.captureBackup()
    };

    // Deactivate previous versions
    this.versions.forEach(v => v.status = 'archived');
    
    this.versions.push(version);
    this.currentVersion = newVersion;

    // Keep only last 20 versions
    if (this.versions.length > this.maxVersions) {
      this.versions = this.versions.slice(-this.maxVersions);
    }

    return version;
  }

  // Capture current system state
  private captureBackup(): Record<string, any> {
    return {
      agents: swarmSystem.getAgents(),
      metrics: swarmSystem.getMetrics(),
      timestamp: new Date().toISOString()
    };
  }

  // Rollback to a specific version
  rollback(versionId: string): { success: boolean; message: string } {
    const targetVersion = this.versions.find(v => v.id === versionId);
    
    if (!targetVersion) {
      return { success: false, message: 'الإصدار غير موجود' };
    }

    if (targetVersion.status === 'rolled_back') {
      return { success: false, message: 'هذا الإصدار تم التراجع عنه مسبقاً' };
    }

    // Mark current version as rolled back
    const current = this.versions.find(v => v.version === this.currentVersion && v.status === 'active');
    if (current) {
      current.status = 'rolled_back';
    }

    // Restore target version
    targetVersion.status = 'active';
    this.currentVersion = targetVersion.version;

    return { 
      success: true, 
      message: `تم التراجع بنجاح إلى الإصدار ${targetVersion.version}` 
    };
  }

  // Get all versions
  getVersions(): SystemVersion[] {
    return [...this.versions].reverse();
  }

  // Get current version
  getCurrentVersion(): string {
    return this.currentVersion;
  }

  // Get version by ID
  getVersion(id: string): SystemVersion | undefined {
    return this.versions.find(v => v.id === id);
  }
}

// ============================================
// OWNER NOTIFICATION SYSTEM
// ============================================

export type NotificationType = 
  | 'system'      // نظام
  | 'security'   // أمان
  | 'error'      // خطأ
  | 'update'     // تحديث
  | 'warning'    // تحذير
  | 'info'       // معلومات
  | 'critical';  // حرج

export interface OwnerNotification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  read: boolean;
  timestamp: string;
  actions?: { label: string; action: string }[];
  metadata?: Record<string, any>;
}

class OwnerNotificationSystem {
  private notifications: OwnerNotification[] = [];
  private maxNotifications: number = 100;

  constructor() {
    this.startMonitoring();
  }

  // Add notification
  add(notification: Omit<OwnerNotification, 'id' | 'timestamp' | 'read'>): OwnerNotification {
    const newNotification: OwnerNotification = {
      ...notification,
      id: crypto.randomUUID(),
      timestamp: new Date().toISOString(),
      read: false
    };

    this.notifications.unshift(newNotification);
    
    // Keep only last 100
    if (this.notifications.length > this.maxNotifications) {
      this.notifications = this.notifications.slice(0, this.maxNotifications);
    }

    // Console notification for immediate alert
    this.alertNotification(newNotification);

    return newNotification;
  }

  // Alert owner based on priority
  private alertNotification(notification: OwnerNotification) {
    if (notification.priority === 'critical' || notification.priority === 'high') {
      // Could integrate with email, SMS, push notifications here
      console.log(`🚨 تنبيه للمالك: ${notification.title}`);
    }
  }

  // Get all notifications
  getAll(): OwnerNotification[] {
    return this.notifications;
  }

  // Get unread notifications
  getUnread(): OwnerNotification[] {
    return this.notifications.filter(n => !n.read);
  }

  // Mark as read
  markAsRead(id: string): void {
    const notification = this.notifications.find(n => n.id === id);
    if (notification) {
      notification.read = true;
    }
  }

  // Mark all as read
  markAllAsRead(): void {
    this.notifications.forEach(n => n.read = true);
  }

  // Delete notification
  delete(id: string): void {
    this.notifications = this.notifications.filter(n => n.id !== id);
  }

  // Clear all
  clear(): void {
    this.notifications = [];
  }

  // Get unread count
  getUnreadCount(): number {
    return this.notifications.filter(n => !n.read).length;
  }

  // Start monitoring system
  private startMonitoring() {
    // Check every minute
    setInterval(() => {
      this.performHealthCheck();
    }, 60 * 1000);

    // Check every 5 minutes for more detailed analysis
    setInterval(() => {
      this.performDetailedAnalysis();
    }, 5 * 60 * 1000);
  }

  private performHealthCheck() {
    const metrics = swarmSystem.getMetrics();
    
    // Check for issues
    if (metrics.failedTasks > metrics.completedTasks * 0.2) {
      this.add({
        type: 'warning',
        title: 'نسبة فشل_tasks عالية',
        message: `نسبة الفشل: ${(metrics.failedTasks / metrics.completedTasks * 100).toFixed(1)}%`,
        priority: 'high'
      });
    }

    if (metrics.totalAgents < 5) {
      this.add({
        type: 'warning',
        title: 'عدد الوكلاء منخفض',
        message: `عدد الوكلاء النشطين: ${metrics.totalAgents}`,
        priority: 'medium'
      });
    }
  }

  private performDetailedAnalysis() {
    const agents = swarmSystem.getAgents();
    
    // Check for idle agents that should be working
    const idleAgents = agents.filter(a => a.status === 'idle');
    if (idleAgents.length > agents.length * 0.5) {
      this.add({
        type: 'info',
        title: '-many idle agents',
        message: `${idleAgents.length} وكلاء خاملين`,
        priority: 'low'
      });
    }
  }
}

// ============================================
// CHAT WITH MAINTENANCE SYSTEM
// ============================================

export interface ChatMessage {
  id: string;
  role: 'user' | 'system';
  content: string;
  timestamp: string;
}

class MaintenanceChatSystem {
  private messages: ChatMessage[] = [];

  constructor() {
    // Add welcome message
    this.addMessage({
      role: 'system',
      content: `مرحباً بك يا مالك المصنع! 🏭

أنا منظومة الصيانة الذكية. يمكنني مساعدتك في:

📊 **الإحصائيات:**
- حالة النظام
- أداء الوكلاء
- الأخطاء والمشاكل

🔧 **الصيانة:**
- تشغيل فحص النظام
- إصلاح الأخطاء
- تحسين الأداء

📋 **الإدارة:**
- عرض الإشعارات
- التراجع عن التحديثات
- إدارة الأسراب

🎯 **الأوامر:**
- "ما حالة النظام؟"
- "أظهر الإشعارات"
- "فحص شامل"
- "أظهر الإصدارات"
- "تراجع للإصدار السابق"

كيف يمكنني مساعدتك؟`
    });
  }

  addMessage(message: Omit<ChatMessage, 'id' | 'timestamp'>): ChatMessage {
    const newMessage: ChatMessage = {
      ...message,
      id: crypto.randomUUID(),
      timestamp: new Date().toISOString()
    };
    this.messages.push(newMessage);
    return newMessage;
  }

  getMessages(): ChatMessage[] {
    return this.messages;
  }

  // Process user message and return response
  async processMessage(userMessage: string): Promise<ChatMessage> {
    const lowerMessage = userMessage.toLowerCase();
    let response = '';

    // Analyze message and generate response
    if (lowerMessage.includes('حالة') || lowerMessage.includes('status') || lowerMessage.includes('estate')) {
      const metrics = swarmSystem.getMetrics();
      response = `📊 **حالة النظام:**

- الوكلاء النشطون: ${metrics.totalAgents}
- المهام النشطة: ${metrics.activeTasks}
- المكتملة: ${metrics.completedTasks}
- الفاشلة: ${metrics.failedTasks}
- صحة النظام: ${metrics.systemHealth.toFixed(1)}%`;
    } 
    else if (lowerMessage.includes('إشعارات') || lowerMessage.includes('notifications')) {
      const notifications = notificationSystem.getUnread();
      response = `📬 **الإشعارات غير المقروءة (${notifications.length}):**\n\n` + 
        notifications.slice(0, 5).map(n => `• [${n.type}] ${n.title}: ${n.message}`).join('\n');
    }
    else if (lowerMessage.includes('إصدارات') || lowerMessage.includes('versions')) {
      const versions = versionControl.getVersions();
      response = `📋 **الإصدارات (${versions.length}):**\n\n` +
        versions.map(v => `• v${v.version} - ${v.name} (${v.status})`).join('\n');
    }
    else if (lowerMessage.includes('تراجع') || lowerMessage.includes('rollback')) {
      const versions = versionControl.getVersions();
      const prevVersion = versions.find(v => v.status === 'rolled_back');
      if (prevVersion) {
        const result = versionControl.rollback(prevVersion.id);
        response = result.message;
      } else {
        response = 'لا يوجد إصدار سابق للتراجع إليه';
      }
    }
    else if (lowerMessage.includes('فحص') || lowerMessage.includes('check')) {
      response = '🔍 جاري تشغيل فحص شامل للنظام...';
      maintenanceSystem.runMaintenanceCycle().then(result => {
        notificationSystem.add({
          type: 'system',
          title: 'فحص النظام مكتمل',
          message: `تم فحص النظام. الأخطاء: ${result.errors.length}`,
          priority: 'low'
        });
      });
    }
    else if (lowerMessage.includes('وكلاء') || lowerMessage.includes('agents')) {
      const agents = swarmSystem.getAgents();
      const roleStats = agents.reduce((acc, a) => {
        acc[a.role] = (acc[a.role] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);
      
      response = `👥 **الوكلاء (${agents.length}):**\n\n` +
        Object.entries(roleStats).map(([role, count]) => `• ${role}: ${count}`).join('\n');
    }
    else if (lowerMessage.includes('مساعدة') || lowerMessage.includes('help') || lowerMessage.includes('help')) {
      response = `🎯 **الأوامر المتاحة:**

- "ما حالة النظام؟" - عرض الإحصائيات
- "أظهر الإشعارات" - عرض الإشعارات
- "أظهر الإصدارات" - عرض تاريخ التحديثات
- "تراجع" - التراجع عن آخر تحديث
- "فحص" - فحص شامل
- "وكلاء" - عرض حالة الوكلاء
- "مساعدة" - عرض هذه القائمة`;
    }
    else {
      response = `🤔 لم أفهم طلبك: "${userMessage}"

اكتب "مساعدة" لرؤية الأوامر المتاحة.`;
    }

    return this.addMessage({ role: 'system', content: response });
  }

  clearMessages(): void {
    // Keep only the welcome message
    this.messages = this.messages.slice(0, 1);
  }
}

// Export instances
export const versionControl = new VersionControlSystem();
export const notificationSystem = new OwnerNotificationSystem();
export const maintenanceChat = new MaintenanceChatSystem();
