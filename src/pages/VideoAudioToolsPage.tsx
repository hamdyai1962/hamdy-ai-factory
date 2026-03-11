// ============================================
// 🎬 VIDEO & AUDIO TOOLS PAGE
// ============================================

import { useState } from 'react';
import { VideoTools, getVideoToolsCount } from '../lib/videoAudioTools';
import { AudioTools, getAudioToolsCount } from '../lib/videoAudioTools';

export default function VideoAudioToolsPage() {
  const [activeTab, setActiveTab] = useState<'video' | 'audio'>('video');
  
  const videoCount = getVideoToolsCount();
  const audioCount = getAudioToolsCount();
  
  const videoTools = Object.values(VideoTools);
  const audioTools = Object.values(AudioTools);

  return (
    <div className="min-h-screen bg-black text-white" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-pink-900 via-purple-900 to-pink-900 py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-black mb-4">
            <span className="bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
              أدوات الفيديو والصوت
            </span>
          </h1>
          <p className="text-xl text-pink-200 mb-8">
            16 أداة متقدمة للفيديو والصوت
          </p>
          
          <div className="grid grid-cols-2 gap-4 max-w-lg mx-auto">
            <div className="p-4 rounded-xl bg-white/10">
              <div className="text-3xl font-bold">{videoCount}</div>
              <div className="text-sm text-pink-200">أدوات الفيديو</div>
            </div>
            <div className="p-4 rounded-xl bg-white/10">
              <div className="text-3xl font-bold">{audioCount}</div>
              <div className="text-sm text-pink-200">أدوات الصوت</div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white/5 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex">
          <button
            onClick={() => setActiveTab('video')}
            className={`px-8 py-4 font-bold transition border-b-2 ${
              activeTab === 'video' 
                ? 'text-pink-400 border-pink-400 bg-white/5' 
                : 'text-gray-400 border-transparent hover:text-white'
            }`}
          >
            🎬 أدوات الفيديو ({videoCount})
          </button>
          <button
            onClick={() => setActiveTab('audio')}
            className={`px-8 py-4 font-bold transition border-b-2 ${
              activeTab === 'audio' 
                ? 'text-purple-400 border-purple-400 bg-white/5' 
                : 'text-gray-400 border-transparent hover:text-white'
            }`}
          >
            🔊 أدوات الصوت ({audioCount})
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {activeTab === 'video' && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {videoTools.map((tool: any, index: number) => (
              <ToolCard key={tool.id} tool={tool} index={index} color="from-pink-600 to-purple-600" />
            ))}
          </div>
        )}

        {activeTab === 'audio' && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {audioTools.map((tool: any, index: number) => (
              <ToolCard key={tool.id} tool={tool} index={index} color="from-purple-600 to-pink-600" />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function ToolCard({ tool, index, color }: { tool: any; index: number; color: string }) {
  return (
    <div className={`p-5 rounded-2xl bg-gradient-to-br ${color} bg-opacity-10 border border-white/10 hover:border-white/30 transition`}>
      <div className="flex items-center gap-3 mb-3">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-white/20 to-white/5 flex items-center justify-center text-2xl">
          {tool.icon}
        </div>
        <div>
          <div className="font-bold text-lg">{tool.name}</div>
          <div className="text-xs text-gray-400">{tool.category}</div>
        </div>
      </div>
      
      <p className="text-sm text-gray-300 mb-3">{tool.description}</p>
      
      <div className="flex flex-wrap gap-1">
        {tool.capabilities.map((cap: string) => (
          <span key={cap} className="px-2 py-1 rounded-full bg-white/10 text-xs">
            {cap}
          </span>
        ))}
      </div>
    </div>
  );
}
