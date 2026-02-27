-- 
--   Hamdy.ai Factory  قاعدة البيانات الكاملة (23 جدول)     
--   انسخ هذا الملف بالكامل  Supabase SQL Editor  Run     
-- 

-- الإضافات
CREATE EXTENSION IF NOT EXISTS vector;
CREATE EXTENSION IF NOT EXISTS pg_trgm;

-- دالة مساعدة
CREATE OR REPLACE FUNCTION update_ts() RETURNS TRIGGER AS $$
BEGIN NEW.updated_at = now(); RETURN NEW; END; $$ LANGUAGE plpgsql;

--  1. الملفات الشخصية 
CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username TEXT UNIQUE, full_name TEXT, avatar_url TEXT, bio TEXT,
  preferences JSONB DEFAULT '{}', onboarding_completed BOOLEAN DEFAULT false,
  onboarding_step INT DEFAULT 0, tour_completed BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now(), updated_at TIMESTAMPTZ DEFAULT now()
);

--  2. أدوار المستخدمين 
CREATE TABLE IF NOT EXISTS user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  role TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('admin','moderator','user')),
  created_at TIMESTAMPTZ DEFAULT now()
);

--  3. الوكلاء 
CREATE TABLE IF NOT EXISTS custom_agents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL, description TEXT DEFAULT '', icon TEXT DEFAULT '',
  capabilities TEXT[] DEFAULT '{}', category TEXT DEFAULT 'custom',
  system_prompt TEXT, default_model TEXT DEFAULT 'gpt-4',
  temperature NUMERIC(3,2) DEFAULT 0.7,
  filter_level INT DEFAULT 3 CHECK (filter_level >= 0 AND filter_level <= 5),
  tools TEXT[] DEFAULT '{}', is_public BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now(), updated_at TIMESTAMPTZ DEFAULT now()
);
CREATE TRIGGER agents_ts BEFORE UPDATE ON custom_agents FOR EACH ROW EXECUTE FUNCTION update_ts();

--  4. المحادثات 
CREATE TABLE IF NOT EXISTS conversations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  agent_id UUID REFERENCES custom_agents(id) ON DELETE SET NULL,
  agent_name TEXT NOT NULL, title TEXT, summary TEXT, last_message TEXT,
  is_pinned BOOLEAN DEFAULT false, is_archived BOOLEAN DEFAULT false,
  folder_id UUID, tags TEXT[] DEFAULT '{}',
  message_count INT DEFAULT 0, total_tokens INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now(), updated_at TIMESTAMPTZ DEFAULT now()
);
CREATE INDEX idx_conv_user ON conversations(user_id, updated_at DESC);
CREATE TRIGGER conv_ts BEFORE UPDATE ON conversations FOR EACH ROW EXECUTE FUNCTION update_ts();

--  5. الرسائل 
CREATE TABLE IF NOT EXISTS chat_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  conversation_id UUID NOT NULL REFERENCES conversations(id) ON DELETE CASCADE,
  role TEXT NOT NULL CHECK (role IN ('user','assistant','system')),
  content TEXT NOT NULL, agent_type TEXT DEFAULT 'general',
  message_type TEXT DEFAULT 'text', attachments JSONB DEFAULT '[]',
  metadata JSONB DEFAULT '{}', parent_message_id UUID REFERENCES chat_messages(id),
  branch_id UUID, is_branch_start BOOLEAN DEFAULT false,
  tokens_used INT DEFAULT 0, created_at TIMESTAMPTZ DEFAULT now()
);
CREATE INDEX idx_msg_conv ON chat_messages(conversation_id, created_at);

--  6. مفاتيح API (مشفرة AES-256) 
CREATE TABLE IF NOT EXISTS api_keys (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  provider TEXT NOT NULL, key_name TEXT NOT NULL,
  encrypted_key TEXT NOT NULL, iv TEXT, auth_tag TEXT,
  is_active BOOLEAN DEFAULT true, last_used_at TIMESTAMPTZ,
  expires_at TIMESTAMPTZ, usage_count INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now(), updated_at TIMESTAMPTZ DEFAULT now()
);

--  7. قاعدة المعرفة 
CREATE TABLE IF NOT EXISTS agent_knowledge_base (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  agent_id UUID REFERENCES custom_agents(id) ON DELETE CASCADE,
  file_name TEXT NOT NULL, file_type TEXT NOT NULL, file_url TEXT NOT NULL,
  extracted_text TEXT, file_size INT DEFAULT 0,
  processing_status TEXT DEFAULT 'pending', chunks_count INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

--  8. Document Chunks (RAG + Vector) 
CREATE TABLE IF NOT EXISTS document_chunks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  knowledge_base_id UUID REFERENCES agent_knowledge_base(id) ON DELETE CASCADE,
  agent_id UUID REFERENCES custom_agents(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id),
  chunk_index INT NOT NULL, chunk_text TEXT NOT NULL,
  chunk_tokens INT DEFAULT 0, embedding vector(1536),
  metadata JSONB DEFAULT '{}',
  text_search tsvector GENERATED ALWAYS AS (to_tsvector('arabic', chunk_text)) STORED,
  created_at TIMESTAMPTZ DEFAULT now()
);
CREATE INDEX idx_chunks_vec ON document_chunks USING hnsw (embedding vector_cosine_ops);
CREATE INDEX idx_chunks_txt ON document_chunks USING gin(text_search);

