import { Metadata } from "next";
import { notFound } from "next/navigation";
import { projectsApi } from "@/lib/api";

interface Props {
  params: { slug: string };
}

/** Genera metadatos dinámicos para SEO. */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  try {
    const p = await projectsApi.detail(params.slug);
    return {
      title: `${p.title} — VERTEX`,
      description: p.summary,
      openGraph: {
        images: p.cover_image_url ? [p.cover_image_url] : [],
      },
    };
  } catch {
    return { title: "Proyecto — VERTEX" };
  }
}

// Definir los estados posibles y sus estilos
const STATUS_LABELS: Record<string, { label: string; color: string }> = {
  pending:   { label: "Pendiente", color: "border-yellow-500 text-yellow-500" },
  active:    { label: "Activo", color: "border-green-500 text-green-500" },
  completed: { label: "Completado", color: "border-blue-500 text-blue-500" },
  canceled:  { label: "Cancelado", color: "border-red-500 text-red-500" },
};

export default async function ProjectDetailPage({ params }: Props) {
  let project;
  try {
    project = await projectsApi.detail(params.slug);
  } catch {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white pt-24 pb-20">
      <article className="max-w-5xl mx-auto px-4">
        {/* Breadcrumb */}
        <nav className="text-sm text-slate-500 mb-8">
          <a href="/" className="hover:text-slate-300">
            Inicio
          </a>
          {" / "}
          <a href="/projects" className="hover:text-slate-300">
            Proyectos
          </a>
          {" / "}
          <span className="text-slate-300">{project.title}</span>
        </nav>

        {/* Header */}
        <header className="mb-10">
          <div className="flex flex-wrap gap-2 mb-4">
            {project.category && (
              <span className="px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-sm">
                {project.category.name}
              </span>
            )}
            <span
              className={`px-3 py-1 rounded-full text-sm border ${STATUS_LABELS[project.status]?.color ?? ""}`}
            >
              {STATUS_LABELS[project.status]?.label}
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            {project.title}
          </h1>
          <p className="text-xl text-slate-300 leading-relaxed">
            {project.summary}
          </p>
        </header>

        {/* Imagen de portada */}
        {project.cover_image_url && (
          <div className="relative h-72 md:h-96 rounded-2xl overflow-hidden mb-10">
            <Image
              src={project.cover_image_url}
              alt={project.title}
              fill
              className="object-cover"
              priority
            />
          </div>
        )}

        {/* Grid: Descripción + Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Descripción */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-semibold mb-4 text-white">
              Descripción
            </h2>
            <div className="prose prose-invert prose-slate max-w-none text-slate-300 leading-relaxed whitespace-pre-wrap">
              {project.description}
            </div>

            {/* Video embed */}
            {project.video_url && (
              <div className="mt-8">
                <h3 className="text-xl font-semibold mb-3">Video</h3>
                <div className="aspect-video rounded-xl overflow-hidden">
                  <iframe
                    src={project.video_url}
                    allow="accelerometer; autoplay; encrypted-media; gyroscope"
                    allowFullScreen
                    className="w-full h-full"
                  />
                </div>
              </div>
            )}

            {/* Galería */}
            {project.images && project.images.length > 0 && (
              <div className="mt-8">
                <h3 className="text-xl font-semibold mb-3">Galería</h3>
                <div className="grid grid-cols-2 gap-3">
                  {project.images.map((img) => (
                    <div
                      key={img.id}
                      className="relative aspect-video rounded-xl overflow-hidden"
                    >
                      <Image
                        src={img.image}
                        alt={img.caption}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            {/* Tecnologías */}
            {project.technologies.length > 0 && (
              <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
                <h3 className="font-semibold text-white mb-3">Tecnologías</h3>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((t) => (
                    <span
                      key={t.id}
                      className="px-3 py-1 rounded-lg text-sm font-medium"
                      style={{
                        backgroundColor: t.color + "22",
                        color: t.color,
                      }}
                    >
                      {t.name}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Links */}
            {(project.demo_url || project.repo_url) && (
              <div className="rounded-xl border border-slate-800 bg-slate-900 p-5 space-y-3">
                <h3 className="font-semibold text-white mb-3">Recursos</h3>
                {project.demo_url && (
                  <a
                    href={project.demo_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-indigo-400 hover:text-indigo-300 transition-colors"
                  >
                    🚀 Ver Demo
                  </a>
                )}
                {project.repo_url && (
                  <a
                    href={project.repo_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-indigo-400 hover:text-indigo-300 transition-colors"
                  >
                    💻 Repositorio
                  </a>
                )}
              </div>
            )}

            {/* Fechas */}
            {(project.start_date || project.end_date) && (
              <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
                <h3 className="font-semibold text-white mb-3">Período</h3>
                {project.start_date && (
                  <p className="text-sm text-slate-400">
                    Inicio:{" "}
                    <span className="text-slate-200">{project.start_date}</span>
                  </p>
                )}
                {project.end_date && (
                  <p className="text-sm text-slate-400">
                    Fin:{" "}
                    <span className="text-slate-200">{project.end_date}</span>
                  </p>
                )}
              </div>
            )}
          </aside>
        </div>
      </article>
    </main>
  );
}
