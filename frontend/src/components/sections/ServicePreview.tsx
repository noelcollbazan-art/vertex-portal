import { servicesApi } from "@/lib/api";
import Link from "next/link";

/**
 * Muestra un preview de las líneas de servicio en la landing page.
 * Es un Server Component — llama directamente a la API.
 */
export default async function ServicePreview() {
  let lines;
  try {
    const data = await servicesApi.lines();
    lines = data.results.slice(0, 3); // Solo las 3 primeras líneas
  } catch {
    return null; // Si falla la API, no rompe la landing
  }

  if (!lines || lines.length === 0) return null;

  return (
    <section className="py-24 px-4 bg-slate-900/50">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-violet-400 text-sm font-semibold uppercase tracking-widest mb-2">
              Lo que ofrecemos
            </p>
            <h2 className="text-4xl font-bold text-white">Servicios</h2>
          </div>
          <Link
            href="/services"
            className="text-indigo-400 hover:text-indigo-300 font-medium transition-colors"
          >
            Ver todos →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {lines.map((line) => (
            <div
              key={line.id}
              className="rounded-2xl border border-slate-800 bg-slate-900 p-6 hover:-translate-y-1 transition-transform duration-300"
              style={{ borderColor: line.color + "33" }}
            >
              <span className="text-3xl mb-4 block">{line.icon}</span>
              <h3
                className="text-lg font-bold mb-2"
                style={{ color: line.color }}
              >
                {line.name}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                {line.description}
              </p>
              {/* Lista de los primeros 3 servicios de la línea */}
              <ul className="space-y-1">
                {line.services.slice(0, 3).map((svc) => (
                  <li
                    key={svc.id}
                    className="text-slate-500 text-xs flex items-center gap-2"
                  >
                    <span
                      className="w-1 h-1 rounded-full shrink-0"
                      style={{ backgroundColor: line.color }}
                    />
                    {svc.title}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
