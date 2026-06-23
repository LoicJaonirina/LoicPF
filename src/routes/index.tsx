import { createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense, type ReactElement } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Github, ArrowUpRight, Sparkles } from "lucide-react";

// Lazy load des composants 3D
const Scene3D = lazy(() => import("@/components/Scene3D"));
const SkillOrb = lazy(() => import("@/components/SkillOrb"));

// --- Logos SVG inline pour chaque skill ---
const SkillLogos: Record<string, ReactElement> = {
  Python: (
    <svg viewBox="0 0 128 128" className="w-12 h-12">
      <linearGradient id="py-a" x1="70.252" y1="1237.476" x2="170.659" y2="1151.089" gradientUnits="userSpaceOnUse" gradientTransform="matrix(.563 0 0 -.568 -29.215 707.817)">
        <stop offset="0" stopColor="#5A9FD4"/><stop offset="1" stopColor="#306998"/>
      </linearGradient>
      <linearGradient id="py-b" x1="209.474" y1="1098.811" x2="173.62" y2="1149.537" gradientUnits="userSpaceOnUse" gradientTransform="matrix(.563 0 0 -.568 -29.215 707.817)">
        <stop offset="0" stopColor="#FFD43B"/><stop offset="1" stopColor="#FFE873"/>
      </linearGradient>
      <path fill="url(#py-a)" d="M63.391 1.988c-4.222.02-8.252.379-11.8 1.007-10.45 1.846-12.346 5.71-12.346 12.837v9.411h24.693v3.137H29.977c-7.176 0-13.46 4.313-15.426 12.521-2.268 9.405-2.368 15.275 0 25.096 1.755 7.311 5.947 12.519 13.124 12.519h8.491V67.234c0-8.151 7.051-15.34 15.426-15.34h24.665c6.866 0 12.346-5.654 12.346-12.548V15.833c0-6.693-5.646-11.72-12.346-12.837-4.244-.706-8.645-1.027-12.866-1.008zM50.037 9.557c2.55 0 4.634 2.117 4.634 4.721 0 2.593-2.083 4.69-4.634 4.69-2.56 0-4.633-2.097-4.633-4.69-.001-2.604 2.073-4.721 4.633-4.721z"/>
      <path fill="url(#py-b)" d="M91.682 28.38v10.966c0 8.5-7.208 15.655-15.426 15.655H51.591c-6.756 0-12.346 5.783-12.346 12.549v23.515c0 6.691 5.818 10.628 12.346 12.547 7.816 2.297 15.312 2.713 24.665 0 6.216-1.801 12.346-5.423 12.346-12.547v-9.412H63.938v-3.138h37.012c7.176 0 9.852-5.005 12.348-12.519 2.578-7.735 2.467-15.174 0-25.096-1.774-7.145-5.161-12.521-12.348-12.521h-9.268zM77.809 87.927c2.561 0 4.634 2.097 4.634 4.692 0 2.602-2.074 4.719-4.634 4.719-2.55 0-4.633-2.117-4.633-4.719 0-2.595 2.083-4.692 4.633-4.692z"/>
    </svg>
  ),
  Java: (
    <svg viewBox="0 0 128 128" className="w-12 h-12">
      <path fill="#EA2D2E" d="M47.617 98.12s-4.767 2.774 3.397 3.71c9.892 1.13 14.947.968 25.845-1.092 0 0 2.871 1.795 6.873 3.351-24.439 10.47-55.308-.607-36.115-5.969zM44.629 84.455s-5.348 3.959 2.823 4.805c10.567 1.091 18.91 1.18 33.354-1.6 0 0 1.993 2.025 5.132 3.131-29.542 8.64-62.446.68-41.309-6.336z"/>
      <path fill="#EA2D2E" d="M69.802 61.271c6.025 6.935-1.58 13.17-1.58 13.17s15.289-7.891 8.269-17.777c-6.559-9.215-11.587-13.792 15.635-29.58 0 .001-42.731 10.67-22.324 34.187z"/>
      <path fill="#EA2D2E" d="M102.123 108.229s3.529 2.91-3.888 5.159c-14.102 4.272-58.706 5.56-71.094.171-4.451-1.938 3.899-4.625 6.526-5.192 2.739-.593 4.303-.485 4.303-.485-4.953-3.487-32.013 6.85-13.743 9.815 49.821 8.076 90.817-3.637 77.896-9.468zM49.912 70.294s-22.686 5.389-8.033 7.348c6.188.828 18.518.638 30.011-.326 9.386-.784 18.801-2.456 18.801-2.456s-3.308 1.419-5.704 3.053c-23.042 6.061-67.544 3.238-54.731-2.958 10.832-5.239 19.656-4.661 19.656-4.661zM90.609 93.041c23.421-12.167 12.591-23.86 5.032-22.285-1.848.385-2.677.72-2.677.72s.688-1.079 2-1.543c14.953-5.255 26.451 15.503-4.823 23.725 0-.002.359-.327.468-.617z"/>
      <path fill="#EA2D2E" d="M76.491 1.587S89.459 14.563 64.772 30.832c-20.307 13.011-4.641 20.439-.007 28.902-9.614-8.672-16.662-16.3-11.934-23.415C59.496 25.247 79.557 20.608 76.491 1.587z"/>
      <path fill="#EA2D2E" d="M52.214 126.021c22.476 1.437 57-.8 57.817-11.436 0 0-1.571 4.032-18.577 7.231-19.186 3.612-42.854 3.191-56.887.874 0 .001 2.875 2.381 17.647 3.331z"/>
    </svg>
  ),
  "Node.js": (
    <svg viewBox="0 0 128 128" className="w-12 h-12">
      <path fill="#83CD29" d="M112.771 30.334L68.148 4.963c-2.465-1.428-6.37-1.428-8.836 0L14.89 30.334C12.373 31.801 10 35.805 10 38.727v50.573c0 2.921 2.373 6.925 4.89 8.393l44.623 25.371c2.465 1.428 6.37 1.428 8.836 0l44.623-25.371c2.518-1.469 4.89-5.472 4.89-8.393V38.727c-.001-2.922-2.373-6.926-4.891-8.393z"/>
      <path fill="#404137" d="M64.557 21.991L42.107 34.891l22.449 12.9 22.45-12.9z"/>
      <path fill="#404137" d="M41.601 66.701v25.8l22.451 12.9V79.601z"/>
      <path fill="#fff" d="M86.507 66.701L64.057 79.601v25.8l22.45-12.9z"/>
      <path fill="#fff" d="M64.057 47.791L41.601 34.891v25.81l22.456 12.9z"/>
      <path fill="#404137" d="M86.507 60.701V34.891L64.057 47.791v25.81z"/>
    </svg>
  ),
  "JS / HTML / CSS": (
    <svg viewBox="0 0 128 128" className="w-12 h-12">
      <path fill="#F0DB4F" d="M1.408 1.408h125.184v125.185H1.408z"/>
      <path fill="#323330" d="M116.347 96.736c-.917-5.711-4.641-10.508-15.672-14.981-3.832-1.761-8.104-3.022-9.377-5.926-.452-1.69-.512-2.642-.226-3.665.821-3.32 4.784-4.355 7.925-3.403 2.023.678 3.938 2.237 5.093 4.724 5.402-3.498 5.391-3.475 9.163-5.879-1.381-2.141-2.118-3.129-3.022-4.045-3.249-3.629-7.676-5.498-14.756-5.355l-3.688.477c-3.534.893-6.902 2.748-8.877 5.235-5.926 6.724-4.236 18.492 2.975 23.335 7.104 5.332 17.54 6.545 18.873 11.531 1.297 6.104-4.486 8.08-10.234 7.378-4.236-.881-6.592-3.034-9.139-6.949-4.688 2.713-4.688 2.713-9.508 5.485 1.143 2.499 2.344 3.63 4.26 5.795 9.068 9.198 31.76 8.746 35.83-5.176.165-.478 1.261-3.666.38-8.581zM69.462 58.943H57.753l-.048 30.272c0 6.438.333 12.34-.714 14.149-1.713 3.558-6.152 3.117-8.175 2.427-2.059-1.012-3.106-2.451-4.319-4.485-.333-.584-.583-1.036-.667-1.071l-9.52 5.83c1.583 3.249 3.915 6.069 6.902 7.901 4.462 2.678 10.459 3.499 16.731 2.059 4.082-1.189 7.604-3.652 9.448-7.401 2.666-4.915 2.094-10.864 2.07-17.444.06-10.735.001-21.468.001-32.237z"/>
    </svg>
  ),
  "SQL & NoSQL": (
    <svg viewBox="0 0 128 128" className="w-12 h-12">
      <path fill="#00618A" d="M116 64c0 28.719-23.281 52-52 52S12 92.719 12 64 35.281 12 64 12s52 23.281 52 52z"/>
      <path fill="#fff" d="M83.3 62.1c-.7-4.5-4.1-7.1-4.1-7.1-7.6-5.8-19.3-5.7-19.3-5.7-12.1 0-17.3 4.7-17.3 4.7-6.9 5.8-5.8 15.3-5.8 15.3.1 1.3.3 2.5.6 3.6h-3.5v3.2h4.3c2.3 5.2 7.5 8.5 13.8 9.9-1.4.9-2.1 2.7-2.1 4.3v4.3H67v-4.3c0-1.7-.6-3.4-2.1-4.3 6.1-1.3 11.4-4.7 13.8-9.9h4.3v-3.2h-3.5c.2-1.1.4-2.5.5-3.9-.1-.3-.7-6.9-.7-6.9zm-33.4 9.1c-.1-.5-.1-1-.1-1.5 0-7.8 6.4-14.2 14.2-14.2s14.2 6.4 14.2 14.2c0 .5 0 1-.1 1.5H49.9zm14.1 14c-7.2 0-13.1-4.6-14.8-10.8h29.6c-1.7 6.2-7.6 10.8-14.8 10.8z"/>
    </svg>
  ),
  "Big Data / BigQuery": (
    <svg viewBox="0 0 128 128" className="w-12 h-12">
      <path fill="#4285F4" d="M64 8C33.6 8 8 33.6 8 64s25.6 56 56 56 56-25.6 56-56S94.4 8 64 8zm0 8c13.1 0 25 4.7 34.2 12.5L20.5 98.2C12.7 89 8 77.1 8 64c0-30.9 25.1-56 56-56zm0 96c-13.1 0-25-4.7-34.2-12.5l77.7-69.7C115.3 39 120 50.9 120 64c0 30.9-25.1 48-56 48z"/>
      <path fill="#34A853" d="M88 60H72V44h-8v16H48v8h16v16h8V68h16z"/>
    </svg>
  ),
  "Prompt Engineering": (
    <svg viewBox="0 0 128 128" className="w-12 h-12">
      <defs>
        <linearGradient id="ai-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#34d399"/><stop offset="100%" stopColor="#059669"/>
        </linearGradient>
      </defs>
      <circle cx="64" cy="64" r="56" fill="url(#ai-grad)"/>
      <path fill="#fff" d="M64 28c-3.3 0-6 2.7-6 6s2.7 6 6 6 6-2.7 6-6-2.7-6-6-6zM40 52c-3.3 0-6 2.7-6 6s2.7 6 6 6 6-2.7 6-6-2.7-6-6-6zm48 0c-3.3 0-6 2.7-6 6s2.7 6 6 6 6-2.7 6-6-2.7-6-6-6zM64 76c-3.3 0-6 2.7-6 6s2.7 6 6 6 6-2.7 6-6-2.7-6-6-6z"/>
      <line x1="64" y1="40" x2="46" y2="52" stroke="#fff" strokeWidth="3"/>
      <line x1="64" y1="40" x2="82" y2="52" stroke="#fff" strokeWidth="3"/>
      <line x1="46" y1="64" x2="64" y2="76" stroke="#fff" strokeWidth="3"/>
      <line x1="82" y1="64" x2="64" y2="76" stroke="#fff" strokeWidth="3"/>
      <line x1="46" y1="58" x2="82" y2="58" stroke="#fff" strokeWidth="3" strokeDasharray="4 4"/>
      <text x="64" y="63" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="bold">AI</text>
    </svg>
  ),
  "Excel avancé": (
    <svg viewBox="0 0 128 128" className="w-12 h-12">
      <rect width="128" height="128" rx="16" fill="#217346"/>
      <path fill="#fff" d="M73 26H38a4 4 0 00-4 4v68a4 4 0 004 4h52a4 4 0 004-4V53L73 26z"/>
      <path fill="#185C37" d="M73 26l17 27H73V26z"/>
      <path fill="#107C41" d="M22 50h52v36H22z"/>
      <text x="27" y="66" fill="#fff" fontSize="11" fontWeight="bold">X</text>
      <text x="27" y="80" fill="#fff" fontSize="8">LSX</text>
      <path fill="#fff" d="M38 58l8 10-8 10h6l5-7 5 7h6l-8-10 8-10h-6l-5 7-5-7z" transform="translate(2 -2)"/>
    </svg>
  ),
};

