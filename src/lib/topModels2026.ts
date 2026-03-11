// ============================================
// 🏆 WORLD'S TOP 50 AI MODELS (2026)
// Most Advanced AI Models
// ============================================

// ============================================
// 1. FRONTIER MODELS (Most Powerful)
// ============================================

export const FRONTIER_MODELS = {
  // OpenAI
  gpt_5_4: {
    id: 'gpt-5.4',
    name: 'GPT-5.4',
    provider: 'OpenAI',
    context: '2M',
    ranking: 1,
    type: 'frontier',
    strengths: ['Reasoning', 'Coding', 'Generation', 'Agent'],
    release: '2026',
    multimodal: true,
  },
  gpt_5_2_thinking: {
    id: 'gpt-5.2-thinking',
    name: 'GPT-5.2 Thinking',
    provider: 'OpenAI',
    context: '2M',
    ranking: 2,
    type: 'frontier',
    strengths: ['Deep Reasoning', 'Chain of Thought', 'Agent'],
    release: '2026',
    multimodal: true,
  },
  
  // Anthropic
  claude_opus_4_6: {
    id: 'claude-opus-4.6',
    name: 'Claude Opus 4.6',
    provider: 'Anthropic',
    context: '500K',
    ranking: 3,
    type: 'frontier',
    strengths: ['Reasoning', 'Coding', 'Analysis', 'Ethics'],
    release: '2026',
    multimodal: true,
  },
  claude_opus_4_5: {
    id: 'claude-opus-4.5',
    name: 'Claude Opus 4.5',
    provider: 'Anthropic',
    context: '500K',
    ranking: 4,
    type: 'frontier',
    strengths: ['Reasoning', 'Coding', 'Analysis'],
    release: '2026',
    multimodal: true,
  },
  
  // Google
  gemini_3_1_pro: {
    id: 'gemini-3.1-pro',
    name: 'Gemini 3.1 Pro',
    provider: 'Google',
    context: '2M',
    ranking: 5,
    type: 'frontier',
    strengths: ['Multimodal', 'Reasoning', 'Coding'],
    release: '2026',
    multimodal: true,
  },
  gemini_3_pro: {
    id: 'gemini-3-pro',
    name: 'Gemini 3 Pro',
    provider: 'Google',
    context: '2M',
    ranking: 6,
    type: 'frontier',
    strengths: ['Multimodal', 'Agent', 'Reasoning'],
    release: '2026',
    multimodal: true,
  },
  
  // xAI
  grok_4_2: {
    id: 'grok-4.2',
    name: 'Grok 4.2',
    provider: 'xAI',
    context: '1M',
    ranking: 7,
    type: 'frontier',
    strengths: ['Reasoning', 'Real-time', 'Agent'],
    release: '2026',
    multimodal: true,
  },
  grok_4_1_thinking: {
    id: 'grok-4.1-thinking',
    name: 'Grok 4.1 Thinking',
    provider: 'xAI',
    context: '1M',
    ranking: 8,
    type: 'frontier',
    strengths: ['Deep Thinking', 'Reasoning'],
    release: '2026',
    multimodal: true,
  },
  
  // DeepSeek
  deepseek_r2: {
    id: 'deepseek-r2',
    name: 'DeepSeek R2',
    provider: 'DeepSeek',
    context: '1M',
    ranking: 9,
    type: 'frontier',
    strengths: ['Reasoning', 'Coding', 'Open Source'],
    release: '2026',
    multimodal: false,
  },
  
  // Alibaba
  qwen_3_5_max: {
    id: 'qwen-3.5-max',
    name: 'Qwen 3.5 Max',
    provider: 'Alibaba',
    context: '1M',
    ranking: 10,
    type: 'frontier',
    strengths: ['Multimodal', 'Agent', 'Coding'],
    release: '2026',
    multimodal: true,
  },
};

// ============================================
// 2. PROFESSIONAL MODELS
// ============================================

