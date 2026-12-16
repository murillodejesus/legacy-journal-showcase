const copy = {
  en: {
    navFeatures: "Features",
    navArch: "Architecture",
    navRoadmap: "Roadmap",
    eyebrow: "VERSION 0.1.0 • PERSONAL MEMORY VAULT • ANDROID APK + VERCEL + SUPABASE",
    heroTitle: "A personal time capsule engineered for future generations",
    heroLead:
      "Legacy Journal turns daily voice notes, videos, photos, and reflections into an organized family timeline — combining zero-cost media storage (YouTube Unlisted + Google Drive), Duolingo-style habit reminders, and a 2-layer Dead Man's Switch.",
    m1: "Next.js Portal + Supabase RLS + Cron Heartbeat",
    m2: "YouTube Unlisted + Google Drive + Vercel Hobby",
    m3: "Google Activity Check + Journal Fallback + IAM",
    inspectArch: "Explore Architecture",
    viewRoadmap: "View Roadmap",
    previewBadge: "LIVE CONCEPT • v0.1.0",
    cardTitle: "How the Legacy Flow Works",
    step1: "<strong>Capture on Mobile:</strong> Record audio, video, or text from Android (.apk with OTA updates).",
    step2: "<strong>Zero-Cost Media:</strong> Videos upload as YouTube Unlisted; photos &amp; audio sync to Google Drive.",
    step3: "<strong>Duolingo Habit:</strong> 3x/week reminders &amp; streak counter keep memories flowing.",
    step4: "<strong>2-Layer Life Check:</strong> Cron checks Google activity + Journal heartbeat automatically.",
    step5: "<strong>Legacy Unlock:</strong> After 90 days of no response, family receives read-only portal access.",
    featTitle: "Core Engineering Pillars",
    featSub: "Built to stay maintainable for decades at $0/month without vendor lock-in.",
    f1Title: "📱 Native Android Capture + OTA",
    f1Body: "Planned Expo .apk enables background video uploads, Android Share Sheet integration, and instant cloud updates via Expo Updates without reinstalling APKs.",
    f2Title: "🎬 YouTube Unlisted + Drive",
    f2Body: "Avoids expensive cloud storage bills: videos stream smoothly inside the Family Portal via YouTube Unlisted while photos and audio live in Google Drive.",
    f3Title: "🔥 Duolingo-Style Streaks",
    f3Body: "Dynamic reminder schedules stored in Supabase nudge you 3x/week so you capture real everyday moments before they are forgotten.",
    f4Title: "💓 2-Layer Dead Man's Switch",
    f4Body: "Checks Google account activity first and Journal heartbeat second, escalating warnings at 30 days before unlocking read-only family access at 90 days.",
    archTitle: "Interactive Stack Explorer",
    archSub: "Click any layer to inspect how Legacy Journal separates capture, storage, and legacy delivery.",
    tabWeb: "Web Portal & Cron",
    tabDb: "Supabase + RLS",
    tabMedia: "YouTube & Drive",
    tabMobile: "Android APK + OTA",
    roadTitle: "Release Roadmap",
    rm1: "Next.js Web Portal skeleton, Supabase RLS schema, Cron Heartbeat & Bilingual Showcase.",
    rm2: "Supabase Auth + real timeline CRUD + Google OAuth (YouTube Unlisted & Drive uploads).",
    rm3: "Android .apk with Expo + OTA Updates, background uploads & Duolingo local notifications.",
    rm4: "Read-only Family Legacy Portal & automated legacy email dispatch."
  },
  pt: {
    navFeatures: "Recursos",
    navArch: "Arquitetura",
    navRoadmap: "Roadmap",
    eyebrow: "VERSÃO 0.1.0 • COFRE DE MEMÓRIAS PESSOAL • ANDROID APK + VERCEL + SUPABASE",
    heroTitle: "Uma cápsula do tempo pessoal pensada para futuras gerações",
    heroLead:
      "O Legacy Journal transforma áudios, vídeos, fotos e reflexões do dia a dia em uma linha do tempo familiar organizada — com armazenamento gratuito (YouTube Não Listado + Google Drive), lembretes estilo Duolingo e Prova de Vida em 2 camadas.",
    m1: "Portal Next.js + Supabase RLS + Cron de Prova de Vida",
    m2: "YouTube Não Listado + Google Drive + Vercel Hobby",
    m3: "Atividade Google + Fallback no Journal + Conta Inativa",
    inspectArch: "Explorar Arquitetura",
    viewRoadmap: "Ver Roadmap",
    previewBadge: "CONCEITO ATIVO • v0.1.0",
    cardTitle: "Como funciona o fluxo do Legado",
    step1: "<strong>Captura no Celular:</strong> Grave áudio, vídeo ou texto no Android (.apk com atualização OTA).",
    step2: "<strong>Mídia a Custo Zero:</strong> Vídeos sobem como Não Listados no YouTube; fotos e áudios vão para o Google Drive.",
    step3: "<strong>Hábito Duolingo:</strong> Lembretes 3x por semana e contador de sequência mantêm o diário vivo.",
    step4: "<strong>Prova de Vida (2 Camadas):</strong> Cron verifica atividade no Google + sinal no próprio Journal.",
    step5: "<strong>Liberação do Legado:</strong> Após 90 dias sem resposta, a família recebe acesso de leitura ao portal.",
    featTitle: "Pilares de Engenharia",
    featSub: "Projetado para rodar por décadas a custo zero e sem depender de storage caro.",
    f1Title: "📱 App Android Nativo + OTA",
    f1Body: "App em Expo (.apk) com upload em segundo plano, botão Compartilhar do Android e atualizações instantâneas pela nuvem via Expo Updates.",
    f2Title: "🎬 YouTube Não Listado + Drive",
    f2Body: "Elimina custos de storage: vídeos rodam no player do portal sem exigir login na sua conta Google, enquanto fotos e áudios ficam no Drive.",
    f3Title: "🔥 Sequência Estilo Duolingo",
    f3Body: "Regras dinâmicas salvas no Supabase lembram você 3x/semana de registrar momentos importantes antes que caiam no esquecimento.",
    f4Title: "💓 Prova de Vida em 2 Camadas",
    f4Body: "Verifica atividade recente na conta Google primeiro e no Journal como reserva, enviando alertas aos 30 dias antes de liberar o legado aos 90 dias.",
    archTitle: "Explorador Interativo da Arquitetura",
    archSub: "Clique em qualquer camada para ver como o sistema separa captura, mídia e entrega do legado.",
    tabWeb: "Portal Web & Cron",
    tabDb: "Supabase + RLS",
    tabMedia: "YouTube & Drive",
    tabMobile: "Android APK + OTA",
    roadTitle: "Roadmap de Evolução",
    rm1: "Esqueleto do Portal Next.js, schema Supabase RLS, Cron Heartbeat e Showcase Bilíngue.",
    rm2: "Login Supabase Auth + CRUD real + Google OAuth (upload YouTube Não Listado e Drive).",
    rm3: "App Android .apk com Expo + OTA Updates, upload em background e notificações estilo Duolingo.",
    rm4: "Portal de Legado somente leitura para familiares e disparo automático de e-mail."
  }
};