// --- Données ---
const projects = [
  {
    name: "SERA",
    tag: "Service Rapide",
    desc: "Plateforme de mise en relation entre employeurs et employés avec un fil social complet : publications, réactions, commentaires, messagerie.",
    color: "#22d3ee",
    tech: ["Backend", "DB Relationnelle", "Realtime"],
  },
  {
    name: "BIOSCAN Mada",
    tag: "Mobile · IA",
    desc: "Application mobile de reconnaissance végétale dédiée aux plantes endémiques de Madagascar. Diagnostic, bienfaits et conseils de préservation.",
    color: "#a3e635",
    tech: ["IA", "Vision", "Mobile"],
  },
  {
    name: "FACE ID",
    tag: "Web & Mobile",
    desc: "Système de reconnaissance faciale adaptable aux établissements à fort flux de personnes — accès, présence, sécurité.",
    color: "#e879f9",
    tech: ["IA", "Reconnaissance", "Temps réel"],
  },
];

const skills = [
  { label: "Python", color: "#22d3ee" },
  { label: "Java", color: "#fbbf24" },
  { label: "Node.js", color: "#a3e635" },
  { label: "JS / HTML / CSS", color: "#e879f9" },
  { label: "SQL & NoSQL", color: "#60a5fa" },
  { label: "Big Data / BigQuery", color: "#f472b6" },
  { label: "Prompt Engineering", color: "#34d399" },
  { label: "Excel avancé", color: "#fb923c" },
];

