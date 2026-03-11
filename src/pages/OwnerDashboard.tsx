// ============================================
// 👑 OWNER DASHBOARD -_private
// Notifications, Reports, Version Control & Chat
// ============================================

import { useState, useEffect, useRef } from 'react';
import { 
  notificationSystem, 
  versionControl, 
  maintenanceChat, 
  type OwnerNotification, 
  type SystemVersion 
} from '../lib/ownerSystem';

export default function OwnerDashboard() {
  const [activeTab, setActiveTab] = useState<'notifications' | 'versions' | 'chat' | 'reports'>('notifications');
  const [notifications, setNotifications] = useState<OwnerNotification[]>([]);
  const [versions, setVersions] = useState<SystemVersion[]>([]);
  const [messages, setMessages] = useState<{ role: 'user' | 'system'; content: string }[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const loadData = () => {
    setNotifications(notificationSystem.getAll());
    setVersions(versionControl.getVersions());
    setMessages(maintenanceChat.getMessages().map(m => ({ role: m.role, content: m.content })));
  };

  const handleSendMessage = async () => {
    if (!input.trim()) return;
    
    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsTyping(true);
    
    try {
      const response = await maintenanceChat.processMessage(userMsg);
      setMessages(prev => [...prev, { role: 'system', content: response.content }]);
    } catch (e) {
      setMessages(prev => [...prev, { role: 'system', content: 'حدث خطأ في معالجة الطلب' }]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleRollback = (versionId: string) => {
    if (confirm('هل أنت متأكد من التراجع عن هذا الإصدار؟')) {
      const result = versionControl.rollback(versionId);
      alert(result.message);
      loadData();
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="min-h-screen bg-black text-white" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-amber-600 to-orange-600 text-white p-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-2xl">👑</div>
            <div>
              <h1 className="text-2xl font-bold">لوحة المالك الخاصة</h1>
              <p className="text-amber-100 text-sm">مراقبة وإدارة المصنع</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-left">
              <div className="text-sm text-amber-100">الإصدار الحالي</div>
              <div className="font-bold">v{versionControl.getCurrentVersion()}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-white/10 bg-white/5">
        <div className="max-w-7xl mx-auto flex">
          <TabButton active={activeTab === 'notifications'} onClick={() => setActiveTab('notifications')}>
            🔔 الإشعارات {unreadCount > 0 && <span className="ml-2 px-2 py-0.5 bg-red-500 rounded-full text-xs">{unreadCount}</span>}
          </TabButton>
          <TabButton active={activeTab === 'versions'} onClick={() => setActiveTab('versions')}>
            📋 الإصدارات
          </TabButton>
          <TabButton active={activeTab === 'chat'} onClick={() => setActiveTab('chat')}>
            💬 الدردشة
          </TabButton>
          <TabButton active={activeTab === 'reports'} onClick={() => setActiveTab('reports')}>
            📊 التقارير
          </TabButton>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto p-6">
        {/* Notifications Tab */}
        {activeTab === 'notifications' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">📬 الإشعارات ({unreadCount} غير مقروء)</h2>
              <div className="flex gap-2">
                <button onClick={() => { notificationSystem.markAllAsRead(); loadData(); }} className="px-4 py-2 bg-blue-600 rounded-lg text-sm">تحديد الكل كمقروء</button>
                <button onClick={() => { notificationSystem.clear(); loadData(); }} className="px-4 py-2 bg-red-600 rounded-lg text-sm">مسح الكل</button>
              </div>
            </div>
            
            {notifications.length === 0 ? (
              <div className="text-center py-20 text-gray-500">
                <div className="text-6xl mb-4">📭</div>
                <p>لا توجد إشعارات</p>
              </div>
            ) : (
              <div className="space-y-2">
                {notifications.map(notification => (
                  <div 
                    key={notification.id} 
                    className={`p-4 rounded-xl border cursor-pointer transition ${
                      !notification.read 
                        ? 'bg-white/10 border-amber-500/50' 
                        : 'bg-white/5 border-white/10'
                    }`}
                    onClick={() => { notificationSystem.markAsRead(notification.id); loadData(); }}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <span className={`text-xl`}>{
                          notification.type === 'critical' ? '🚨' :
                          notification.type === 'error' ? '❌' :
                          notification.type === 'warning' ? '⚠️' :
                          notification.type === 'security' ? '🔒' :
                          notification.type === 'update' ? '📢' : 'ℹ️'
                        }</span>
                        <div>
                          <div className="font-bold">{notification.title}</div>
                          <div className="text-sm text-gray-400">{notification.message}</div>
                        </div>
                      </div>
                      <div className="text-left">
                        <span className={`text-xs px-2 py-1 rounded ${
                          notification.priority === 'critical' ? 'bg-red-900' :
                          notification.priority === 'high' ? 'bg-orange-900' :
                          notification.priority === 'medium' ? 'bg-blue-900' : 'bg-gray-600'
                        }`}>
                          {notification.priority === 'critical' ? 'حرج' :
                           notification.priority === 'high' ? 'عالي' :
                           notification.priority === 'medium' ? 'متوسط' : 'منخفض'}
                        </span>
                        <div className="text-xs text-gray-500 mt-1">
                          {new Date(notification.timestamp).toLocaleTimeString('ar-SA')}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Versions Tab */}
        {activeTab === 'versions' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">📋 سجل الإصدارات (التراجع عن التحديثات)</h2>
              <div className="text-sm text-gray-400">الحد الأقصى: 20 إصدار</div>
            </div>
            
            <div className="bg-red-900/20 border border-red-500/30 p-4 rounded-xl mb-4">
              <div className="flex items-center gap-2 text-red-400">
                <span>⚠️</span>
                <span className="font-bold">تحذير!</span>
              </div>
              <p className="text-sm text-red-300 mt-1">
                يمكنك التراجع عن أي إصدار خلال 20 تحديث. كل تراجع يحفظ نسخة من الحالة الحالية.
              </p>
            </div>

            {versions.map(version => (
              <div key={version.id} className={`p-4 rounded-xl border ${
                version.status === 'active' 
                  ? 'bg-green-900/20 border-green-500/50' :
                  version.status === 'rolled_back'
                    ? 'bg-red-900/20 border-red-500/30'
                    : 'bg-white/5 border-white/10'
              }`}>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="text-2xl font-bold text-purple-400">v{version.version}</span>
                      <span className="font-bold">{version.name}</span>
                      <span className={`text-xs px-2 py-1 rounded ${
                        version.status === 'active' ? 'bg-green-900 text-green-300' :
                        version.status === 'rolled_back' ? 'bg-red-900 text-red-300' : 'bg-gray-600'
                      }`}>
                        {version.status === 'active' ? '🟢 نشط' :
                         version.status === 'rolled_back' ? '🔴 تراجع' : '📦 مؤرشف'}
                      </span>
                    </div>
                    <p className="text-sm text-gray-400 mt-1">{version.description}</p>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {version.changes.map((change, i) => (
                        <span key={i} className="text-xs bg-white/10 px-2 py-1 rounded">{change}</span>
                      ))}
                    </div>
                    <div className="text-xs text-gray-500 mt-2">
                      {version.author} | {new Date(version.timestamp).toLocaleString('ar-SA')}
                    </div>
                  </div>
                  {version.status !== 'rolled_back' && version.status !== 'active' && (
                    <button 
                      onClick={() => handleRollback(version.id)}
                      className="px-4 py-2 bg-orange-600 hover:bg-orange-700 rounded-lg text-sm"
                    >
                      🔄 تراجع
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Chat Tab */}
        {activeTab === 'chat' && (
          <div className="flex flex-col h-[600px]">
            <h2 className="text-xl font-bold mb-4">💬 الدردشة مع منظومة الصيانة</h2>
            
            <div className="flex-1 bg-white/5 rounded-xl border border-white/10 overflow-hidden flex flex-col">
              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((msg, i) => (
                  <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[70%] p-4 rounded-2xl ${
                      msg.role === 'user' 
                        ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                        : 'bg-white/10 text-gray-200'
                    }`}>
                      <div className="whitespace-pre-wrap text-sm">{msg.content}</div>
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-white/10 p-4 rounded-2xl">
                      <div className="flex gap-1">
                        <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
                        <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></span>
                        <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>
              
              {/* Input */}
              <div className="p-4 border-t border-white/10">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder="اكتب رسالتك..."
                    className="flex-1 p-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
                  />
                  <button 
                    onClick={handleSendMessage}
                    disabled={!input.trim() || isTyping}
                    className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl font-bold disabled:opacity-50"
                  >
                    إرسال
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Reports Tab */}
        {activeTab === 'reports' && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold mb-4">📊 تقارير المصنع</h2>
            
            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <div className="p-6 rounded-xl bg-gradient-to-br from-blue-900/50 to-cyan-900/50 border border-blue-500/30">
                <div className="text-3xl font-bold text-blue-400">{notifications.length}</div>
                <div className="text-gray-400">إجمالي الإشعارات</div>
              </div>
              <div className="p-6 rounded-xl bg-gradient-to-br from-green-900/50 to-emerald-900/50 border border-green-500/30">
                <div className="text-3xl font-bold text-green-400">{versions.length}</div>
                <div className="text-gray-400">الإصدارات</div>
              </div>
              <div className="p-6 rounded-xl bg-gradient-to-br from-purple-900/50 to-pink-900/50 border border-purple-500/30">
                <div className="text-3xl font-bold text-purple-400">{unreadCount}</div>
                <div className="text-gray-400">غير مقروء</div>
              </div>
            </div>

            <div className="p-6 rounded-xl bg-white/5 border border-white/10">
              <h3 className="font-bold mb-4">📈 ملخص الحالة</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between p-2 bg-white/5 rounded">
                  <span className="text-gray-400">حالة النظام</span>
                  <span className="text-green-400">✅ ممتاز</span>
                </div>
                <div className="flex justify-between p-2 bg-white/5 rounded">
                  <span className="text-gray-400">آخر إصدار</span>
                  <span className="text-purple-400">v{versionControl.getCurrentVersion()}</span>
                </div>
                <div className="flex justify-between p-2 bg-white/5 rounded">
                  <span className="text-gray-400">الإشعارات الحرجة</span>
                  <span className="text-red-400">{notifications.filter(n => n.priority === 'critical').length}</span>
                </div>
                <div className="flex justify-between p-2 bg-white/5 rounded">
                  <span className="text-gray-400">فرصة التراجع</span>
                  <span className="text-orange-400">{Math.max(0, 20 - versions.length)} إصدار</span>
                </div>
              </div>
            </div>

            <button 
              onClick={() => window.print()}
              className="w-full py-4 bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl font-bold"
            >
              🖨️ طباعة التقرير
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function TabButton({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={`px-6 py-4 font-bold transition border-b-2 ${
        active 
          ? 'text-amber-400 border-amber-400 bg-white/5' 
          : 'text-gray-400 border-transparent hover:text-white hover:bg-white/5'
      }`}
    >
      {children}
    </button>
  );
}
