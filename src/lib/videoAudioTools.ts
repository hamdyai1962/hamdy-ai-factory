// ============================================
// 🎬 VIDEO TOOLS
// 8 Tools for Video Processing
// ============================================

export const VideoTools = {
  // 1. Video Generation
  video_generation: {
    id: 'video_generation',
    name: 'إنشاء الفيديو',
    description: 'إنشاء فيديو بالذكاء الاصطناعي',
    icon: '🎬',
    category: 'فيديو',
    capabilities: ['text_to_video', 'animation', 'scenes'],
  },
  
  // 2. Video Editing
  video_editing: {
    id: 'video_editing',
    name: 'تحرير الفيديو',
    description: 'تحرير وتعديل الفيديو',
    icon: '✂️',
    category: 'فيديو',
    capabilities: ['trimming', 'effects', 'transitions'],
  },
  
  // 3. Video Captioning
  video_captioning: {
    id: 'video_captioning',
    name: 'الترجمة للفيديو',
    description: 'إنشاء ترجمة للفيديو',
    icon: '📝',
    category: 'فيديو',
    capabilities: ['subtitles', 'captions', 'timing'],
  },
  
  // 4. Scene Detection
  scene_detection: {
    id: 'scene_detection',
    name: 'اكتشاف المشاهد',
    description: 'اكتشاف المشاهد في الفيديو',
    icon: '🎥',
    category: 'فيديو',
    capabilities: ['scenes', 'shots', 'transitions'],
  },
  
  // 5. Video Summarization
  video_summarization: {
    id: 'video_summarization',
    name: 'تلخيص الفيديو',
    description: 'إنشاء ملخص للفيديو',
    icon: '📋',
    category: 'فيديو',
    capabilities: ['key_frames', 'summary', 'highlights'],
  },
  
  // 6. Video Object Tracking
  object_tracking: {
    id: 'object_tracking',
    name: 'تتبع Objects',
    description: 'تتبع Objects في الفيديو',
    icon: '🎯',
    category: 'فيديو',
    capabilities: ['tracking', 'motion', 'trajectory'],
  },
  
  // 7. Frame Extraction
  frame_extraction: {
    id: 'frame_extraction',
    name: 'استخراج الإطارات',
    description: 'استخراج إطارات من الفيديو',
    icon: '🖼️',
    category: 'فيديو',
    capabilities: ['frames', 'extraction', 'images'],
  },
  
  // 8. Video Upscaling
  video_upscaling: {
    id: 'video_upscaling',
    name: 'تحسين جودة الفيديو',
    description: 'تحسين جودة الفيديو',
    icon: '📈',
    category: 'فيديو',
    capabilities: ['super_resolution', 'enhancement', '4k'],
  },
};

// ============================================
// 🔊 AUDIO TOOLS
// 8 Tools for Audio Processing
// ============================================

export const AudioTools = {
  // 1. Speech To Text
  speech_to_text: {
    id: 'speech_to_text',
    name: 'صوت إلى نص',
    description: 'تحويل الصوت إلى نص',
    icon: '🎤',
    category: 'صوت',
    capabilities: ['transcription', 'recognition', 'languages'],
  },
  
  // 2. Text To Speech
  text_to_speech: {
    id: 'text_to_speech',
    name: 'نص إلى صوت',
    description: 'تحويل النص إلى صوت',
    icon: '🔊',
    category: 'صوت',
    capabilities: ['synthesis', 'voices', 'emotions'],
  },
  
  // 3. Voice Cloning
  voice_cloning: {
    id: 'voice_cloning',
    name: 'استنساخ الصوت',
    description: 'استنساخ الأصوات',
    icon: '🎭',
    category: 'صوت',
    capabilities: ['cloning', 'voices', 'custom'],
  },
  
  // 4. Audio Generation
  audio_generation: {
    id: 'audio_generation',
    name: 'إنشاء الصوت',
    description: 'إنشاء أصوات ومؤثرات',
    icon: '🎵',
    category: 'صوت',
    capabilities: ['music', 'sfx', 'sounds'],
  },
  
  // 5. Audio Enhancement
  audio_enhancement: {
    id: 'audio_enhancement',
    name: 'تحسين الصوت',
    description: 'تحسين جودة الصوت',
    icon: '✨',
    category: 'صوت',
    capabilities: ['quality', 'clarity', 'mastering'],
  },
  
  // 6. Noise Reduction
  noise_reduction: {
    id: 'noise_reduction',
    name: 'تقليل الضوضاء',
    description: 'إزالة الضوضاء من الصوت',
    icon: '🔇',
    category: 'صوت',
    capabilities: ['denoising', 'cleanup', 'isolation'],
  },
  
  // 7. Speaker Identification
  speaker_identification: {
    id: 'speaker_identification',
    name: 'تحديد المتحدث',
    description: 'تحديد هوية المتحدث',
    icon: '👤',
    category: 'صوت',
    capabilities: ['recognition', 'verification', 'diarization'],
  },
  
  // 8. Audio Transcription
  audio_transcription: {
    id: 'audio_transcription',
    name: 'نسخ الصوت',
    description: 'نسخ الصوت بدقة عالية',
    icon: '📄',
    category: 'صوت',
    capabilities: ['transcript', 'timestamps', 'formatting'],
  },
};

// ============================================
// EXPORT
// ============================================

export const VideoAudioTools = {
  video: VideoTools,
  audio: AudioTools,
};

export function getVideoToolsCount() {
  return Object.keys(VideoTools).length;
}

export function getAudioToolsCount() {
  return Object.keys(AudioTools).length;
}
