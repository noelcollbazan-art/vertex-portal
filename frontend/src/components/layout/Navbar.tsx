"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { clsx } from "clsx";

const NAV_LINKS = [
  { href: "/projects", label: "Portafolio" },
  { href: "/services", label: "Servicios" },
  { href: "/team", label: "Equipo" },
  { href: "/news", label: "Noticias" },
  { href: "/contact", label: "Contacto" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-slate-800/60 bg-slate-950/80 backdrop-blur-md">
      <nav className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent"
        >
          ⬡ VERTEX
        </Link>

        {/* Links en escritorio */}
        <ul className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className={clsx(
                  "px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                  pathname.startsWith(href)
                    ? "text-indigo-300 bg-indigo-500/10"
                    : "text-slate-400 hover:text-white hover:bg-slate-800",
                )}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA escritorio */}
        <Link
          href="/contact"
          className="hidden md:inline-flex px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition-colors"
        >
          Trabajemos juntos
        </Link>

        {/* Botón hamburguesa — móvil */}
        <button
          onClick={() => setOpen((o) => !o)}
          aria-label="Abrir menú"
          className="md:hidden p-2 rounded-lg text-slate-400 hover:text-white"
        >
          {open ? "✕" : "☰"}
        </button>
      </nav>

      {/* Menú móvil */}
      {open && (
        <div className="md:hidden border-t border-slate-800 bg-slate-950 px-4 py-4 space-y-1">
          {NAV_LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className={clsx(
                "block px-4 py-2.5 rounded-lg text-sm font-medium transition-colors",
                pathname.startsWith(href)
                  ? "text-indigo-300 bg-indigo-500/10"
                  : "text-slate-300 hover:bg-slate-800",
              )}
            >
              {label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
