"use client";

import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/api";

const STATUS_LABELS: Record<string, { label: string; color: string }> = {
  in_progress: {
    label: "En Desarrollo",
    color: "bg-amber-500/20 text-amber-300 border-amber-500/30",
  },
  completed: {
    label: "Completado",
    color: "bg-green-500/20  text-green-300  border-green-500/30",
  },
  paused: {
    label: "Pausado",
    color: "bg-slate-500/20  text-slate-300  border-slate-500/30",
  },
};

export default function ProjectCard({ project }: { project: Project }) {
  const s = STATUS_LABELS[project.status] ?? STATUS_LABELS["in_progress"];

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 hover:border-indigo-500/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-500/10"
    >
      {/* Imagen de portada */}
      <div className="relative h-48 bg-slate-800 overflow-hidden">
        {project.cover_image_url ? (
          <Image
            src={project.cover_image_url}
            alt={project.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        ) : (
          // Placeholder con degradado de identidad VERTEX
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/60 to-violet-900/60 flex items-center justify-center">
            <span className="text-4xl opacity-30">⬡</span>
          </div>
        )}
        {/* Badge de categoría */}
        {project.category && (
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-slate-900/80 backdrop-blur-sm text-xs font-medium text-indigo-300 border border-indigo-500/30">
            {project.category.name}
          </span>
        )}
      </div>

      {/* Contenido */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-semibold text-white group-hover:text-indigo-300 transition-colors line-clamp-2">
            {project.title}
          </h3>
          <span
            className={`shrink-0 px-2 py-0.5 rounded-full text-xs border ${s.color}`}
          >
            {s.label}
          </span>
        </div>
        <p className="text-slate-400 text-sm leading-relaxed line-clamp-3 mb-4">
          {project.summary}
        </p>

        {/* Badges de tecnologías */}
        {project.technologies.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.slice(0, 4).map((t) => (
              <span
                key={t.id}
                className="px-2 py-0.5 rounded-md text-xs font-medium"
                style={{ backgroundColor: t.color + "22", color: t.color }}
              >
                {t.name}
              </span>
            ))}
            {project.technologies.length > 4 && (
              <span className="px-2 py-0.5 rounded-md text-xs text-slate-500">
                +{project.technologies.length - 4}
              </span>
            )}
          </div>
        )}
      </div>
    </Link>
  );
}