export const PROFESSIONAL_MODELS = {
  // Anthropic Claude Series
  claude_sonnet_5: {
    id: 'claude-sonnet-5',
    name: 'Claude Sonnet 5',
    provider: 'Anthropic',
    context: '500K',
    ranking: 11,
    type: 'professional',
    strengths: ['Balanced', 'Coding', 'Analysis'],
    release: '2026',
    multimodal: true,
  },
  claude_sonnet_4_6: {
    id: 'claude-sonnet-4.6',
    name: 'Claude Sonnet 4.6',
    provider: 'Anthropic',
    context: '500K',
    ranking: 12,
    type: 'professional',
    strengths: ['Balanced', 'Coding'],
    release: '2026',
    multimodal: true,
  },
  claude_sonnet_4_5: {
    id: 'claude-sonnet-4.5',
    name: 'Claude Sonnet 4.5',
    provider: 'Anthropic',
    context: '500K',
    ranking: 13,
    type: 'professional',
    strengths: ['Balanced', 'Analysis'],
    release: '2026',
    multimodal: true,
  },
  
  // Google Gemini Series
  gemini_3_flash: {
    id: 'gemini-3-flash',
    name: 'Gemini 3 Flash',
    provider: 'Google',
    context: '2M',
    ranking: 14,
    type: 'professional',
    strengths: ['Fast', 'Multimodal'],
    release: '2026',
    multimodal: true,
  },
  gemini_3_5_flash: {
    id: 'gemini-3.5-flash',
    name: 'Gemini 3.5 Flash',
    provider: 'Google',
    context: '2M',
    ranking: 15,
    type: 'professional',
    strengths: ['Fast', 'Agent', 'Multimodal'],
    release: '2026',
    multimodal: true,
  },
  gemini_3_ultra: {
    id: 'gemini-3-ultra',
    name: 'Gemini 3 Ultra',
    provider: 'Google',
    context: '2M',
    ranking: 16,
    type: 'professional',
    strengths: ['High Performance', 'Multimodal'],
    release: '2026',
    multimodal: true,
  },
  
  // OpenAI GPT Series
  gpt_4_5: {
    id: 'gpt-4.5',
    name: 'GPT-4.5',
    provider: 'OpenAI',
    context: '200K',
    ranking: 17,
    type: 'professional',
    strengths: ['General', 'Reasoning', 'Coding'],
    release: '2026',
    multimodal: true,
  },
  gpt_4_turbo: {
    id: 'gpt-4-turbo',
    name: 'GPT-4 Turbo',
    provider: 'OpenAI',
    context: '128K',
    ranking: 18,
    type: 'professional',
    strengths: ['Fast', 'Vision'],
    release: '2024',
    multimodal: true,
  },
  gpt_4o: {
    id: 'gpt-4o',
    name: 'GPT-4o',
    provider: 'OpenAI',
    context: '128K',
    ranking: 19,
    type: 'professional',
    strengths: ['Multimodal', 'Fast'],
    release: '2024',
    multimodal: true,
  },
  gpt_4_1: {
    id: 'gpt-4.1',
    name: 'GPT-4.1',
    provider: 'OpenAI',
    context: '1M',
    ranking: 20,
    type: 'professional',
    strengths: ['Long Context', 'Coding'],
    release: '2025',
    multimodal: false,
  },
};

// ============================================
// 3. OPEN SOURCE MODELS
// ============================================

export const OPEN_SOURCE_MODELS = {
  // Meta Llama
  llama_4_maverick: {
    id: 'llama-4-maverick',
    name: 'Llama 4 Maverick',
    provider: 'Meta',
    context: '200K',
    ranking: 21,
    type: 'open_source',
    strengths: ['Open Source', 'Agent', 'Coding'],
    release: '2026',
    multimodal: true,
  },
  llama_4_scout: {
    id: 'llama-4-scout',
    name: 'Llama 4 Scout',
    provider: 'Meta',
    context: '1M',
    ranking: 22,
    type: 'open_source',
    strengths: ['Long Context', 'Efficient'],
    release: '2026',
    multimodal: true,
  },
  llama_3_3_70b: {
    id: 'llama-3.3-70b',
    name: 'Llama 3.3 70B',
    provider: 'Meta',
    context: '128K',
    ranking: 23,
    type: 'open_source',
    strengths: ['Open Source', 'Balanced'],
    release: '2024',
    multimodal: false,
  },
  
  // DeepSeek
  deepseek_v3: {
    id: 'deepseek-v3',
    name: 'DeepSeek V3',
    provider: 'DeepSeek',
    context: '64K',
    ranking: 24,
    type: 'open_source',
    strengths: ['Open Source', 'MoE', 'Efficient'],
    release: '2024',
    multimodal: false,
  },
  deepseek_r1: {
    id: 'deepseek-r1',
    name: 'DeepSeek R1',
    provider: 'DeepSeek',
    context: '64K',
    ranking: 25,
    type: 'open_source',
    strengths: ['Reasoning', 'Open Source'],
    release: '2025',
    multimodal: false,
  },
  deepseek_coder_v3: {
    id: 'deepseek-coder-v3',
    name: 'DeepSeek Coder V3',
    provider: 'DeepSeek',
    context: '64K',
    ranking: 26,
    type: 'open_source',
    strengths: ['Coding', 'Open Source'],
    release: '2025',
    multimodal: false,
  },
  
  // Mistral
  mistral_large_3_1: {
    id: 'mistral-large-3.1',
    name: 'Mistral Large 3.1',
    provider: 'Mistral',
    context: '128K',
    ranking: 27,
    type: 'open_source',
    strengths: ['Open Source', 'Reasoning'],
    release: '2025',
    multimodal: true,
  },
  mixtral_8x22b: {
    id: 'mixtral-8x22b',
    name: 'Mixtral 8x22B',
    provider: 'Mistral',
    context: '64K',
    ranking: 28,
    type: 'open_source',
    strengths: ['MoE', 'Open Source'],
    release: '2024',
    multimodal: false,
  },
  
  // Yi
  yi_1_5_34b: {
    id: 'yi-1.5-34b',
    name: 'Yi-1.5 34B',
    provider: '01.AI',
    context: '200K',
    ranking: 29,
    type: 'open_source',
    strengths: ['Open Source', 'Coding'],
    release: '2024',
    multimodal: false,
  },
  
  // Microsoft
  wizardlm_3: {
    id: 'wizardlm-3',
    name: 'WizardLM-3',
    provider: 'Microsoft',
    context: '128K',
    ranking: 30,
    type: 'open_source',
    strengths: ['Open Source', 'Instruction'],
    release: '2025',
    multimodal: false,
  },
};

