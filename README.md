<details>
<summary>🇧🇷 <strong>Ler este Case Study em Português (PT-BR)</strong> — clique para expandir</summary>

<br />

## 🕊️ Legacy Journal `v0.1.0` — Cofre de Memórias & Legado (Case Study & Arquitetura)

Este repositório é o **showcase público de produto, arquitetura e engenharia** do **Legacy Journal (`v0.1.0`)** — uma plataforma pessoal para registrar momentos do dia em **vídeo, áudio, fotos e texto** para futuras gerações, construída com **Next.js, TypeScript, Tailwind CSS, Supabase (PostgreSQL + RLS), Expo Android (`.apk` + OTA), YouTube Data API (`unlisted`) e Google Drive API**.

🌐 **Página Interativa do Showcase (GitHub Pages):** https://murillodejesus.github.io/legacy-journal-showcase/

### O que há de mais recente na `v0.1.0`
- **🧭 Portal Web & Linha do Tempo (`web/`):** Interface inicial inspirada em acervos familiares com captura rápida (texto, áudio, vídeo e foto) e indicador de sequência estilo Duolingo.
- **🛡️ Supabase PostgreSQL + RLS (`supabase/schema.sql`):** 4 tabelas (`user_settings`, `journal_entries`, `legacy_contacts`, `heartbeat_logs`) com políticas estritas de Row Level Security.
- **💓 Prova de Vida em 2 Camadas (`/api/cron/heartbeat`):** Cron Job no Vercel que valida atividade recente na conta Google (Drive/YouTube) com fallback no próprio Journal, além de manter o banco gratuito sempre ativo.
- **📱 Estratégia Mobile Android + OTA:** Planejado para capturar em `.apk` nativo (Expo) com atualizações instantâneas via `eas update` e configurações dinâmicas na nuvem.

---

</details>

# 🕊️ Legacy Journal `v0.1.0` — Personal Legacy & Memory Vault (Architecture & Case Study)

![Version](https://img.shields.io/badge/version-v0.1.0-00f59b?style=for-the-badge&labelColor=0b1322)
![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs)
![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL%20%2B%20RLS-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)
![Expo](https://img.shields.io/badge/Android-Expo%20APK%20%2B%20OTA-1B1F23?style=for-the-badge&logo=expo)

Public product & engineering showcase for **Legacy Journal (`v0.1.0`)** — a personal digital legacy system engineered to capture daily **videos, voice notes, photos, and stories** for future generations with **zero cloud storage cost**, **Duolingo-style habit reminders**, and a **2-layer Dead Man's Switch**.

🌐 **Interactive Showcase (GitHub Pages):** https://murillodejesus.github.io/legacy-journal-showcase/

---

## ✨ Highlights (`v0.1.0`)

- **🎬 Zero-Storage-Cost Media Pipeline:** Videos route to **YouTube (`unlisted`)** for fast family streaming without account lock-in, while photos and voice notes go to **Google Drive** — keeping Supabase focused on metadata, timelines, and security.
- **🔥 Duolingo-Style Habit Reminders:** Configurable weekly check-ins (`reminder_days`, `current_streak_weeks`) keep the habit alive so your legacy actually grows over the years.
- **💓 2-Layer Dead Man's Switch:** Automated Vercel Cron checks recent Google account activity first, falls back to Journal `last_seen_at`, sends escalating life-check alerts, and unlocks a read-only Family Portal after inactivity.
- **🔄 Android APK + Cloud OTA Updates:** Designed for native Android `.apk` capture (background uploads + Android Share Sheet) paired with **Expo Updates (OTA)** and dynamic Supabase config so updates roll out without reinstalling APKs.

---

## 🏗️ System Architecture (`v0.1.0`)

```mermaid
flowchart TB
    Mobile["📱 Android App (Expo .apk + OTA)"] -->|"Voice / Video / Photo"| Vercel["▲ Vercel (Next.js API + Cron)"]
    Vercel -->|"Metadata, Streaks & RLS"| Supabase["🗄️ Supabase (PostgreSQL)"]
    Vercel -->|"Videos (unlisted)"| YouTube["▶️ YouTube Data API v3"]
    Vercel -->|"Photos & Audio"| Drive["☁️ Google Drive API v3"]
    Vercel -->|"Heartbeat Check (3x/wk)"| Switch["💓 2-Layer Dead Man's Switch"]
    Switch -->|"90 days inactive -> Read-Only Token"| Family["👨‍👩‍👧‍👦 Family Legacy Portal"]
```
