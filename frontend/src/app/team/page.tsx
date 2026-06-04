import { teamApi } from "@/lib/api";

export const metadata = { title: "Equipo" };

export default async function TeamPage() {
  const data = await teamApi.list();
  return (
    <main className="min-h-screen bg-slate-950 text-white pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4">
        <header className="text-center mb-16">
          <p className="text-violet-400 text-sm font-semibold uppercase tracking-widest mb-2">
            Personas
          </p>
          <h1 className="text-5xl font-bold mb-3">Nuestro Equipo</h1>
          <p className="text-slate-400 max-w-md mx-auto">
            Investigadores, desarrolladores y diseñadores comprometidos con la
            innovación tecnológica.
          </p>
        </header>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {data.results.map((member) => (
            <div
              key={member.id}
              className="rounded-2xl border border-slate-800 bg-slate-900 p-6 text-center hover:border-violet-500/40 transition-colors"
            >
              <div className="relative w-20 h-20 rounded-full mx-auto mb-4 overflow-hidden bg-slate-700">
                {member.photo_url ? (
                  <Image
                    src={member.photo_url}
                    alt={member.name}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-2xl text-slate-500">
                    👤
                  </div>
                )}
              </div>
              <h3 className="font-semibold text-white mb-1">{member.name}</h3>
              <p className="text-violet-400 text-sm font-medium mb-1">
                {member.role_display}
              </p>
              <p className="text-slate-500 text-xs mb-3">{member.specialty}</p>
              {member.bio && (
                <p className="text-slate-400 text-xs leading-relaxed line-clamp-3">
                  {member.bio}
                </p>
              )}
              <div className="flex justify-center gap-3 mt-4">
                {member.linkedin && (
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-500 hover:text-blue-400 text-sm transition-colors"
                  >
                    in
                  </a>
                )}
                {member.github && (
                  <a
                    href={member.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-500 hover:text-white text-sm transition-colors"
                  >
                    gh
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