// ============================================
// 4. ASIAN MODELS
// ============================================

export const ASIAN_MODELS = {
  // Chinese Models
  glm_5: {
    id: 'glm-5',
    name: 'GLM-5',
    provider: 'Zhipu/ByteDance',
    context: '1M',
    ranking: 31,
    type: 'asian',
    strengths: ['Multimodal', 'Agent'],
    release: '2026',
    multimodal: true,
  },
  qwen_2_5_coder: {
    id: 'qwen-2.5-coder',
    name: 'Qwen 2.5 Coder',
    provider: 'Alibaba',
    context: '128K',
    ranking: 32,
    type: 'asian',
    strengths: ['Coding', 'Open Source'],
    release: '2025',
    multimodal: false,
  },
  qwen_2_5_max: {
    id: 'qwen-2.5-max',
    name: 'Qwen 2.5 Max',
    provider: 'Alibaba',
    context: '128K',
    ranking: 33,
    type: 'asian',
    strengths: ['General', 'Agent'],
    release: '2025',
    multimodal: true,
  },
  minimax_m2_5: {
    id: 'minimax-m2.5',
    name: 'MiniMax M2.5',
    provider: 'MiniMax',
    context: '1M',
    ranking: 34,
    type: 'asian',
    strengths: ['Long Context', 'Multimodal'],
    release: '2026',
    multimodal: true,
  },
  kimi_k3: {
    id: 'kimi-k3',
    name: 'Kimi K3',
    provider: 'Moonshot',
    context: '2M',
    ranking: 35,
    type: 'asian',
    strengths: ['Long Context', 'Agent'],
    release: '2026',
    multimodal: true,
  },
  ernie_5_0: {
    id: 'ernie-5.0',
    name: 'ERNIE 5.0',
    provider: 'Baidu',
    context: '1M',
    ranking: 36,
    type: 'asian',
    strengths: ['Search', 'Multimodal'],
    release: '2026',
    multimodal: true,
  },
  doubao_seed_2: {
    id: 'doubao-seed-2',
    name: 'Doubao-Seed 2',
    provider: 'ByteDance',
    context: '200K',
    ranking: 37,
    type: 'asian',
    strengths: ['Efficient', 'Agent'],
    release: '2025',
    multimodal: true,
  },
  sparkdesk_4: {
    id: 'sparkdesk-4',
    name: 'SparkDesk 4',
    provider: 'iFlytek',
    context: '1M',
    ranking: 38,
    type: 'asian',
    strengths: ['Voice', 'Multimodal'],
    release: '2026',
    multimodal: true,
  },
  hunyuan_large: {
    id: 'hunyuan-large',
    name: 'Hunyuan-Large',
    provider: 'Tencent',
    context: '256K',
    ranking: 39,
    type: 'asian',
    strengths: ['General', 'Agent'],
    release: '2025',
    multimodal: true,
  },
  pangu_ultra: {
    id: 'pangu-ultra',
    name: 'PanGu-Ultra',
    provider: 'Huawei',
    context: '512K',
    ranking: 40,
    type: 'asian',
    strengths: ['Enterprise', 'Agent'],
    release: '2026',
    multimodal: true,
  },
};

