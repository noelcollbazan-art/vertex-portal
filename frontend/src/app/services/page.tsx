import { servicesApi } from "@/lib/api";

export const metadata = { title: "Servicios" };

export default async function ServicesPage() {
  const data = await servicesApi.lines();
  return (
    <main className="min-h-screen bg-slate-950 text-white pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4">
        <header className="mb-16">
          <p className="text-cyan-400 text-sm font-semibold uppercase tracking-widest mb-2">
            Oferta
          </p>
          <h1 className="text-5xl font-bold mb-3">Servicios</h1>
          <p className="text-slate-400 max-w-lg">
            Soluciones tecnológicas especializadas organizadas por líneas de
            trabajo del Centro VERTEX.
          </p>
        </header>
        <div className="space-y-16">
          {data.results.map((line) => (
            <section key={line.id}>
              <div className="flex items-center gap-3 mb-8">
                <span className="text-3xl">{line.icon}</span>
                <div>
                  <h2 className="text-2xl font-bold text-white">{line.name}</h2>
                  {line.description && (
                    <p className="text-slate-400 text-sm">{line.description}</p>
                  )}
                </div>
                <div
                  className="h-px flex-1 ml-4"
                  style={{ backgroundColor: line.color + "33" }}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {line.services.map((svc) => (
                  <div
                    key={svc.id}
                    className="rounded-xl border p-6 transition-colors hover:-translate-y-0.5 duration-200"
                    style={{
                      borderColor: line.color + "33",
                      backgroundColor: line.color + "08",
                    }}
                  >
                    <span className="text-2xl mb-3 block">{svc.icon}</span>
                    <h3 className="font-semibold text-white mb-2">
                      {svc.title}
                    </h3>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      {svc.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
