// ============================================
// 🏆 WORLD'S MOST ADVANCED AI MODELS
// Top-Ranking Models as of March 2026
// ============================================

// ============================================
// 1. LANGUAGE MODELS (Top Ranking)
// ============================================

export const ADVANCED_MODELS = {
  // OpenAI Models
  openai: [
    { 
      id: 'gpt-4.5', 
      name: 'GPT-4.5', 
      context: '200K',
      ranking: 1,
      strengths: ['General', 'Reasoning', 'Coding'],
      release: '2026'
    },
    { 
      id: 'gpt-4-turbo', 
      name: 'GPT-4 Turbo', 
      context: '128K',
      ranking: 2,
      strengths: ['Fast', 'Vision'],
      release: '2024'
    },
    { 
      id: 'gpt-4o', 
      name: 'GPT-4o', 
      context: '128K',
      ranking: 3,
      strengths: ['Multimodal'],
      release: '2024'
    },
  ],
  
  // Anthropic Models
  anthropic: [
    { 
      id: 'claude-4-opus', 
      name: 'Claude 4 Opus', 
      context: '200K',
      ranking: 4,
      strengths: ['Reasoning', 'Coding', 'Analysis'],
      release: '2026'
    },
    { 
      id: 'claude-4-sonnet', 
      name: 'Claude 4 Sonnet', 
      context: '200K',
      ranking: 5,
      strengths: ['Balanced'],
      release: '2026'
    },
    { 
      id: 'claude-3.5-sonnet', 
      name: 'Claude 3.5 Sonnet', 
      context: '200K',
      ranking: 6,
      strengths: ['Coding', 'Reasoning'],
      release: '2024'
    },
  ],
  
  // Google Models
  google: [
    { 
      id: 'gemini-2.5-pro', 
      name: 'Gemini 2.5 Pro', 
      context: '1M',
      ranking: 7,
      strengths: ['Long Context', 'Multimodal'],
      release: '2025'
    },
    { 
      id: 'gemini-2.5-flash', 
      name: 'Gemini 2.5 Flash', 
      context: '1M',
      ranking: 8,
      strengths: ['Fast', 'Long Context'],
      release: '2025'
    },
    { 
      id: 'gemini-2.0-ultra', 
      name: 'Gemini 2.0 Ultra', 
      context: '128K',
      ranking: 9,
      strengths: ['Reasoning'],
      release: '2024'
    },
  ],
  
  // Meta Models
  meta: [
    { 
      id: 'llama-4-scout', 
      name: 'Llama 4 Scout', 
      context: '1M',
      ranking: 10,
      strengths: ['Open Source', 'Long Context'],
      release: '2026'
    },
    { 
      id: 'llama-4-mega', 
      name: 'Llama 4 Mega', 
      context: '128K',
      ranking: 11,
      strengths: ['Reasoning'],
      release: '2026'
    },
    { 
      id: 'llama-3.3-70b', 
      name: 'Llama 3.3 70B', 
      context: '128K',
      ranking: 12,
      strengths: ['Open Source'],
      release: '2024'
    },
  ],
  
  // Mistral Models
  mistral: [
    { 
      id: 'mixtral-8x22b', 
      name: 'Mixtral 8x22B', 
      context: '64K',
      ranking: 13,
      strengths: ['Mixture of Experts'],
      release: '2024'
    },
    { 
      id: 'mistral-large', 
      name: 'Mistral Large', 
      context: '128K',
      ranking: 14,
      strengths: ['Reasoning'],
      release: '2024'
    },
  ],
  
  // xAI Models
  xai: [
    { 
      id: 'grok-3', 
      name: 'Grok 3', 
      context: '128K',
      ranking: 15,
      strengths: ['Real-time', 'Reasoning'],
      release: '2025'
    },
    { 
      id: 'grok-3-mini', 
      name: 'Grok 3 Mini', 
      context: '128K',
      ranking: 16,
      strengths: ['Fast'],
      release: '2025'
    },
  ],
  
  // DeepSeek Models
  deepseek: [
    { 
      id: 'deepseek-v3', 
      name: 'DeepSeek V3', 
      context: '64K',
      ranking: 17,
      strengths: ['Open Source', 'Efficient'],
      release: '2024'
    },
    { 
      id: 'deepseek-coder-v2', 
      name: 'DeepSeek Coder V2', 
      context: '64K',
      ranking: 18,
      strengths: ['Coding'],
      release: '2024'
    },
  ],
  
  // Other Notable Models
  others: [
    { 
      id: 'command-r-plus', 
      name: 'Command R+', 
      context: '128K',
      ranking: 19,
      strengths: ['RAG'],
      release: '2024'
    },
    { 
      id: 'qwen-2.5-max', 
      name: 'Qwen 2.5 Max', 
      context: '32K',
      ranking: 20,
      strengths: ['Open Source'],
      release: '2024'
    },
    { 
      id: 'yi-lightning', 
      name: 'Yi Lightning', 
      context: '16K',
      ranking: 21,
      strengths: ['Fast'],
      release: '2024'
    },
  ],
};

