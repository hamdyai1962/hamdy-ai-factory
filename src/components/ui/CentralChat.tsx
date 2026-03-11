// ============================================
// 🎯 CENTRAL AI CHAT - Factory Commander
// Single Chat Box to Control Everything
// ============================================

import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { createAgentFromDescription, saveAgent, getAgents } from '../../lib/storage';
import { createUltimateAgent } from '../../lib/ultimateAgent';
import type { Agent } from '../../types';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  type: 'text' | 'action' | 'agent_created' | 'error' | 'success';
  agentId?: string;
  timestamp: string;
}

interface ChatSuggestion {
  icon: string;
  text: string;
  command: string;
}

// ============================================
// AI COMMAND PROCESSOR
// ============================================

const COMMANDS = {
  // Building Agents
  'build': 'بناء وكيل جديد',
  'انشئ': 'بناء وكيل',
  'اصنع': 'بناء وكيل',
  'ابنِ': 'بناء وكيل',
  
  // Navigation
  'dashboard': 'لوحة التحكم',
  'لوحة': 'لوحة التحكم',
  'صيانة': 'صفحة الصيانة',
  'أسراب': 'صفحة الأسراب',
  'مالك': 'صفحة المالك',
  
  // Actions
  'مساعدة': 'مساعدة',
  'agents': 'عرض الوكلاء',
  'وكلائي': 'عرض الوكلاء',
  'status': 'حالة النظام',
  'حالة': 'حالة النظام',
};

class AICommandProcessor {
  private navigate: (path: string) => void;
  private onAgentCreated?: (agent: Agent) => void;

  constructor(navigate: (path: string) => void, onAgentCreated?: (agent: Agent) => void) {
    this.navigate = navigate;
    this.onAgentCreated = onAgentCreated;
  }

  async process(message: string): Promise<ChatMessage> {
    const lowerMessage = message.toLowerCase().trim();
    
    // Check for exact commands first
    if (this.isCommand(lowerMessage, ['dashboard', 'لوحة'])) {
      this.navigate('/dashboard');
      return this.createResponse('تم فتح لوحة التحكم! �ashboard', 'action');
    }
    
    if (this.isCommand(lowerMessage, ['صيانة'])) {
      this.navigate('/maintenance');
      return this.createResponse('تم فتح صفحة الصيانة! 🤖', 'action');
    }
    
    if (this.isCommand(lowerMessage, ['أسراب', 'swarm'])) {
      this.navigate('/swarm');
      return this.createResponse('تم فتح صفحة الأسراب! 🕸️', 'action');
    }
    
    if (this.isCommand(lowerMessage, ['مالك', 'owner'])) {
      this.navigate('/owner');
      return this.createResponse('تم فتح لوحة المالك! 👑', 'action');
    }
    
    if (this.isCommand(lowerMessage, ['help', 'مساعدة'])) {
      return this.createResponse(this.getHelpText(), 'text');
    }
    
    if (this.isCommand(lowerMessage, ['agents', 'وكلائي', 'عرض الوكلاء'])) {
      const agents = getAgents();
      return this.createResponse(
        agents.length > 0 
          ? `📋 لديك ${agents.length} وكيل:\n\n${agents.map(a => `• ${a.name} (${a.type})`).join('\n')}`
          : '📭 لا توجد وكلاء بعد. اكتب "ابني وكيل" للبدء!',
        'text'
      );
    }
    
    if (this.isCommand(lowerMessage, ['status', 'حالة'])) {
      return this.createResponse(`📊 حالة المصنع:\n\n• الوكلاء: ${getAgents().length}\n• الإصدار: 4.0\n• الحالة: 🟢 يعمل بشكل ممتاز`, 'text');
    }

    // Check if user wants to build an agent (contains keywords)
    if (this.isAgentBuildRequest(lowerMessage)) {
      return await this.buildAgent(message);
    }

    // Default: respond as AI assistant
    return this.createResponse(this.generateAIResponse(message), 'text');
  }

  private isCommand(message: string, commands: string[]): boolean {
    return commands.some(cmd => message.includes(cmd));
  }

  private isAgentBuildRequest(message: string): boolean {
    const keywords = ['build', 'انشئ', 'اصنع', 'ابنِ', 'ابني', 'بناء', 'وكيل', 'agent', 'create'];
    return keywords.some(kw => message.includes(kw));
  }

