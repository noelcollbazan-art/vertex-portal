import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-4">
      <div className="text-center">
        <p className="text-8xl font-extrabold text-indigo-500/20 mb-4">404</p>
        <h1 className="text-3xl font-bold text-white mb-3">
          Página no encontrada
        </h1>
        <p className="text-slate-400 mb-8">
          El recurso que buscas no existe o fue movido.
        </p>
        <Link
          href="/"
          className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition-colors"
        >
          Volver al inicio
        </Link>
      </div>
    </main>
  );
}