// ============================================
// 2. IMAGE GENERATION MODELS
// ============================================

export const IMAGE_MODELS = {
  top: [
    { id: 'dalle-4', name: 'DALL-E 4', ranking: 1, release: '2025' },
    { id: 'gpt-image-1', name: 'GPT Image 1', ranking: 2, release: '2025' },
    { id: 'midjourney-v7', name: 'Midjourney V7', ranking: 3, release: '2025' },
    { id: 'stable-diffusion-4', name: 'Stable Diffusion 4', ranking: 4, release: '2025' },
    { id: 'flux-pro-2', name: 'Flux Pro 2', ranking: 5, release: '2025' },
    { id: 'ideogram-v3', name: 'Ideogram V3', ranking: 6, release: '2025' },
    { id: 'recraft-v3', name: 'Recraft V3', ranking: 7, release: '2025' },
    { id: 'imagen-3', name: 'Imagen 3', ranking: 8, release: '2024' },
  ],
};

// ============================================
// 3. VIDEO GENERATION MODELS
// ============================================

export const VIDEO_MODELS = {
  top: [
    { id: 'sora', name: 'Sora', ranking: 1, release: '2025' },
    { id: 'runway-gen4', name: 'Runway Gen 4', ranking: 2, release: '2025' },
    { id: 'kling-2', name: 'Kling 2', ranking: 3, release: '2025' },
    { id: 'pika-2', name: 'Pika 2', ranking: 4, release: '2025' },
    { id: 'luma-photon', name: 'Luma Photon', ranking: 5, release: '2025' },
    { id: 'veo-3', name: 'Veo 3', ranking: 6, release: '2025' },
  ],
};

// ============================================
// 4. AUDIO/SPEECH MODELS
// ============================================

export const AUDIO_MODELS = {
  tts: [
    { id: 'gpt-4o-voice', name: 'GPT-4o Voice', ranking: 1 },
    { id: 'elevenlabs-pro', name: 'ElevenLabs Pro', ranking: 2 },
    { id: 'coqui-xtts', name: 'Coqui XTTS', ranking: 3 },
    { id: 'azure-tts-5', name: 'Azure TTS 5', ranking: 4 },
  ],
  stt: [
    { id: 'whisper-4', name: 'Whisper 4', ranking: 1 },
    { id: 'gemini-2-stt', name: 'Gemini 2 STT', ranking: 2 },
  ],
};

// ============================================
// 5. EMBEDDING MODELS
// ============================================

export const EMBEDDING_MODELS = {
  top: [
    { id: 'text-embedding-4', name: 'Text Embedding 4', dimensions: '3072', ranking: 1 },
    { id: 'gemini-embedding', name: 'Gemini Embedding', dimensions: '768', ranking: 2 },
    { id: 'cohere-embed-v4', name: 'Cohere Embed V4', dimensions: '1024', ranking: 3 },
    { id: 'voyage-3', name: 'Voyage 3', dimensions: '1024', ranking: 4 },
  ],
};

// ============================================
// 6. CODE MODELS
// ============================================