--  9. Workflows 
CREATE TABLE IF NOT EXISTS agent_workflows (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL, description TEXT DEFAULT '', steps JSONB DEFAULT '[]',
  workflow_type TEXT DEFAULT 'sequential', is_template BOOLEAN DEFAULT false,
  run_count INT DEFAULT 0, created_at TIMESTAMPTZ DEFAULT now(), updated_at TIMESTAMPTZ DEFAULT now()
);

--  10. التحليلات 
CREATE TABLE IF NOT EXISTS agent_analytics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID, agent_id UUID, event_type TEXT NOT NULL,
  event_data JSONB DEFAULT '{}', timestamp TIMESTAMPTZ DEFAULT now()
);

--  11. سجل النظام 
CREATE TABLE IF NOT EXISTS system_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  log_type TEXT DEFAULT 'info', source TEXT DEFAULT 'system',
  agent_id UUID, message TEXT NOT NULL, details JSONB DEFAULT '{}',
  resolved BOOLEAN DEFAULT false, created_at TIMESTAMPTZ DEFAULT now()
);

--  12. ذاكرة الوكيل 
CREATE TABLE IF NOT EXISTS agent_memory (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id),
  agent_id UUID REFERENCES custom_agents(id) ON DELETE CASCADE,
  memory_type TEXT DEFAULT 'fact', content TEXT NOT NULL,
  importance INT DEFAULT 5 CHECK (importance >= 1 AND importance <= 10),
  created_at TIMESTAMPTZ DEFAULT now(), updated_at TIMESTAMPTZ DEFAULT now()
);

--  13. المهام المجدولة 
CREATE TABLE IF NOT EXISTS scheduled_tasks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL, description TEXT, agent_id UUID REFERENCES custom_agents(id),
  schedule_type TEXT NOT NULL, schedule_value TEXT NOT NULL,
  task_config JSONB DEFAULT '{}', is_active BOOLEAN DEFAULT true,
  last_run_at TIMESTAMPTZ, next_run_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now()
);

--  14. سوق الوكلاء 
CREATE TABLE IF NOT EXISTS marketplace_agents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL, description TEXT NOT NULL, icon TEXT DEFAULT '',
  category TEXT NOT NULL, tags TEXT[] DEFAULT '{}',
  creator_name TEXT, downloads INT DEFAULT 0,
  rating NUMERIC(3,2) DEFAULT 0, ratings_count INT DEFAULT 0,
  is_featured BOOLEAN DEFAULT false, created_at TIMESTAMPTZ DEFAULT now()
);

--  15. التقييمات 
CREATE TABLE IF NOT EXISTS agent_ratings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  agent_id UUID, rating INT CHECK (rating >= 1 AND rating <= 5),
  comment TEXT, rated_by UUID REFERENCES auth.users(id), created_at TIMESTAMPTZ DEFAULT now()
);

--  16. Rate Limits 
CREATE TABLE IF NOT EXISTS rate_limits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL, endpoint TEXT NOT NULL,
  request_count INT DEFAULT 1, window_start TIMESTAMPTZ DEFAULT now()
);

--  17. الإشعارات (Realtime) 
CREATE TABLE IF NOT EXISTS notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id),
  title TEXT NOT NULL, body TEXT NOT NULL,
  type TEXT DEFAULT 'info', category TEXT DEFAULT 'system',
  metadata JSONB DEFAULT '{}', read BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now()
);

--  18. Webhooks 
CREATE TABLE IF NOT EXISTS webhooks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id),
  name TEXT NOT NULL, url TEXT NOT NULL, secret TEXT NOT NULL,
  events TEXT[] NOT NULL, is_active BOOLEAN DEFAULT true,
  failure_count INT DEFAULT 0, created_at TIMESTAMPTZ DEFAULT now()
);

--  19. Plugins 
CREATE TABLE IF NOT EXISTS plugins (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL, slug TEXT UNIQUE NOT NULL, description TEXT NOT NULL,
  version TEXT DEFAULT '1.0.0', author_id UUID REFERENCES auth.users(id),
  icon TEXT DEFAULT '', category TEXT NOT NULL,
  is_official BOOLEAN DEFAULT false, is_public BOOLEAN DEFAULT false,
  downloads INT DEFAULT 0, rating NUMERIC(3,2) DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

--  20. Credits 
CREATE TABLE IF NOT EXISTS user_credits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID UNIQUE REFERENCES auth.users(id),
  credits_balance INT DEFAULT 100, plan TEXT DEFAULT 'free',
  created_at TIMESTAMPTZ DEFAULT now()
);

--  21. صيانة المصنع 
CREATE TABLE IF NOT EXISTS maintenance_reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  agent_role TEXT NOT NULL, report_type TEXT NOT NULL,
  severity TEXT DEFAULT 'info', title TEXT NOT NULL, description TEXT NOT NULL,
  findings JSONB DEFAULT '[]', recommendations JSONB DEFAULT '[]',
  status TEXT DEFAULT 'open', created_at TIMESTAMPTZ DEFAULT now()
);

