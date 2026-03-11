// ============================================
// 🤖 SWARM CONTROL CENTER
// Large-Scale Autonomous Agent Swarm Dashboard
// ============================================

import { useState, useEffect } from 'react';
import { swarmSystem, type SwarmAgent, type SwarmTask, type SwarmMetrics } from '../lib/swarmSystem';

export default function SwarmControlPage() {
  const [agents, setAgents] = useState<SwarmAgent[]>([]);
  const [tasks, setTasks] = useState<SwarmTask[]>([]);
  const [metrics, setMetrics] = useState<SwarmMetrics>({
    totalAgents: 0, activeTasks: 0, completedTasks: 0, failedTasks: 0, averageUptime: 0, systemHealth: 0
  });
  const [selectedRole, setSelectedRole] = useState<string>('all');

  useEffect(() => {
    loadData();
    const interval = setInterval(loadData, 2000);
    return () => clearInterval(interval);
  }, []);

  const loadData = () => {
    setAgents(swarmSystem.getAgents());
    setTasks(swarmSystem.getTasks());
    setMetrics(swarmSystem.getMetrics());
  };

  const handleSpawnAgents = (role: string, count: number) => {
    try {
      const spawned = swarmSystem.spawnSwarm(count, role as any, `${role}-agent`);
      alert(`تم إنشاء ${spawned.length} وكيل جديد!`);
      loadData();
    } catch (e: any) {
      alert(e.message);
    }
  };

  const handleCreateTask = (title: string, priority: 'critical' | 'high' | 'medium' | 'low') => {
    swarmSystem.createTask(title, 'مهمة يدوية', priority);
    loadData();
  };

  const filteredAgents = selectedRole === 'all' 
    ? agents 
    : agents.filter(a => a.role === selectedRole);

  const roleStats = agents.reduce((acc, agent) => {
    acc[agent.role] = (acc[agent.role] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="min-h-screen" style={{ background: '#0F172A' }} dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold mb-2">🕸️ مركز تحكم الأسراب</h1>
          <p className="text-purple-100">إدارة أسطول الوكلاء الذاتيين</p>
          
          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mt-6">
            <div className="bg-white/20 backdrop-blur rounded-xl p-3">
              <div className="text-2xl font-bold">{metrics.totalAgents}</div>
              <div className="text-xs text-purple-100">إجمالي الوكلاء</div>
            </div>
            <div className="bg-white/20 backdrop-blur rounded-xl p-3">
              <div className="text-2xl font-bold text-blue-300">{metrics.activeTasks}</div>
              <div className="text-xs text-purple-100">نشط</div>
            </div>
            <div className="bg-white/20 backdrop-blur rounded-xl p-3">
              <div className="text-2xl font-bold text-green-300">{metrics.completedTasks}</div>
              <div className="text-xs text-purple-100">مكتمل</div>
            </div>
            <div className="bg-white/20 backdrop-blur rounded-xl p-3">
              <div className="text-2xl font-bold text-red-300">{metrics.failedTasks}</div>
              <div className="text-xs text-purple-100">فشل</div>
            </div>
            <div className="bg-white/20 backdrop-blur rounded-xl p-3">
              <div className="text-2xl font-bold text-yellow-300">{metrics.systemHealth.toFixed(1)}%</div>
              <div className="text-xs text-purple-100">صحة النظام</div>
            </div>
            <div className="bg-white/20 backdrop-blur rounded-xl p-3">
              <div className="text-2xl font-bold">{tasks.filter(t => t.status === 'pending').length}</div>
              <div className="text-xs text-purple-100">في الانتظار</div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Spawn Agents */}
          <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
            <h2 className="text-xl font-bold text-white mb-4">🚀 إنشاء أسراب جديدة</h2>
            <div className="space-y-3">
              {['monitor', 'fixer', 'researcher', 'security', 'optimizer'].map(role => (
                <div key={role} className="flex items-center justify-between">
                  <span className="text-gray-300">
                    {role === 'monitor' ? '🔍 مراقب' :
                     role === 'fixer' ? '🔧 معالج' :
                     role === 'researcher' ? '📚 باحث' :
                     role === 'security' ? '🔒 أمان' : '⚡ محسن'}
                    {' '}({roleStats[role] || 0})
                  </span>
                  <div className="flex gap-2">
                    <button onClick={() => handleSpawnAgents(role, 1)} className="px-3 py-1 bg-green-600 rounded text-sm">+1</button>
                    <button onClick={() => handleSpawnAgents(role, 5)} className="px-3 py-1 bg-blue-600 rounded text-sm">+5</button>
                    <button onClick={() => handleSpawnAgents(role, 10)} className="px-3 py-1 bg-purple-600 rounded text-sm">+10</button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Create Tasks */}
          <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
            <h2 className="text-xl font-bold text-white mb-4">📋 إنشاء مهمة</h2>
            <div className="space-y-3">
              <button onClick={() => handleCreateTask('فحص شامل', 'critical')} className="w-full p-3 bg-red-600/20 hover:bg-red-600/30 border border-red-600/50 rounded-lg text-left">
                🚨 مهمة حرجة
              </button>
              <button onClick={() => handleCreateTask('تحسين الأداء', 'high')} className="w-full p-3 bg-orange-600/20 hover:bg-orange-600/30 border border-orange-600/50 rounded-lg text-left">
                ⚡ تحسين عالي الأولوية
              </button>
              <button onClick={() => handleCreateTask('صيانة دورية', 'medium')} className="w-full p-3 bg-blue-600/20 hover:bg-blue-600/30 border border-blue-600/50 rounded-lg text-left">
                🔧 صيانة دورية
              </button>
              <button onClick={() => handleCreateTask('تنظيف الملفات', 'low')} className="w-full p-3 bg-gray-600/20 hover:bg-gray-600/30 border border-gray-600/50 rounded-lg text-left">
                🧹 مهمة منخفضة الأولوية
              </button>
            </div>
          </div>
        </div>

        {/* Agent Grid */}
        <div className="bg-gray-800 rounded-xl border border-gray-700 p-6 mb-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-white">👥 الوكلاء ({filteredAgents.length})</h2>
            <select 
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
              className="p-2 bg-gray-700 border border-gray-600 rounded-lg text-white"
            >
              <option value="all">كل الأدوار</option>
              <option value="monitor">🔍 المراقبون</option>
              <option value="fixer">🔧 المعالجون</option>
              <option value="researcher">📚 الباحثون</option>
              <option value="security">🔒 الأمن</option>
              <option value="optimizer">⚡ المحسنون</option>
              <option value="analyzer">📊 المحللون</option>
              <option value="reporter">📝 الكتاب</option>
            </select>
          </div>

          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredAgents.map(agent => (
              <div key={agent.id} className="bg-gray-700/50 rounded-lg p-4">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <div className="font-bold text-white">{agent.name}</div>
                    <div className="text-xs text-gray-400">{agent.role}</div>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded ${
                    agent.status === 'ready' ? 'bg-green-900 text-green-300' :
                    agent.status === 'working' ? 'bg-blue-900 text-blue-300' :
                    agent.status === 'training' ? 'bg-yellow-900 text-yellow-300' :
                    agent.status === 'idle' ? 'bg-gray-600' : 'bg-red-900 text-red-300'
                  }`}>
                    {agent.status === 'ready' ? '🟢 جاهز' :
                     agent.status === 'working' ? '🔵 يعمل' :
                     agent.status === 'training' ? '🟡 يتدرب' :
                     agent.status === 'idle' ? '⚪ خامل' : '🔴 خطأ'}
                  </span>
                </div>
                <div className="text-sm text-gray-400 space-y-1">
                  <div className="flex justify-between">
                    <span>المستوى:</span>
                    <span className="text-yellow-400">⭐ {agent.level}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>المهام:</span>
                    <span className="text-green-400">{agent.tasksCompleted} ✅</span>
                  </div>
                  <div className="flex justify-between">
                    <span>الفشل:</span>
                    <span className="text-red-400">{agent.tasksFailed} ❌</span>
                  </div>
                  <div className="mt-2">
                    <div className="text-xs text-gray-500 mb-1">المهارات:</div>
                    <div className="flex flex-wrap gap-1">
                      {agent.skills.slice(0, 3).map(skill => (
                        <span key={skill} className="text-xs bg-gray-600 px-2 py-0.5 rounded">{skill}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Tasks */}
        <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
          <h2 className="text-xl font-bold text-white mb-4">📋 آخر المهام</h2>
          <div className="space-y-2">
            {tasks.slice(-10).reverse().map(task => (
              <div key={task.id} className="flex items-center justify-between p-3 bg-gray-700/50 rounded-lg">
                <div>
                  <div className="text-white font-medium">{task.title}</div>
                  <div className="text-xs text-gray-400">{new Date(task.createdAt).toLocaleTimeString('ar-SA')}</div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`text-xs px-2 py-1 rounded ${
                    task.priority === 'critical' ? 'bg-red-900 text-red-300' :
                    task.priority === 'high' ? 'bg-orange-900 text-orange-300' :
                    task.priority === 'medium' ? 'bg-blue-900 text-blue-300' :
                    'bg-gray-600'
                  }`}>
                    {task.priority === 'critical' ? '🚨 حرج' :
                     task.priority === 'high' ? '⚡ عالي' :
                     task.priority === 'medium' ? '📋 متوسط' : '⬇️ منخفض'}
                  </span>
                  <span className={`text-xs px-2 py-1 rounded ${
                    task.status === 'completed' ? 'bg-green-900 text-green-300' :
                    task.status === 'failed' ? 'bg-red-900 text-red-300' :
                    task.status === 'in_progress' ? 'bg-blue-900 text-blue-300' :
                    'bg-gray-600'
                  }`}>
                    {task.status === 'completed' ? '✅ مكتمل' :
                     task.status === 'failed' ? '❌ فشل' :
                     task.status === 'in_progress' ? '🔄 جارٍ' :
                     task.status === 'assigned' ? '👤 مُعيّن' : '⏳ بانتظار'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