// ============================================
// 5. MULTIMODAL MODELS
// ============================================

export const MULTIMODAL_MODELS = {
  // Video Generation
  sora_2_pro: {
    id: 'sora-2-pro',
    name: 'Sora 2 Pro',
    provider: 'OpenAI',
    context: 'N/A',
    ranking: 41,
    type: 'multimodal',
    subcategory: 'video',
    strengths: ['Video Generation', 'World Simulation'],
    release: '2026',
  },
  runway_gen_4: {
    id: 'runway-gen-4',
    name: 'Runway Gen-4',
    provider: 'Runway',
    context: 'N/A',
    ranking: 42,
    type: 'multimodal',
    subcategory: 'video',
    strengths: ['Video Generation', 'Editing'],
    release: '2026',
  },
  pika_2: {
    id: 'pika-2',
    name: 'Pika 2',
    provider: 'Pika',
    context: 'N/A',
    ranking: 43,
    type: 'multimodal',
    subcategory: 'video',
    strengths: ['Video Generation', 'Fast'],
    release: '2026',
  },
  
  // Image Generation
  midjourney_v7: {
    id: 'midjourney-v7',
    name: 'Midjourney v7',
    provider: 'Midjourney',
    context: 'N/A',
    ranking: 44,
    type: 'multimodal',
    subcategory: 'image',
    strengths: ['Artistic', 'High Quality'],
    release: '2026',
  },
  stable_diffusion_4: {
    id: 'stable-diffusion-4',
    name: 'Stable Diffusion 4',
    provider: 'Stability AI',
    context: 'N/A',
    ranking: 45,
    type: 'multimodal',
    subcategory: 'image',
    strengths: ['Open Source', 'Fast'],
    release: '2025',
  },
  flux_2_5_pro: {
    id: 'flux-2.5-pro',
    name: 'Flux 2.5 Pro',
    provider: 'BlackForest',
    context: 'N/A',
    ranking: 46,
    type: 'multimodal',
    subcategory: 'image',
    strengths: ['Quality', 'Commercial'],
    release: '2026',
  },
  imagen_3: {
    id: 'imagen-3',
    name: 'Imagen 3',
    provider: 'Google',
    context: 'N/A',
    ranking: 47,
    type: 'multimodal',
    subcategory: 'image',
    strengths: ['Quality', 'Google DeepMind'],
    release: '2025',
  },
  dalle_4: {
    id: 'dalle-4',
    name: 'DALL-E 4',
    provider: 'OpenAI',
    context: 'N/A',
    ranking: 48,
    type: 'multimodal',
    subcategory: 'image',
    strengths: ['Integration', 'Safety'],
    release: '2025',
  },
  
  // Audio
  whisper_v4: {
    id: 'whisper-v4',
    name: 'Whisper v4',
    provider: 'OpenAI',
    context: 'N/A',
    ranking: 49,
    type: 'multimodal',
    subcategory: 'audio',
    strengths: ['Transcription', 'Multilingual'],
    release: '2025',
  },
  elevenlabs_voice_v3: {
    id: 'elevenlabs-voice-v3',
    name: 'ElevenLabs Voice v3',
    provider: 'ElevenLabs',
    context: 'N/A',
    ranking: 50,
    type: 'multimodal',
    subcategory: 'audio',
    strengths: ['Voice Synthesis', 'Emotions'],
    release: '2026',
  },
};

// ============================================
// COMBINE ALL MODELS
// ============================================

export const ALL_TOP_MODELS = {
  frontier: FRONTIER_MODELS,
  professional: PROFESSIONAL_MODELS,
  openSource: OPEN_SOURCE_MODELS,
  asian: ASIAN_MODELS,
  multimodal: MULTIMODAL_MODELS,
};

export function getAllTopModels() {
  const all = [
    ...Object.values(FRONTIER_MODELS),
    ...Object.values(PROFESSIONAL_MODELS),
    ...Object.values(OPEN_SOURCE_MODELS),
    ...Object.values(ASIAN_MODELS),
    ...Object.values(MULTIMODAL_MODELS),
  ];
  return all.sort((a, b) => a.ranking - b.ranking);
}

export function getTotalModelsCount() {
  return Object.keys(FRONTIER_MODELS).length +
    Object.keys(PROFESSIONAL_MODELS).length +
    Object.keys(OPEN_SOURCE_MODELS).length +
    Object.keys(ASIAN_MODELS).length +
    Object.keys(MULTIMODAL_MODELS).length;
}
