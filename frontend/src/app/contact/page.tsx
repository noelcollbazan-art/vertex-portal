import ContactForm from "@/components/sections/ContactForm";

export const metadata = { title: "Contacto" };

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white pt-24 pb-20">
      <div className="max-w-5xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Info */}
          <div>
            <p className="text-indigo-400 text-sm font-semibold uppercase tracking-widest mb-2">
              ¿Hablamos?
            </p>
            <h1 className="text-5xl font-bold mb-4">Contacto</h1>
            <p className="text-slate-400 leading-relaxed mb-8">
              ¿Tienes un proyecto, propuesta de colaboración o simplemente
              quieres conocer más sobre lo que hacemos en VERTEX? Escríbenos.
            </p>
            <div className="space-y-4">
              {[
                { icon: "📧", label: "Correo", value: "vertex@universidad.cu" },
                { icon: "📍", label: "Ubicación", value: "Universidad, Cuba" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3">
                  <span className="text-xl">{item.icon}</span>
                  <div>
                    <p className="text-xs text-slate-500 uppercase tracking-wide">
                      {item.label}
                    </p>
                    <p className="text-slate-300">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Formulario */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8">
            <ContactForm />
          </div>
        </div>
      </div>
    </main>
  );
}
