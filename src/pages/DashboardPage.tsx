// ============================================
// DASHBOARD PAGE
// Main Dashboard for AI Agent Factory (Local Storage Version)
// ============================================

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAgents, getConversations, getAllStats, deleteAgent, publishAgent } from '../lib/storage';
import AgentBuilder from '../components/agents/AgentBuilder';
import AgentChat from '../components/chat/AgentChat';
import CentralChat from '../components/ui/CentralChat';
import type { Agent } from '../types';

export default function DashboardPage() {
  const navigate = useNavigate();
  const [agents, setAgents] = useState<Agent[]>([]);
  const [stats, setStats] = useState({ totalAgents: 0, publishedAgents: 0, totalConversations: 0, totalMessages: 0 });
  const [view, setView] = useState<'list' | 'create' | 'chat'>('list');
  const [selectedAgentId, setSelectedAgentId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('all');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setAgents(getAgents());
    setStats(getAllStats());
  };

  const handleDeleteAgent = (id: string) => {
    if (confirm('هل أنت متأكد من حذف هذا الوكيل؟')) {
      deleteAgent(id);
      loadData();
    }
  };

  const handlePublishAgent = (id: string) => {
    const url = publishAgent(id);
    navigator.clipboard.writeText(url);
    alert(`تم نشر الوكيل!\nتم نسخ الرابط: ${url}`);
    loadData();
  };

  const filteredAgents = agents.filter(agent => {
    const matchesSearch = agent.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         agent.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || agent.type === filterType;
    return matchesSearch && matchesType;
  });

  const agentTypes = ['all', 'general', 'coder', 'researcher', 'analyst', 'creative', 'translator', 'designer', 'educator', 'autonomous'];

  // View: Create Agent
  if (view === 'create') {
    return (
      <div className="min-h-screen" style={{ background: '#0F172A' }}>
        <div className="bg-gray-800 border-b border-gray-700 p-4">
          <div className="max-w-6xl mx-auto flex items-center justify-between">
            <button
              onClick={() => setView('list')}
              className="flex items-center gap-2 text-gray-300 hover:text-white"
            >
              <span>←</span> رجوع للوحة التحكم
            </button>
            <h1 className="text-xl font-bold text-white">🏭 بناء وكيل جديد</h1>
            <div></div>
          </div>
        </div>
        <div className="py-8">
          <AgentBuilder
            onAgentCreated={(agent) => {
              loadData();
              setView('list');
              navigate(`/chat/${agent.id}`);
            }}
            onCancel={() => setView('list')}
          />
        </div>
      </div>
    );
  }

  // View: Chat with Agent
  if (view === 'chat' && selectedAgentId) {
    return (
      <div className="h-screen" style={{ background: '#0F172A' }}>
        <AgentChat
          agentId={selectedAgentId}
          onBack={() => {
            setView('list');
            setSelectedAgentId(null);
            loadData();
          }}
        />
      </div>
    );
  }

  // View: List Agents
  return (
    <div className="min-h-screen" style={{ background: '#0F172A' }} dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">🏭 مصنع الوكلاء الذكيين</h1>
              <p className="text-blue-100">بناء وإدارة وكلاء الذكاء الاصطناعي</p>
            </div>
            <button
              onClick={() => setView('create')}
              className="bg-white text-blue-600 px-6 py-3 rounded-lg font-bold hover:bg-blue-50 transition-colors flex items-center gap-2"
            >
              <span>➕</span>
              بناء وكيل جديد
            </button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            <div className="bg-white/20 backdrop-blur rounded-xl p-4">
              <div className="text-3xl font-bold">{stats.totalAgents}</div>
              <div className="text-blue-100">إجمالي الوكلاء</div>
            </div>
            <div className="bg-white/20 backdrop-blur rounded-xl p-4">
              <div className="text-3xl font-bold">{stats.publishedAgents}</div>
              <div className="text-blue-100">الوكلاء المنشورة</div>
            </div>
            <div className="bg-white/20 backdrop-blur rounded-xl p-4">
              <div className="text-3xl font-bold">{stats.totalConversations}</div>
              <div className="text-blue-100">المحادثات</div>
            </div>
            <div className="bg-white/20 backdrop-blur rounded-xl p-4">
              <div className="text-3xl font-bold">{stats.totalMessages}</div>
              <div className="text-blue-100">الرسائل</div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1">
            <input
              type="text"
              placeholder="🔍 البحث في الوكلاء..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full p-3 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 bg-gray-800 text-white"
            />
          </div>
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="p-3 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 bg-gray-800 text-white"
          >
            {agentTypes.map(type => (
              <option key={type} value={type}>
                {type === 'all' ? 'كل الأنواع' : type}
              </option>
            ))}
          </select>
        </div>

        {/* Agents Grid */}
        {filteredAgents.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🤖</div>
            <h2 className="text-2xl font-bold text-white mb-2">
              {agents.length === 0 ? 'لا توجد وكلاء بعد' : 'لا توجد نتائج'}
            </h2>
            <p className="text-gray-400 mb-6">
              {agents.length === 0 ? 'ابدأ ببناء أول وكيل ذكي لك' : 'جرب البحث بنوع مختلف'}
            </p>
            {agents.length === 0 && (
              <button
                onClick={() => setView('create')}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-blue-700"
              >
                🚀 بناء وكيل الآن
              </button>
            )}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAgents.map(agent => (
              <div
                key={agent.id}
                className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden hover:border-blue-500 transition"
              >
                <div className="bg-gradient-to-r from-gray-700 to-gray-800 p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center text-white text-xl font-bold">
                        {agent.name.charAt(0)}
                      </div>
                      <div>
                        <h3 className="font-bold text-white">{agent.name}</h3>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          agent.status === 'published' ? 'bg-green-900 text-green-300' :
                          agent.status === 'active' ? 'bg-blue-900 text-blue-300' : 'bg-gray-600 text-gray-300'
                        }`}>
                          {agent.status === 'published' ? 'منشور' : agent.status === 'active' ? 'نشط' : 'مسودة'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-4">
                  <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                    {agent.description || 'لا يوجد وصف'}
                  </p>

                  <div className="flex flex-wrap gap-1 mb-4">
                    <span className="text-xs bg-gray-700 text-gray-300 px-2 py-1 rounded">{agent.category}</span>
                    <span className="text-xs bg-gray-700 text-gray-300 px-2 py-1 rounded">{agent.defaultModel}</span>
                    {agent.publishedUrl && (
                      <span className="text-xs bg-green-900 text-green-300 px-2 py-1 rounded">🌐 منشور</span>
                    )}
                  </div>

                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <span>👥 {agent.usageCount} استخدام</span>
                    <span>💬 {getConversations(agent.id).length} محادثة</span>
                  </div>
                </div>

                <div className="border-t border-gray-700 p-3 flex gap-2">
                  <button
                    onClick={() => { setSelectedAgentId(agent.id); setView('chat'); }}
                    className="flex-1 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium"
                  >
                    💬 محادثة
                  </button>
                  <button
                    onClick={() => handlePublishAgent(agent.id)}
                    className="px-3 py-2 border border-green-600 text-green-400 rounded-lg hover:bg-green-900/30 text-sm"
                    title="نشر الوكيل"
                  >
                    📤
                  </button>
                  <button
                    onClick={() => { setSelectedAgentId(agent.id); setView('create'); }}
                    className="px-3 py-2 border border-gray-600 text-gray-400 rounded-lg hover:bg-gray-700 text-sm"
                    title="تعديل"
                  >
                    ✏️
                  </button>
                  <button
                    onClick={() => handleDeleteAgent(agent.id)}
                    className="px-3 py-2 border border-red-800 text-red-400 rounded-lg hover:bg-red-900/30 text-sm"
                    title="حذف"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Central Chat */}
      <CentralChat onAgentChat={(agentId) => {
        setSelectedAgentId(agentId);
        setView('chat');
      }} />
    </div>
  );
}