export const CODE_MODELS = {
  top: [
    { id: 'claude-4-opus', name: 'Claude 4 Opus', coding: 10, ranking: 1 },
    { id: 'gpt-4.5', name: 'GPT-4.5', coding: 10, ranking: 2 },
    { id: 'deepseek-coder-v2', name: 'DeepSeek Coder V2', coding: 9, ranking: 3 },
    { id: 'claude-3.5-sonnet', name: 'Claude 3.5 Sonnet', coding: 9, ranking: 4 },
    { id: 'cursor-pro', name: 'Cursor Pro', coding: 9, ranking: 5 },
    { id: 'windsurf-pro', name: 'Windsurf Pro', coding: 9, ranking: 6 },
  ],
};

// ============================================
// 7. SPECIALIZED EXPERTS
// ============================================

export const EXPERT_AGENTS = {
  // Research Experts
  research: [
    { id: 'researcher-pro', name: 'باحث محترف', expertise: 'البحث الأكاديمي', model: 'Claude 4 Opus' },
    { id: 'data-scientist', name: 'عالم بيانات', expertise: 'تحليل البيانات', model: 'GPT-4.5' },
    { id: 'ml-engineer', name: 'مهندس تعلم آلي', expertise: 'التعلم الآلي', model: 'Claude 4 Opus' },
  ],
  
  // Domain Experts
  domains: [
    { id: 'legal-expert', name: 'خبير قانوني', expertise: 'القانون', model: 'Claude 4 Opus' },
    { id: 'medical-expert', name: 'خبير طبي', expertise: 'الطب', model: 'GPT-4.5' },
    { id: 'financial-expert', name: 'خبير مالي', expertise: 'المالية', model: 'Gemini 2.5 Pro' },
    { id: 'scientific-expert', name: 'خبير علمي', expertise: 'العلوم', model: 'Claude 4 Opus' },
    { id: 'engineer-expert', name: 'خبير هندسي', expertise: 'الهندسة', model: 'GPT-4.5' },
  ],
  
  // Creative Experts
  creative: [
    { id: 'writer-pro', name: 'كاتب محترف', expertise: 'الكتابة', model: 'Claude 4 Sonnet' },
    { id: 'designer-pro', name: 'مصمم محترف', expertise: 'التصميم', model: 'DALL-E 4' },
    { id: 'composer-pro', name: 'ملحن محترف', expertise: 'الموسيقى', model: 'GPT-4o' },
    { id: 'video-editor', name: 'محرر فيديو', expertise: 'الفيديو', model: 'Sora' },
  ],
  
  // Technical Experts
  technical: [
    { id: 'senior-dev', name: 'مطور أول', expertise: 'البرمجة', model: 'Claude 4 Opus' },
    { id: 'devops-expert', name: 'خبير DevOps', expertise: 'DevOps', model: 'GPT-4.5' },
    { id: 'security-expert', name: 'خبير أمان', expertise: 'الأمان', model: 'Claude 4 Sonnet' },
    { id: 'architect', name: 'مهندس معماري', expertise: 'التصميم المعماري', model: 'GPT-4.5' },
  ],
};

// ============================================
// 8. RANKING AGGREGATOR
// ============================================

export function getAllTopModels() {
  const allModels: any[] = [];
  
  // Add all language models
  Object.values(ADVANCED_MODELS).forEach(category => {
    category.forEach((model: any) => {
      allModels.push(model);
    });
  });
  
  // Sort by ranking
  return allModels.sort((a, b) => a.ranking - b.ranking);
}

export function getModelById(id: string) {
  const allModels = getAllTopModels();
  return allModels.find(m => m.id === id);
}

export function getFactoryStats() {
  return {
    totalLanguageModels: getAllTopModels().length,
    imageModels: IMAGE_MODELS.top.length,
    videoModels: VIDEO_MODELS.top.length,
    audioModels: [...AUDIO_MODELS.tts, ...AUDIO_MODELS.stt].length,
    embeddingModels: EMBEDDING_MODELS.top.length,
    codeModels: CODE_MODELS.top.length,
    expertAgents: Object.values(EXPERT_AGENTS).flatMap(c => c).length,
  };
}
