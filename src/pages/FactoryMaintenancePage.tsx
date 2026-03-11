// ============================================
// 🤖 FACTORY MAINTENANCE DASHBOARD
// Self-Healing AI Factory Control Panel
// ============================================

import { useState, useEffect } from 'react';
import { maintenanceSystem, type StrategicPlan, type SwarmAgent } from '../lib/maintenanceSystem';

export default function FactoryMaintenancePage() {
  const [agents, setAgents] = useState<SwarmAgent[]>([]);
  const [plans, setPlans] = useState<StrategicPlan[]>([]);
  const [lastReport, setLastReport] = useState<string>('');
  const [isRunning, setIsRunning] = useState(false);
  const [swarmStatus, setSwarmStatus] = useState({ total: 0, active: 0, idle: 0, busy: 0 });

  useEffect(() => {
    setAgents(maintenanceSystem.getAgents());
    setPlans(maintenanceSystem.getPlans());
    setSwarmStatus(maintenanceSystem.getSwarmStatus());
    handleRunMaintenance();
  }, []);

  const handleRunMaintenance = async () => {
    setIsRunning(true);
    try {
      const result = await maintenanceSystem.runMaintenanceCycle();
      setLastReport(result.report);
      setAgents(maintenanceSystem.getAgents());
      setPlans(maintenanceSystem.getPlans());
      setSwarmStatus(maintenanceSystem.getSwarmStatus());
    } catch (error) {
      console.error('Maintenance failed:', error);
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <div className="min-h-screen" style={{ background: '#0F172A' }} dir="rtl">
      <div className="bg-gradient-to-r from-red-600 to-orange-600 text-white">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">🤖 منظومة الصيانة الذاتية</h1>
              <p className="text-red-100">نظام الصيانة والتحديث والتطوير الذاتي</p>
            </div>
            <button
              onClick={handleRunMaintenance}
              disabled={isRunning}
              className="bg-white text-red-600 px-6 py-3 rounded-lg font-bold hover:bg-red-50 flex items-center gap-2"
            >
              {isRunning ? '⏳ جاري...' : '▶️ تشغيل'}
            </button>
          </div>
          <div className="grid grid-cols-4 gap-4 mt-8">
            <div className="bg-white/20 p-4 rounded-xl"><div className="text-3xl font-bold">{swarmStatus.total}</div><div className="text-red-100">إجمالي</div></div>
            <div className="bg-white/20 p-4 rounded-xl"><div className="text-3xl font-bold text-green-400">{swarmStatus.active}</div><div className="text-red-100">نشط</div></div>
            <div className="bg-white/20 p-4 rounded-xl"><div className="text-3xl font-bold text-yellow-400">{swarmStatus.idle}</div><div className="text-red-100">خامل</div></div>
            <div className="bg-white/20 p-4 rounded-xl"><div className="text-3xl font-bold text-blue-400">{swarmStatus.busy}</div><div className="text-red-100">مشغول</div></div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
              <h2 className="text-xl font-bold text-white mb-4">👥 أسراب الوكلاء</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {agents.map(agent => (
                  <div key={agent.id} className="bg-gray-700/50 rounded-lg p-4">
                    <div className="flex justify-between mb-2">
                      <span className="font-bold text-white">{agent.name}</span>
                      <span className={`text-xs px-2 py-1 rounded ${
                        agent.status === 'active' ? 'bg-green-900' : agent.status === 'busy' ? 'bg-blue-900' : 'bg-yellow-900'
                      }`}>{agent.status}</span>
                    </div>
                    <div className="text-sm text-gray-400">المهام: {agent.tasksCompleted}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="space-y-6">
            <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
              <h2 className="text-xl font-bold text-white mb-4">🔮 الصيانة التنبؤية</h2>
              <div className="space-y-2">
                <div className="flex justify-between p-2 bg-green-900/30 rounded"><span className="text-gray-300">الذاكرة</span><span className="text-green-400">✅</span></div>
                <div className="flex justify-between p-2 bg-green-900/30 rounded"><span className="text-gray-300">المعالج</span><span className="text-green-400">✅</span></div>
                <div className="flex justify-between p-2 bg-green-900/30 rounded"><span className="text-gray-300">قاعدة البيانات</span><span className="text-green-400">✅</span></div>
              </div>
            </div>
          </div>
        </div>
        {lastReport && (
          <div className="mt-6 bg-gray-800 rounded-xl border border-gray-700 p-6">
            <h2 className="text-xl font-bold text-white mb-4">📊 التقرير</h2>
            <pre className="text-sm text-gray-300 whitespace-pre-wrap font-mono bg-gray-900/50 p-4 rounded-lg overflow-x-auto">{lastReport}</pre>
          </div>
        )}
      </div>
    </div>
  );
}