const experiences = [
  {
    period: "Nov. 2024 — Jan. 2026",
    role: "Community Manager",
    org: "DA Agency · France",
    points: [
      "+40% d'engagement en 3 mois sur Instagram & Tinder",
      "Stratégie de contenu ciblé et collaborations modèles",
      "Analytics via Meta Business Suite & Flame Bot",
    ],
  },
  {
    period: "2021 — 2025",
    role: "Développeur Backend & IA",
    org: "Projets académiques · ISPM",
    points: [
      "Conception backend de plateformes sociales et IA",
      "Bases de données relationnelles et non relationnelles",
      "Vision par ordinateur & reconnaissance faciale",
    ],
  },
];

// --- Composant de fallback pour Suspense — palette de couleurs ---
const PALETTE = ["#22d3ee", "#e879f9", "#a3e635", "#fbbf24", "#60a5fa", "#f472b6"];

const Loader = () => (
  <div className="flex items-center justify-center h-full w-full min-h-[120px]">
    <div className="relative" style={{ width: 56, height: 56 }}>
      {PALETTE.map((color, i) => {
        const angle = i * 60;
        const rad = (angle * Math.PI) / 180;
        const x = 28 + 22 * Math.sin(rad) - 6;
        const y = 28 - 22 * Math.cos(rad) - 6;
        return (
          <span
            key={color}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: 12,
              height: 12,
              borderRadius: "50%",
              background: color,
              boxShadow: `0 0 10px ${color}, 0 0 20px ${color}60`,
              animation: `palette-dot 1.4s ease-in-out ${i * 0.23}s infinite`,
            }}
          />
        );
      })}
      <style>{`
        @keyframes palette-dot {
          0%, 100% { opacity: 0.15; transform: scale(0.7); }
          50%       { opacity: 1;    transform: scale(1.3); }
        }
      `}</style>
    </div>
  </div>
);