const layers = {
  en: {
    web: { title: "Vercel Next.js Portal & Cron Jobs", body: "Hosts the Family Legacy timeline, secure Google OAuth token handling, and /api/cron/heartbeat running 3x/week." },
    db: { title: "Supabase PostgreSQL + RLS", body: "Stores user_settings, journal_entries metadata, legacy_contacts, and heartbeat_logs protected by strict Row Level Security." },
    media: { title: "YouTube Unlisted + Google Drive", body: "Zero storage cost: videos use YouTube Data API v3 (unlisted) while photos and voice recordings live in Google Drive." },
    mobile: { title: "Android .apk (Expo + OTA Updates)", body: "Native capture with background uploads, local Duolingo-style reminders, and instant JavaScript updates via eas update." }
  },
  pt: {
    web: { title: "Portal Web Next.js & Cron Jobs (Vercel)", body: "Hospeda a linha do tempo do legado, o servidor seguro para OAuth do Google e a rota /api/cron/heartbeat rodando 3x por semana." },
    db: { title: "Supabase PostgreSQL + RLS", body: "Guarda configurações dinâmicas (user_settings), metadados das memórias, contatos de legado e logs de prova de vida com Row Level Security." },
    media: { title: "YouTube Não Listado + Google Drive", body: "Custo zero de storage: vídeos vão para o YouTube como Não Listados e fotos/áudios vão para uma pasta dedicada no Google Drive." },
    mobile: { title: "Android .apk (Expo + Atualizações OTA)", body: "Captura nativa no celular com upload em segundo plano, notificações estilo Duolingo e atualizações remotas via eas update sem reinstalar APK." }
  }
};

let currentLang = "en";
let currentLayer = "web";

function renderLayer() {
  const panel = document.getElementById("arch-panel");
  const data = layers[currentLang][currentLayer];
  panel.innerHTML = `<h3>${data.title}</h3><p>${data.body}</p>`;
}

function setLang(lang) {
  currentLang = lang;
  document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
  document.getElementById("lang-en").classList.toggle("active", lang === "en");
  document.getElementById("lang-pt").classList.toggle("active", lang === "pt");

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (copy[lang][key]) {
      el.innerHTML = copy[lang][key];
    }
  });
  renderLayer();
}

document.getElementById("lang-en").addEventListener("click", () => setLang("en"));
document.getElementById("lang-pt").addEventListener("click", () => setLang("pt"));

document.querySelectorAll(".arch-tab").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".arch-tab").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentLayer = btn.getAttribute("data-layer");
    renderLayer();
  });
});

if (new URLSearchParams(window.location.search).get("lang") === "pt") {
  setLang("pt");
} else {
  renderLayer();
}
