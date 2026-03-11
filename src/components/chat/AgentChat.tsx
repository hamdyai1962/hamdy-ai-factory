// ============================================
// AI CHAT INTERFACE
// Interactive Chat with AI Agents
// ============================================

import { useState, useRef, useEffect } from 'react';
import { getAgent, getConversation, createConversation, sendMessage, deleteConversation, getConversations } from '../../lib/storage';
import type { Agent, ChatMessage, Conversation } from '../../types';

interface AgentChatProps {
  agentId: string;
  onBack?: () => void;
}

export default function AgentChat({ agentId, onBack }: AgentChatProps) {
  const [agent, setAgent] = useState<Agent | null>(null);
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [currentConversation, setCurrentConversation] = useState<Conversation | null>(null);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Load agent and conversations
  useEffect(() => {
    const loadedAgent = getAgent(agentId);
    if (loadedAgent) {
      setAgent(loadedAgent);
      const convs = getConversations(agentId);
      setConversations(convs);
      if (convs.length > 0) {
        setCurrentConversation(convs[0]);
      }
    }
  }, [agentId]);

  // Scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [currentConversation?.messages]);

  const handleNewConversation = () => {
    const newConv = createConversation(agentId, 'محادثة جديدة');
    setConversations([newConv, ...conversations]);
    setCurrentConversation(newConv);
  };

  const handleSendMessage = async () => {
    if (!input.trim() || !currentConversation || !agent) return;

    const userMessage = input.trim();
    setInput('');
    setIsLoading(true);
    setError('');

    try {
      // Add user message immediately
      const userMsg: ChatMessage = {
        id: crypto.randomUUID(),
        conversationId: currentConversation.id,
        role: 'user',
        content: userMessage,
        timestamp: new Date().toISOString()
      };

      // Update UI immediately
      setCurrentConversation(prev => prev ? {
        ...prev,
        messages: [...prev.messages, userMsg]
      } : null);

      // Send to backend
      const response = await sendMessage(
        currentConversation.id,
        agentId,
        userMessage
      );

      // Add assistant response
      setCurrentConversation(prev => prev ? {
        ...prev,
        messages: [...prev.messages, response.message]
      } : null);

      // Refresh conversations list
      setConversations(getConversations(agentId));

    } catch (err) {
      setError(err instanceof Error ? err.message : 'حدث خطأ');
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleDeleteConversation = (convId: string) => {
    deleteConversation(convId);
    const updated = conversations.filter(c => c.id !== convId);
    setConversations(updated);
    if (currentConversation?.id === convId) {
      setCurrentConversation(updated[0] || null);
    }
  };

  if (!agent) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <div className="text-4xl mb-4">🤖</div>
          <p className="text-gray-500">الوكيل غير موجود</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full" dir="rtl">
      {/* Sidebar - Conversations List */}
      <div className="w-72 bg-gray-50 border-l border-gray-200 flex flex-col">
        {/* New Chat Button */}
        <div className="p-4 border-b border-gray-200">
          <button
            onClick={handleNewConversation}
            className="w-full py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2"
          >
            <span>➕</span>
            محادثة جديدة
          </button>
        </div>

        {/* Conversations List */}
        <div className="flex-1 overflow-y-auto">
          {conversations.length === 0 ? (
            <div className="p-4 text-center text-gray-500">
              لا توجد محادثات بعد
            </div>
          ) : (
            conversations.map(conv => (
              <div
                key={conv.id}
                onClick={() => setCurrentConversation(conv)}
                className={`p-3 border-b border-gray-100 cursor-pointer hover:bg-gray-100 ${
                  currentConversation?.id === conv.id ? 'bg-blue-50 border-r-4 border-r-blue-500' : ''
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="font-medium text-sm truncate flex-1">
                    {conv.title || 'مادثة جديدة'}
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteConversation(conv.id);
                    }}
                    className="text-gray-400 hover:text-red-500 px-1"
                  >
                    🗑️
                  </button>
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  {conv.messages.length} رسائل
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Chat Header */}
        <div className="bg-white border-b border-gray-200 p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {onBack && (
              <button
                onClick={onBack}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                ←
              </button>
            )}
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
              {agent.name.charAt(0)}
            </div>
            <div>
              <div className="font-bold">{agent.name}</div>
              <div className="text-xs text-gray-500">{agent.category}</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500">
              {agent.type} • {agent.defaultModel}
            </span>
          </div>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
          {currentConversation?.messages.length === 0 && (
            <div className="text-center py-12">
              <div className="text-5xl mb-4">👋</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                مرحباً! أنا {agent.name}
              </h3>
              <p className="text-gray-600 max-w-md mx-auto">
                {agent.description || 'كيف يمكنني مساعدتك اليوم؟'}
              </p>
            </div>
          )}

          {currentConversation?.messages.map((msg, index) => (
            <div
              key={msg.id}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[70%] p-4 rounded-2xl ${
                  msg.role === 'user'
                    ? 'bg-blue-600 text-white rounded-br-none'
                    : 'bg-white border border-gray-200 rounded-bl-none'
                }`}
              >
                <div className="whitespace-pre-wrap">{msg.content}</div>
                <div className={`text-xs mt-2 ${
                  msg.role === 'user' ? 'text-blue-200' : 'text-gray-400'
                }`}>
                  {new Date(msg.timestamp).toLocaleTimeString('ar-SA', {
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                  {msg.metadata?.tokens && ` • ${msg.metadata.tokens} رمز`}
                </div>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-white border border-gray-200 p-4 rounded-2xl rounded-bl-none">
                <div className="flex gap-1">
                  <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
                  <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></span>
                  <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                </div>
              </div>
            </div>
          )}

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-lg">
              {error}
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="bg-white border-t border-gray-200 p-4">
          <div className="flex gap-3">
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="اكتب رسالتك هنا..."
              className="flex-1 p-3 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              rows={2}
              disabled={isLoading}
            />
            <button
              onClick={handleSendMessage}
              disabled={isLoading || !input.trim()}
              className="px-6 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? '...' : '➤'}
            </button>
          </div>
          <div className="text-xs text-gray-500 mt-2 text-center">
            اضغط Enter للإرسال • Shift+Enter لسطر جديد
          </div>
        </div>
      </div>
    </div>
  );
}