  private async buildAgent(userMessage: string): Promise<ChatMessage> {
    try {
      const agentData = this.extractAgentDetails(userMessage);
      
      // Use Ultimate Agent with ALL capabilities!
      const agent = createUltimateAgent(agentData.name || 'وكيلي الذكي', agentData.description, agentData.type);

      if (this.onAgentCreated) {
        this.onAgentCreated(agent);
      }

      return {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: `✅ تم بناء وكيل "${agent.name}" بنجاح!\n\n📋 نوع: ${agent.type}\n💬 الوصف: ${agent.description}\n\nاضغط للدخول في محادثة:`,
        type: 'agent_created',
        agentId: agent.id,
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      return this.createResponse(`❌ فشل بناء الوكيل: ${error}`, 'error');
    }
  }

  private extractAgentDetails(message: string): { name?: string; type: string; description: string } {
    const lower = message.toLowerCase();
    
    // Detect type
    let type = 'general';
    if (lower.includes('برم') || lower.includes('كود') || lower.includes('developer')) type = 'coder';
    else if (lower.includes('بحث') || lower.includes(' researcher')) type = 'researcher';
    else if (lower.includes('تحليل') || lower.includes(' analyst')) type = 'analyst';
    else if (lower.includes('ابداع') || lower.includes('creative')) type = 'creative';
    else if (lower.includes('ترجمة') || lower.includes(' translator')) type = 'translator';
    else if (lower.includes('قانون') || lower.includes(' legal')) type = 'legal';
    else if (lower.includes('طبي') || lower.includes(' medical')) type = 'medical';
    else if (lower.includes('مالي') || lower.includes(' financial')) type = 'financial';
    else if (lower.includes('تعليم') || lower.includes(' educator')) type = 'educator';
    else if (lower.includes('تصميم') || lower.includes(' designer')) type = 'designer';

    // Extract name if mentioned
    let name = 'وكيلي الذكي';
    const nameMatch = message.match(/(?:اسم|اسمه|name)[@:\s]+([^\s]+)/i);
    if (nameMatch) name = nameMatch[1];

    return { name, type, description: message };
  }

  private generateAIResponse(message: string): string {
    const responses = [
      `🤖 فهمت! "${message}"\n\nيمكنني:\n• بناء وكلاءذكاء اصطناعي\n• فتح أي صفحة في المصنع\n• عرض حالة النظام\n• الإجابة على أسئلتك\n\nجرب: "ابني وكيل مبرمج" أو "افتح الصيانة"`,
      
      `💡 فكرة ممتازة!\n\nيمكنني مساعدتك في:\n🧠 بناء وكلاء متخصصين\n🔧 إدارة المصنع\n📊 معرفة حالة النظام\n\nما الذي تود فعله؟`,
      
      `✨ أنا مساعدك الذكي!\n\nأكتب أي شيء مثل:\n• "ابني وكيل للكتابة الإبداعية"\n• "أظهر صفحتي"\n• "ما حالة المصنع؟"\n• "أريد مساعدة"\n\nوسأقوم بتنفيذ طلبك فوراً!`,
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  }

  private getHelpText(): string {
    return `🎯 **الأوامر المتاحة:**

**🏗️ بناء الوكلاء:**
• "ابني وكيل مبرمج"
• "اصنع وكيل باحث"
• "أنشئ وكيل للترجمة"

**📍 التنقل:**
• "افتح لوحة التحكم"
• "صيانة"
• "أسراب"
• "صفحة المالك"

**📊 المعلومات:**
• "وكلائي" - عرض الوكلاء
• "حالة" - حالة النظام

**❓ مساعدة** - عرض هذه القائمة

**💬 Simply write what you want!**`;
  }

  private createResponse(content: string, type: ChatMessage['type']): ChatMessage {
    return {
      id: crypto.randomUUID(),
      role: 'assistant',
      content,
      type,
      timestamp: new Date().toISOString()
    };
  }
}

// ============================================
// CENTRAL CHAT COMPONENT
// ============================================

interface CentralChatProps {
  onAgentChat?: (agentId: string) => void;
}

export default function CentralChat({ onAgentChat }: CentralChatProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const processorRef = useRef<AICommandProcessor | null>(null);

  // Initialize processor
  useEffect(() => {
    processorRef.current = new AICommandProcessor(
      (path) => {
        navigate(path);
        setIsOpen(false);
      },
      (agent) => {
        // Add success message with agent
        setMessages(prev => [...prev, {
          id: crypto.randomUUID(),
          role: 'assistant',
          content: `✅ تم إنشاء الوكيل "${agent.name}"!`,
          type: 'success',
          agentId: agent.id,
          timestamp: new Date().toISOString()
        }]);
      }
    );

    // Welcome message
    setMessages([{
      id: crypto.randomUUID(),
      role: 'assistant',
      content: `🏭 **مرحباً بك في مصنع Hamdy.ai!**

أنا مساعدك الذكي. يمكنني مساعدتك في:

🧠 **بناء وكلاء** - فقط قل "ابني وكيل مبرمج"
📍 **التنقل** - "افتح لوحة التحكم" أو "صيانة"
📊 **المعلومات** - "ما حالة النظام؟"

**ما الذي تود فعله اليوم؟**`,
      type: 'text',
      timestamp: new Date().toISOString()
    }]);
  }, [navigate]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const suggestions: ChatSuggestion[] = [
    { icon: '🤖', text: 'ابني وكيل مبرمج', command: 'ابني وكيل مبرمج' },
    { icon: '📊', text: 'لوحة التحكم', command: 'افتح لوحة التحكم' },
    { icon: '🤖', text: 'صيانة', command: 'افتح صيانة' },
    { icon: '🕸️', text: 'أسراب', command: 'افتح أسراب' },
    { icon: '👥', text: 'وكلائي', command: 'وكلائي' },
    { icon: '📊', text: 'حالة النظام', command: 'حالة' },
  ];

  const handleSend = async () => {
    if (!input.trim() || !processorRef.current) return;
    
    const userMessage = input;
    setInput('');
    setShowSuggestions(false);
    
    // Add user message
    setMessages(prev => [...prev, {
      id: crypto.randomUUID(),
      role: 'user',
      content: userMessage,
      type: 'text',
      timestamp: new Date().toISOString()
    }]);
    
    setIsTyping(true);
    
    try {
      const response = await processorRef.current.process(userMessage);
      setMessages(prev => [...prev, response]);
    } catch (error) {
      setMessages(prev => [...prev, {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: `❌ حدث خطأ: ${error}`,
        type: 'error',
        timestamp: new Date().toISOString()
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <>
      {/* Chat Toggle Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full shadow-2xl shadow-purple-500/50 flex items-center justify-center text-2xl hover:scale-110 transition-transform cursor-pointer"
      >
        💬
      </button>

      {/* Chat Panel */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-96 max-w-[calc(100vw-3rem)] h-[500px] bg-gray-900 border border-white/20 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
          {/* Header */}
          <div className="p-4 bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-xl">🏭</div>
              <div>
                <div className="font-bold text-white">مساعد المصنع الذكي</div>
                <div className="text-xs text-purple-200">متصل 24/7</div>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white text-xl">✕</button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map(msg => (
              <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 rounded-2xl ${
                  msg.role === 'user'
                    ? 'bg-purple-600 text-white'
                    : msg.type === 'error'
                      ? 'bg-red-900/50 text-red-300 border border-red-500/30'
                      : msg.type === 'success' || msg.type === 'agent_created'
                        ? 'bg-green-900/50 text-green-300 border border-green-500/30'
                        : 'bg-white/10 text-gray-200'
                }`}>
                  <div className="whitespace-pre-wrap text-sm leading-relaxed">{msg.content}</div>
                  {msg.type === 'agent_created' && msg.agentId && (
                    <button
                      onClick={() => onAgentChat ? onAgentChat(msg.agentId!) : navigate(`/chat/${msg.agentId}`)}
                      className="mt-2 w-full py-2 bg-green-600 hover:bg-green-500 rounded-lg text-sm font-bold"
                    >
                      💬 ابدأ المحادثة
                    </button>
                  )}
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white/10 px-4 py-2 rounded-2xl">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></span>
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Suggestions */}
          {showSuggestions && messages.length <= 1 && (
            <div className="px-4 pb-2">
              <div className="text-xs text-gray-500 mb-2">جرب:</div>
              <div className="flex flex-wrap gap-2">
                {suggestions.slice(0, 4).map((s, i) => (
                  <button
                    key={i}
                    onClick={() => setInput(s.command)}
                    className="text-xs px-3 py-1 bg-white/10 hover:bg-white/20 rounded-full transition"
                  >
                    {s.icon} {s.text}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <div className="p-3 border-t border-white/10">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="اكتب طلبك هنا..."
                className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 text-sm"
                autoFocus
              />
              <button
                onClick={handleSend}
                disabled={!input.trim() || isTyping}
                className="px-4 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl font-bold disabled:opacity-50 hover:scale-105 transition"
              >
                ➤
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
