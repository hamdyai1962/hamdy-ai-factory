<div align="center">

#  Hamdy.ai Factory v4.0

### المصنع العربي الأول لبناء وكلاء الذكاء الاصطناعي رقم 1 عالمياً

[![Made in Egypt](https://img.shields.io/badge/Made%20in-Egypt%20-red)](https://github.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-100%25-blue)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

**ابنِ وكلاء ذكاء اصطناعي متخصصين في دقائق، بدون سطر كود واحد**

[العرض الحي](https://evolve-nexus-lab.lovable.app)  [التوثيق](#التوثيق)  [المساهمة](#المساهمة)

</div>

---

##  المميزات

| الميزة | الوصف |
|--------|-------|
|  **14+ نوع وكيل** | عام، باحث، مبرمج، محلل، كاتب، قانوني، طبي، مالي، مترجم، مصمم، مدير مشاريع، معلم، حكّاءة، ذاتي |
|  **RAG متقدم** | pgvector + بحث دلالي + بحث هجين (Vector + Full-Text) |
|  **Multi-Agent** | وكلاء يعملون معاً في سلاسل عمل (Workflows) |
|  **وكلاء ذاتية** | تنفيذ مهام معقدة تلقائياً بدون تدخل |
|  **أمان مؤسسي** | AES-256-GCM + JWT + RLS + Rate Limiting |
|  **تحليلات** | لوحة مراقبة حية + إحصائيات شاملة |
|  **صيانة ذاتية** | 7 وكلاء يصونون المصنع تلقائياً |
|  **نظام Plugins** | وسّع قدرات المصنع بإضافات |
|  **6 ثيمات** | داكن، زمردي، بنفسجي، قرمزي، ذهبي، فاتح |
|  **API عامة** | RESTful API مع توثيق تفاعلي |
|  **PWA** | يعمل كتطبيق على أي جهاز |
|  **عربي 100%** | واجهة RTL + وكلاء عربيين |

##  التقنيات

```
Frontend:  React 18 + TypeScript + Vite + Tailwind CSS + Radix UI
Backend:   Supabase (PostgreSQL + Auth + Realtime + Edge Functions + Storage)
AI:        OpenAI GPT-4 + Anthropic Claude + Google Gemini
Search:    pgvector (1536d) + HNSW Index + Arabic Full-Text
Charts:    Recharts
Animation: Framer Motion
```

##  البدء السريع

### المتطلبات
- Node.js 18+
- حساب [Supabase](https://supabase.com)
- مفتاح API من [OpenAI](https://platform.openai.com)

### التثبيت

```bash
git clone https://github.com/YOUR_USERNAME/hamdy-ai-factory.git
cd hamdy-ai-factory
npm install
cp .env.example .env
# عدّل .env بمفاتيحك
npm run dev
```

### إعداد قاعدة البيانات
1. أنشئ مشروع جديد في [Supabase Dashboard](https://app.supabase.com)
2. افتح SQL Editor
3. انسخ محتوى `supabase/migrations/001_complete_schema.sql`
4. اضغط Run

### Edge Functions
```bash
supabase functions deploy ai-chat
supabase functions deploy system-health
supabase functions deploy public-api
```

##  هيكل المشروع

```
hamdy-ai-factory/
 src/
    pages/              # 16 صفحة
    components/
       layout/         # Sidebar + DashboardLayout
       chat/           # مكونات المحادثة
       agents/         # مكونات الوكلاء
       shared/         # مكونات مشتركة
       ui/             # shadcn/ui
    hooks/              # Custom hooks
    lib/                # مساعدات
    context/            # Auth + Theme
    types/              # TypeScript types
    integrations/       # Supabase client
 supabase/
    functions/          # Edge Functions (Deno)
    migrations/         # SQL migrations
 public/                 # Static assets
```

##  قاعدة البيانات (23 جدول)

`profiles`  `user_roles`  `custom_agents`  `conversations`  `chat_messages`  `api_keys`  `agent_knowledge_base`  `document_chunks`  `agent_workflows`  `agent_analytics`  `system_logs`  `agent_memory`  `scheduled_tasks`  `marketplace_agents`  `agent_ratings`  `rate_limits`  `notifications`  `webhooks`  `plugins`  `user_credits`  `maintenance_reports`  `agent_templates`  `prompt_templates`

##  الأمان

-  Row Level Security (RLS) على كل الجداول
-  تشفير AES-256-GCM لمفاتيح API
-  JWT Authentication
-  Rate Limiting لكل endpoint
-  Input Validation (Zod)
-  CORS Headers

##  الرخصة

MIT License  مفتوح المصدر بالكامل

##  المساهمة

المساهمات مرحب بها! افتح Issue أو Pull Request.

---

<div align="center">

**صُنع في مصر  بحب**

 2026 Hamdy.ai  النسخة العالمية v4.0

</div>
