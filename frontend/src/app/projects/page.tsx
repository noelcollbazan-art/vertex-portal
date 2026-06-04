import { projectsApi } from "@/lib/api";
import ProjectCard from "@/components/sections/ProjectCard";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Portafolio de Proyectos" };

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: { category?: string; status?: string; page?: string };
}) {
  const params: Record<string, string> = {};
  if (searchParams.category) params["category__slug"] = searchParams.category;
  if (searchParams.status) params["status"] = searchParams.status;
  if (searchParams.page) params["page"] = searchParams.page;

  const [data, categories] = await Promise.all([
    projectsApi.list(params),
    projectsApi.categories(),
  ]);

  return (
    <main className="min-h-screen bg-slate-950 text-white pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4">
        {/* Encabezado */}
        <header className="mb-12">
          <p className="text-indigo-400 text-sm font-semibold uppercase tracking-widest mb-2">
            Centro VERTEX
          </p>
          <h1 className="text-5xl font-bold text-white mb-3">Portafolio</h1>
          <p className="text-slate-400 max-w-lg">
            Soluciones tecnológicas desarrolladas en nuestras tres líneas de
            trabajo.
          </p>
        </header>

        {/* Filtros de categoría */}
        <div className="flex flex-wrap gap-2 mb-10">
          <a
            href="/projects"
            className={`px-4 py-2 rounded-full text-sm border transition-colors ${
              !searchParams.category
                ? "bg-indigo-600 border-indigo-600 text-white"
                : "border-slate-700 text-slate-400 hover:border-indigo-500 hover:text-white"
            }`}
          >
            Todos
          </a>
          {categories.results.map((cat) => (
            <a
              key={cat.slug}
              href={`/projects?category=${cat.slug}`}
              className={`px-4 py-2 rounded-full text-sm border transition-colors ${
                searchParams.category === cat.slug
                  ? "bg-indigo-600 border-indigo-600 text-white"
                  : "border-slate-700 text-slate-400 hover:border-indigo-500 hover:text-white"
              }`}
            >
              {cat.icon} {cat.name}
            </a>
          ))}
        </div>

        {/* Grilla de proyectos */}
        {data.results.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.results.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-slate-500">
            No se encontraron proyectos con los filtros seleccionados.
          </div>
        )}

        {/* Paginación simple */}
        <div className="flex justify-center gap-4 mt-12">
          {data.previous && (
            <a
              href={`/projects?page=${parseInt(searchParams.page ?? "1") - 1}`}
              className="px-5 py-2 rounded-lg border border-slate-700 text-slate-400 hover:border-indigo-500 hover:text-white transition-colors"
            >
              ← Anterior
            </a>
          )}
          {data.next && (
            <a
              href={`/projects?page=${parseInt(searchParams.page ?? "1") + 1}`}
              className="px-5 py-2 rounded-lg border border-slate-700 text-slate-400 hover:border-indigo-500 hover:text-white transition-colors"
            >
              Siguiente →
            </a>
          )}
        </div>
      </div>
    </main>
  );
}