// --- Route ---
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Loïc Jaonirina — Développeur Backend & IA" },
      {
        name: "description",
        content: "Portfolio de Loïc Jaonirina, développeur backend et community manager. Spécialiste IA, bases de données et solutions data-driven.",
      },
      { property: "og:title", content: "Loïc Jaonirina — Portfolio" },
      {
        property: "og:description",
        content: "Développeur backend, IA et community manager basé à Madagascar.",
      },
    ],
    links: [
      {
        rel: "preconnect",
        href: "https://fonts.googleapis.com",
      },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap",
      },
    ],
  }),
  component: Portfolio,
});

// --- Composant Portfolio ---
function Portfolio() {
  return (
    <main className="relative min-h-screen bg-background text-foreground">
      {/* Nav */}
      <header className="fixed top-0 inset-x-0 z-50 bg-background/80 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-6 py-5 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-2 font-mono text-sm">
            <span className="size-2 rounded-full bg-primary shadow-[0_0_12px_var(--primary)]" />
            <span className="text-foreground/90">loic.dev</span>
          </a>
          <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
            <a href="#work" className="hover:text-foreground transition-colors">
              Projets
            </a>
            <a href="#about" className="hover:text-foreground transition-colors">
              À propos
            </a>
            <a href="#skills" className="hover:text-foreground transition-colors">
              Stack
            </a>
            <a href="#contact" className="hover:text-foreground transition-colors">
              Contact
            </a>
          </nav>
          <a
            href="#contact"
            className="glass px-4 py-2 rounded-full text-xs font-mono hover:bg-primary/10 transition-colors"
          >
            Disponible ↗
          </a>
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="relative min-h-screen flex items-center px-6 pt-24">
        <div className="absolute inset-0 -z-10">
          <Suspense fallback={<Loader />}>
            <Scene3D />
          </Suspense>
        </div>
        <div className="mx-auto max-w-7xl w-full grid lg:grid-cols-12 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-8 space-y-8"
          >
            <div className="inline-flex items-center gap-2 glass px-4 py-1.5 rounded-full text-xs font-mono text-muted-foreground">
              <Sparkles className="size-3 text-primary" />
              Backend · IA · Data-Driven
            </div>
            <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl font-bold leading-[0.95] tracking-tight">
              Loïc
              <br />
              <span className="text-gradient">Jaonirina</span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl leading-relaxed">
              Développeur backend et community manager. Je conçois des systèmes
              robustes, des modèles d'IA et des expériences sociales — de
              Madagascar pour le monde.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href="#work"
                className="group inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full font-medium shadow-[var(--shadow-glow)] hover:scale-105 transition-transform"
              >
                Voir mes projets
                <ArrowUpRight className="size-4 group-hover:rotate-45 transition-transform" />
              </a>
              <a
                href="mailto:loicjaonirina@gmail.com"
                className="glass inline-flex items-center gap-2 px-6 py-3 rounded-full font-medium hover:bg-white/5 transition-colors"
              >
                Me contacter
              </a>
            </div>
          </motion.div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 font-mono text-xs text-muted-foreground animate-pulse">
          scroll ↓
        </div>
      </section>

      {/* About */}
      <section id="about" className="relative px-6 py-32">
        <div className="mx-auto max-w-7xl grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <div className="sticky top-32">
              <p className="font-mono text-xs text-primary mb-4">/ 01 — À PROPOS</p>
              <h2 className="text-4xl sm:text-5xl font-bold leading-tight">
                Polyvalent, <span className="text-gradient">résilient</span>, orienté solutions.
              </h2>
            </div>
          </div>
          <div className="lg:col-span-8 space-y-6 text-lg text-muted-foreground leading-relaxed">
            <p>
              Étudiant en Informatique de Gestion, Génie Logiciel et Intelligence
              Artificielle à l'<span className="text-foreground">ISPM</span>, je me
              spécialise en programmation et en gestion de bases de données
              relationnelles et non relationnelles.
            </p>
            <p>
              Mon ambition : mettre mes compétences techniques et mon esprit
              d'adaptation au service d'une entreprise innovante — développement
              d'applications, optimisation de systèmes, conception de solutions
              data-driven.
            </p>
            <div className="grid sm:grid-cols-2 gap-4 pt-8">
              {[
                ["Orienté solutions", "Du problème à la livraison"],
                ["Autonome & ponctuel", "Engagement et discipline"],
                ["Veille active", "Toujours à la pointe"],
                ["Adaptabilité", "Apprentissage rapide"],
              ].map(([title, sub]) => (
                <div key={title} className="glass rounded-2xl p-5">
                  <p className="font-semibold text-foreground">{title}</p>
                  <p className="text-sm text-muted-foreground mt-1">{sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="work" className="relative px-6 py-32">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-end justify-between mb-16">
            <div>
              <p className="font-mono text-xs text-primary mb-4">/ 02 — PROJETS</p>
              <h2 className="text-4xl sm:text-6xl font-bold">
                Sélection de <span className="text-gradient">travaux</span>
              </h2>
            </div>
          </div>
          <div className="space-y-6">
            {projects.map((p, i) => (
              <motion.article
                key={p.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="group glass rounded-3xl p-8 sm:p-10 grid md:grid-cols-12 gap-8 items-center hover:bg-white/[0.04] transition-colors"
              >
                <div className="md:col-span-3 aspect-square rounded-2xl overflow-hidden relative bg-card">
                  <Suspense fallback={<Loader />}>
                    <SkillOrb color={p.color} />
                  </Suspense>
                </div>
                <div className="md:col-span-9 space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
                    <span className="font-mono text-xs text-primary">{p.tag}</span>
                  </div>
                  <h3 className="text-3xl sm:text-4xl font-bold group-hover:text-gradient transition-all">
                    {p.name}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed max-w-2xl">{p.desc}</p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {p.tech.map((t) => (
                      <span
                        key={t}
                        className="text-xs font-mono px-3 py-1 rounded-full border border-border/60 text-muted-foreground"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="relative px-6 py-32">
        <div className="mx-auto max-w-7xl">
          <p className="font-mono text-xs text-primary mb-4">/ 03 — PARCOURS</p>
          <h2 className="text-4xl sm:text-6xl font-bold mb-16">
            Expérience & <span className="text-gradient">formation</span>
          </h2>
          <div className="grid lg:grid-cols-2 gap-6">
            {experiences.map((e) => (
              <div key={e.role} className="glass rounded-3xl p-8">
                <p className="font-mono text-xs text-primary">{e.period}</p>
                <h3 className="text-2xl font-bold mt-2">{e.role}</h3>
                <p className="text-muted-foreground mb-6">{e.org}</p>
                <ul className="space-y-2">
                  {e.points.map((pt) => (
                    <li key={pt} className="flex gap-3 text-muted-foreground">
                      <span className="text-primary mt-1.5">▸</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              ["2021 — Aujourd'hui", "Licence Informatique de Gestion, Génie Logiciel & IA — ISPM"],
              ["Juillet 2025", "Booster compétences IA — Orange Digital Center"],
              ["Mai 2024", "Formation Node.js — IT Club Madagascar"],
              ["Août 2024", "Big Data & BigQuery — eTech / Arkeup Academy"],
              ["2021", "Maintenance & Réseau — Nir'Info"],
              ["2019", "Baccalauréat série D — LCCA Arivonimamo"],
            ].map(([date, title]) => (
              <div key={title} className="rounded-2xl border border-border/60 p-5">
                <p className="font-mono text-[11px] text-primary">{date}</p>
                <p className="text-sm text-foreground mt-2">{title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="relative px-6 py-32">
        <div className="mx-auto max-w-7xl">
          <p className="font-mono text-xs text-primary mb-4">/ 04 — STACK</p>
          <h2 className="text-4xl sm:text-6xl font-bold mb-16">
            Outils & <span className="text-gradient">compétences</span>
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {skills.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="glass rounded-2xl p-6 flex flex-col items-center justify-center gap-4 hover:bg-white/[0.06] transition-colors group"
                style={{ minHeight: "140px" }}
              >
                <div
                  className="flex items-center justify-center rounded-xl p-3 transition-transform group-hover:scale-110"
                  style={{ background: `${s.color}18`, border: `1px solid ${s.color}33` }}
                >
                  {SkillLogos[s.label] ?? (
                    <div className="w-12 h-12 rounded-full" style={{ background: s.color, opacity: 0.8 }} />
                  )}
                </div>
                <p className="font-mono text-sm text-center text-foreground leading-tight">{s.label}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 grid sm:grid-cols-4 gap-4 text-center">
            {[
              ["Malagasy", "Natif"],
              ["Français", "B2"],
              ["Anglais", "B1"],
              ["Allemand", "A2"],
            ].map(([lang, lvl]) => (
              <div key={lang} className="glass rounded-2xl p-5">
                <p className="text-lg font-semibold">{lang}</p>
                <p className="font-mono text-xs text-primary mt-1">{lvl}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="relative px-6 py-32">
        <div className="mx-auto max-w-5xl text-center">
          <p className="font-mono text-xs text-primary mb-4">/ 05 — CONTACT</p>
          <h2 className="text-5xl sm:text-7xl font-bold leading-tight">
            Construisons quelque chose <span className="text-gradient">d'innovant</span>.
          </h2>
          <p className="text-lg text-muted-foreground mt-6 max-w-2xl mx-auto">
            Disponible pour des missions backend, IA et community management. Parlons-en.
          </p>

          <div className="mt-12 grid sm:grid-cols-2 gap-4 max-w-2xl mx-auto text-left">
            <a
              href="mailto:loicjaonirina@gmail.com"
              className="glass rounded-2xl p-5 flex items-center gap-4 hover:bg-white/5 transition-colors"
            >
              <Mail className="size-5 text-primary" />
              <div>
                <p className="font-mono text-xs text-muted-foreground">Email</p>
                <p className="text-sm">loicjaonirina@gmail.com</p>
              </div>
            </a>
            <a
              href="tel:+261347211348"
              className="glass rounded-2xl p-5 flex items-center gap-4 hover:bg-white/5 transition-colors"
            >
              <Phone className="size-5 text-primary" />
              <div>
                <p className="font-mono text-xs text-muted-foreground">Téléphone</p>
                <p className="text-sm">+261 34 72 113 48</p>
              </div>
            </a>
            <a
              href="https://github.com/LoicJaonirina"
              target="_blank"
              rel="noreferrer"
              className="glass rounded-2xl p-5 flex items-center gap-4 hover:bg-white/5 transition-colors"
            >
              <Github className="size-5 text-primary" />
              <div>
                <p className="font-mono text-xs text-muted-foreground">GitHub</p>
                <p className="text-sm">github.com/LoicJaonirina</p>
              </div>
            </a>
            <div className="glass rounded-2xl p-5 flex items-center gap-4">
              <MapPin className="size-5 text-primary" />
              <div>
                <p className="font-mono text-xs text-muted-foreground">Localisation</p>
                <p className="text-sm">SV 125A Avaratr'Ankatso, Madagascar</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="px-6 py-10 border-t border-border/40">
        <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-muted-foreground">
          <p>© 2026 Loïc Jaonirina — Conçu avec passion.</p>
          <p>Backend · IA · Community</p>
        </div>
      </footer>
    </main>
  );
}