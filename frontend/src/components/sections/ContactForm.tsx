"use client";

import { useState } from "react";
import { contactApi } from "@/lib/api";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const INITIAL: FormState = { name: "", email: "", subject: "", message: "" };

export default function ContactForm() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await contactApi.send(form);
      setSuccess(true);
      setForm(INITIAL);
    } catch (err: unknown) {
      setError(
        err instanceof Error ? err.message : "Error al enviar el mensaje.",
      );
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="rounded-xl bg-green-500/10 border border-green-500/30 p-8 text-center">
        <span className="text-4xl mb-3 block">✅</span>
        <h3 className="text-xl font-semibold text-green-300 mb-1">
          ¡Mensaje enviado!
        </h3>
        <p className="text-slate-400">
          Nos pondremos en contacto contigo pronto.
        </p>
        <button
          onClick={() => setSuccess(false)}
          className="mt-4 text-sm text-indigo-400 hover:text-indigo-300"
        >
          Enviar otro mensaje
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field
          label="Nombre"
          name="name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <Field
          label="Correo"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          required
        />
      </div>
      <Field
        label="Asunto"
        name="subject"
        value={form.subject}
        onChange={handleChange}
        required
      />
      <Field
        label="Mensaje"
        name="message"
        value={form.message}
        onChange={handleChange}
        textarea
        required
      />

      {error && (
        <p className="text-red-400 text-sm bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-3">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white font-semibold transition-colors"
      >
        {loading ? "Enviando…" : "Enviar Mensaje"}
      </button>
    </form>
  );
}

// ── Campo de formulario reutilizable ──────────

interface FieldProps {
  label: string;
  name: string;
  value: string;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => void;
  type?: string;
  textarea?: boolean;
  required?: boolean;
}

function Field({
  label,
  name,
  value,
  onChange,
  type = "text",
  textarea,
  required,
}: FieldProps) {
  const cls =
    "w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors";

  return (
    <div>
      <label htmlFor={name} className="block text-sm text-slate-400 mb-1.5">
        {label} {required && <span className="text-indigo-400">*</span>}
      </label>
      {textarea ? (
        <textarea
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          rows={5}
          required={required}
          className={cls}
          placeholder={`Escribe tu ${label.toLowerCase()}…`}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          required={required}
          className={cls}
          placeholder={`Tu ${label.toLowerCase()}`}
        />
      )}
    </div>
  );
}
