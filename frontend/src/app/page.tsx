/**
 * VERTEX Portal — Landing Page
 * ============================
 * RF01 — Escena 3D interactiva como hero.
 * RF02 — Navegación fluida via Next.js App Router (sin recargas).
 *
 * La escena Three.js se importa con dynamic() para evitar SSR
 * (Three.js solo funciona en el navegador).
 */

import dynamic from "next/dynamic";
import Link from "next/link";
import { projectsApi, type Project } from "@/lib/api";
import ProjectCard from "@/components/sections/ProjectCard";
import ServicePreview from "@/components/sections/ServicePreview";

// Importación dinámica — evita SSR de Three.js
const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900" />
  ),
});

// ─────────────────────────────────────────────
// Data fetching — SSG con ISR (Next.js App Router)
// ─────────────────────────────────────────────
async function getFeaturedProjects(): Promise<Project[]> {
  try {
    return await projectsApi.featured();
  } catch {
    return [];
  }
}

// ─────────────────────────────────────────────
// Página
// ─────────────────────────────────────────────
export default async function HomePage() {
  const featured = await getFeaturedProjects();

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      {/* ── HERO 3D ───────────────────────────── */}
      <section
        id="hero"
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        {/* Escena 3D de fondo */}
        <HeroScene />

        {/* Overlay degradado para legibilidad del texto */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-950/20 to-slate-950 pointer-events-none" />

        {/* Contenido principal del hero */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          {/* Badge institucional */}
          <span className="inline-block mb-6 px-4 py-1.5 rounded-full border border-indigo-500/40 bg-indigo-500/10 text-indigo-300 text-sm font-medium tracking-wide uppercase">
            Centro de Desarrollo Tecnológico
          </span>

          {/* Nombre del centro */}
          <h1 className="text-6xl md:text-8xl font-extrabold tracking-tight mb-6">
            <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">
              VERTEX
            </span>
          </h1>

          {/* Misión */}
          <p className="text-xl md:text-2xl text-slate-300 max-w-2xl mx-auto mb-4 leading-relaxed">
            Innovación en{" "}
            <span className="text-indigo-400 font-semibold">
              Realidad Extendida
            </span>
            , <span className="text-violet-400 font-semibold">Videojuegos</span>{" "}
            e{" "}
            <span className="text-cyan-400 font-semibold">
              Informática Industrial
            </span>
            .
          </p>
          <p className="text-slate-400 mb-10 max-w-xl mx-auto">
            Desarrollamos soluciones tecnológicas de vanguardia para la
            industria, la academia y la sociedad.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/projects"
              className="px-8 py-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition-all duration-200 shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:-translate-y-0.5"
            >
              Ver Portafolio
            </Link>
            <Link
              href="/contact"
              className="px-8 py-4 rounded-xl border border-slate-600 hover:border-indigo-500 text-slate-300 hover:text-white font-semibold transition-all duration-200 hover:-translate-y-0.5"
            >
              Contáctanos
            </Link>
          </div>
        </div>

        {/* Indicador de scroll */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg
            className="w-6 h-6 text-slate-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
      </section>

      {/* ── PROYECTOS DESTACADOS ──────────────── */}
      {featured.length > 0 && (
        <section id="featured" className="py-24 px-4 max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-indigo-400 text-sm font-semibold uppercase tracking-widest mb-2">
                Portafolio
              </p>
              <h2 className="text-4xl font-bold text-white">
                Proyectos Destacados
              </h2>
            </div>
            <Link
              href="/projects"
              className="text-indigo-400 hover:text-indigo-300 font-medium transition-colors"
            >
              Ver todos →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>
      )}

      {/* ── LÍNEAS DE TRABAJO ─────────────────── */}
      <section
        id="about"
        className="py-24 px-4 bg-gradient-to-b from-slate-950 to-slate-900"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-cyan-400 text-sm font-semibold uppercase tracking-widest mb-2">
              Áreas de Especialización
            </p>
            <h2 className="text-4xl font-bold text-white mb-4">
              Líneas de Desarrollo
            </h2>
            <p className="text-slate-400 max-w-xl mx-auto">
              El Centro VERTEX opera en tres pilares tecnológicos que convergen
              para crear soluciones integrales e innovadoras.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: "🏭",
                title: "Informática Industrial",
                desc: "Automatización, control de procesos, SCADA y soluciones IoT para la industria.",
                color: "from-cyan-500/20 to-cyan-500/5",
                border: "border-cyan-500/20",
              },
              {
                icon: "🎮",
                title: "Videojuegos",
                desc: "Desarrollo de videojuegos educativos, de entretenimiento y simuladores.",
                color: "from-violet-500/20 to-violet-500/5",
                border: "border-violet-500/20",
              },
              {
                icon: "🥽",
                title: "Realidad Extendida (XR)",
                desc: "Aplicaciones de Realidad Aumentada, Virtual y Mixta para múltiples sectores.",
                color: "from-indigo-500/20 to-indigo-500/5",
                border: "border-indigo-500/20",
              },
            ].map((item) => (
              <div
                key={item.title}
                className={`rounded-2xl bg-gradient-to-b ${item.color} border ${item.border} p-8 hover:-translate-y-1 transition-transform duration-300`}
              >
                <span className="text-4xl mb-4 block">{item.icon}</span>
                <h3 className="text-xl font-bold text-white mb-3">
                  {item.title}
                </h3>
                <p className="text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICIOS PREVIEW ─────────────────── */}
      <ServicePreview />

      {/* ── CTA FINAL ─────────────────────────── */}
      <section className="py-24 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            ¿Tienes un proyecto en mente?
          </h2>
          <p className="text-slate-400 mb-8">
            Colaboremos para construir la próxima solución tecnológica de
            impacto.
          </p>
          <Link
            href="/contact"
            className="inline-block px-10 py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold hover:from-indigo-500 hover:to-violet-500 transition-all duration-200 shadow-lg shadow-indigo-500/25"
          >
            Iniciar conversación
          </Link>
        </div>
      </section>
    </main>
  );
}
