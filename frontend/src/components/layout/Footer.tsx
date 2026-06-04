import Link from "next/link"; // Asegúrate de importar Link

// Aquí definimos los enlaces
const NAV_LINKS = [
  { href: "/", label: "Inicio" },
  { href: "/about", label: "Nosotros" },
  { href: "/services", label: "Servicios" },
  { href: "/contact", label: "Contacto" },
];

export function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 py-12 px-4 mt-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Identidad */}
        <div>
          <p className="font-extrabold text-lg bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent mb-2">
            ⬡ VERTEX
          </p>
          <p className="text-slate-500 text-sm leading-relaxed">
            Centro de Desarrollo Tecnológico en Realidad Extendida, Videojuegos
            e Informática Industrial.
          </p>
        </div>

        {/* Links rápidos */}
        <div>
          <p className="text-slate-300 font-semibold mb-3 text-sm uppercase tracking-wide">
            Portal
          </p>
          <ul className="space-y-2">
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="text-slate-500 hover:text-slate-300 text-sm transition-colors"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contacto rápido */}
        <div>
          <p className="text-slate-300 font-semibold mb-3 text-sm uppercase tracking-wide">
            Contacto
          </p>
          <p className="text-slate-500 text-sm">vertex@universidad.cu</p>
          <p className="text-slate-500 text-sm mt-1">Cuba, 2025</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-2">
        <p className="text-slate-600 text-xs">
          © {new Date().getFullYear()} Centro VERTEX. Todos los derechos
          reservados.
        </p>
        <p className="text-slate-600 text-xs">
          Construido con Next.js + Django REST Framework
        </p>
      </div>
    </footer>
  );
}