--  22. قوالب الوكلاء 
CREATE TABLE IF NOT EXISTS agent_templates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL, description TEXT NOT NULL, icon TEXT NOT NULL,
  category TEXT NOT NULL, template_data JSONB NOT NULL,
  suggested_questions TEXT[] DEFAULT '{}', tags TEXT[] DEFAULT '{}',
  install_count INT DEFAULT 0, is_featured BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now()
);

--  23. Prompt Templates 
CREATE TABLE IF NOT EXISTS prompt_templates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id), name TEXT NOT NULL,
  category TEXT DEFAULT 'custom', template_text TEXT NOT NULL,
  variables JSONB DEFAULT '[]', tags TEXT[] DEFAULT '{}',
  is_public BOOLEAN DEFAULT false, usage_count INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

--  Realtime 
ALTER PUBLICATION supabase_realtime ADD TABLE conversations;
ALTER PUBLICATION supabase_realtime ADD TABLE chat_messages;
ALTER PUBLICATION supabase_realtime ADD TABLE notifications;

--  Trigger: مستخدم جديد 
CREATE OR REPLACE FUNCTION handle_new_user() RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id, full_name) VALUES (NEW.id, NEW.raw_user_meta_data->>'full_name');
  INSERT INTO user_roles (user_id, role) VALUES (NEW.id, 'user');
  INSERT INTO user_credits (user_id) VALUES (NEW.id);
  RETURN NEW;
END; $$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users FOR EACH ROW EXECUTE FUNCTION handle_new_user();

--  دالة البحث الدلالي (RAG) 
CREATE OR REPLACE FUNCTION match_documents(
  query_embedding vector(1536), p_agent_id uuid, p_user_id uuid,
  match_threshold float DEFAULT 0.7, match_count int DEFAULT 5
) RETURNS TABLE (id uuid, chunk_text text, similarity float) LANGUAGE sql STABLE AS $$
  SELECT dc.id, dc.chunk_text, 1-(dc.embedding <=> query_embedding) AS similarity
  FROM document_chunks dc
  WHERE dc.agent_id=p_agent_id AND dc.user_id=p_user_id
    AND 1-(dc.embedding <=> query_embedding) > match_threshold
  ORDER BY dc.embedding <=> query_embedding LIMIT match_count;
$$;

--  RLS 
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE custom_agents ENABLE ROW LEVEL SECURITY;
ALTER TABLE conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE chat_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE api_keys ENABLE ROW LEVEL SECURITY;
ALTER TABLE agent_knowledge_base ENABLE ROW LEVEL SECURITY;
ALTER TABLE document_chunks ENABLE ROW LEVEL SECURITY;
ALTER TABLE agent_workflows ENABLE ROW LEVEL SECURITY;
ALTER TABLE agent_memory ENABLE ROW LEVEL SECURITY;
ALTER TABLE scheduled_tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE webhooks ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_credits ENABLE ROW LEVEL SECURITY;
ALTER TABLE prompt_templates ENABLE ROW LEVEL SECURITY;

CREATE POLICY "own" ON profiles FOR SELECT USING (true);
CREATE POLICY "own_update" ON profiles FOR UPDATE USING (auth.uid()=id);
CREATE POLICY "own" ON custom_agents FOR ALL USING (auth.uid()=user_id);
CREATE POLICY "own" ON conversations FOR ALL USING (auth.uid()=user_id);
CREATE POLICY "own" ON chat_messages FOR ALL USING (EXISTS(SELECT 1 FROM conversations WHERE id=conversation_id AND user_id=auth.uid()));
CREATE POLICY "own" ON api_keys FOR ALL USING (auth.uid()=user_id);
CREATE POLICY "own" ON agent_knowledge_base FOR ALL USING (auth.uid()=user_id);
CREATE POLICY "own" ON document_chunks FOR ALL USING (auth.uid()=user_id);
CREATE POLICY "own" ON agent_workflows FOR ALL USING (auth.uid()=user_id);
CREATE POLICY "own" ON agent_memory FOR ALL USING (auth.uid()=user_id);
CREATE POLICY "own" ON scheduled_tasks FOR ALL USING (auth.uid()=user_id);
CREATE POLICY "own" ON notifications FOR ALL USING (auth.uid()=user_id);
CREATE POLICY "own" ON webhooks FOR ALL USING (auth.uid()=user_id);
CREATE POLICY "own" ON user_credits FOR ALL USING (auth.uid()=user_id);
CREATE POLICY "own" ON prompt_templates FOR ALL USING (auth.uid()=user_id OR is_public);
CREATE POLICY "public_read" ON marketplace_agents FOR SELECT USING (true);
CREATE POLICY "public_read" ON agent_templates FOR SELECT USING (true);
CREATE POLICY "public_read" ON plugins FOR SELECT USING (is_public OR author_id=auth.uid());

--  تم! 23 جدول + RLS + Triggers + Functions
