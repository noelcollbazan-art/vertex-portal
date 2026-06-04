/**
 * VERTEX Portal — Cliente API Centralizado
 * =========================================
 * RF06 — Consumo de la API REST de Django desde Next.js.
 *
 * Toda la comunicación con el backend pasa por este módulo.
 * Usar fetch nativo de Next.js permite aprovechar el caché ISR/SSG.
 */

// ─────────────────────────────────────────────
// Configuración base
// ─────────────────────────────────────────────
const API_BASE =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000/api/v1";

/**
 * Wrapper sobre fetch que centraliza cabeceras, manejo de errores
 * y el token de autenticación JWT cuando esté disponible.
 */
async function apiFetch<T>(
  endpoint: string,
  options: RequestInit & { revalidate?: number | false } = {},
): Promise<T> {
  const { revalidate, ...fetchOptions } = options;

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(fetchOptions.headers as Record<string, string>),
  };

  // Adjuntar JWT si existe (solo en cliente)
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("vertex_access_token");
    if (token) headers["Authorization"] = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${endpoint}`, {
    ...fetchOptions,
    headers,
    // Next.js ISR: permite configurar el tiempo de revalidación por llamada
    next: revalidate !== undefined ? { revalidate } : undefined,
  });

  if (!res.ok) {
    const error = await res.json().catch(() => ({ detail: res.statusText }));
    throw new ApiError(res.status, error.detail ?? "Error desconocido");
  }

  return res.json() as Promise<T>;
}

/** Error personalizado con código HTTP para manejo granular en el frontend. */
export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

// ─────────────────────────────────────────────
// Tipos — sincronizados con los serializers Django
// ─────────────────────────────────────────────

export interface Category {
  id: number;
  name: string;
  slug: string;
  description: string;
  icon: string;
}

export interface Technology {
  id: number;
  name: string;
  icon: string;
  color: string;
}

export interface ProjectImage {
  id: number;
  image: string;
  caption: string;
  order: number;
}

export interface Project {
  id: number;
  title: string;
  slug: string;
  summary: string;
  category: Category | null;
  technologies: Technology[];
  cover_image_url: string | null;
  status: "in_progress" | "completed" | "paused";
  is_featured: boolean;
  order: number;
  // Solo en el detalle:
  description?: string;
  images?: ProjectImage[];
  demo_url?: string;
  repo_url?: string;
  video_url?: string;
  start_date?: string;
  end_date?: string;
  created_at?: string;
  updated_at?: string;
}

export interface NewsPost {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  cover_image_url: string | null;
  tags: string;
  published_at: string;
  // Solo en el detalle:
  body?: string;
  updated_at?: string;
}

export interface TeamMember {
  id: number;
  name: string;
  role: string;
  role_display: string;
  specialty: string;
  bio: string;
  photo_url: string | null;
  email: string;
  linkedin: string;
  github: string;
  order: number;
}

export interface ServiceItem {
  id: number;
  title: string;
  description: string;
  icon: string;
  order: number;
}

export interface ServiceLine {
  id: number;
  name: string;
  slug: string;
  description: string;
  icon: string;
  color: string;
  order: number;
  services: ServiceItem[];
}

export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

// ─────────────────────────────────────────────
// API — Proyectos (RF03, RF04)
// ─────────────────────────────────────────────

export const projectsApi = {
  /** Listado paginado; opcionalmente filtra por categoría o estado. */
  list: (params?: Record<string, string>) => {
    const qs = params ? "?" + new URLSearchParams(params).toString() : "";
    return apiFetch<PaginatedResponse<Project>>(`/projects/${qs}`, {
      revalidate: 60, // ISR: revalida cada 60 s
    });
  },

  /** Proyectos destacados para la landing page. */
  featured: () =>
    apiFetch<Project[]>("/projects/featured/", { revalidate: 120 }),

  /** Detalle de un proyecto por slug. */
  detail: (slug: string) =>
    apiFetch<Project>(`/projects/${slug}/`, { revalidate: 60 }),

  /** Listado de categorías. */
  categories: () =>
    apiFetch<PaginatedResponse<Category>>("/projects/categories/", {
      revalidate: 300,
    }),
};

// ─────────────────────────────────────────────
// API — Noticias (RF07)
// ─────────────────────────────────────────────

export const newsApi = {
  list: (params?: Record<string, string>) => {
    const qs = params ? "?" + new URLSearchParams(params).toString() : "";
    return apiFetch<PaginatedResponse<NewsPost>>(`/news/${qs}`, {
      revalidate: 60,
    });
  },
  detail: (slug: string) =>
    apiFetch<NewsPost>(`/news/${slug}/`, { revalidate: 60 }),
};

// ─────────────────────────────────────────────
// API — Equipo (RF08)
// ─────────────────────────────────────────────

export const teamApi = {
  list: () =>
    apiFetch<PaginatedResponse<TeamMember>>("/team/", { revalidate: 300 }),
};

// ─────────────────────────────────────────────
// API — Servicios (RF09)
// ─────────────────────────────────────────────

export const servicesApi = {
  lines: () =>
    apiFetch<PaginatedResponse<ServiceLine>>("/services/", { revalidate: 300 }),
};

// ─────────────────────────────────────────────
// API — Contacto (RF10)
// ─────────────────────────────────────────────

export const contactApi = {
  send: (payload: ContactPayload) =>
    apiFetch<{ detail: string }>("/contact/", {
      method: "POST",
      body: JSON.stringify(payload),
      revalidate: false, // No cachear mutaciones
    }),
};

// ─────────────────────────────────────────────
// API — Autenticación (RF11)
// ─────────────────────────────────────────────

export const authApi = {
  login: async (username: string, password: string) => {
    const data = await apiFetch<{ access: string; refresh: string }>(
      "/auth/login/",
      {
        method: "POST",
        body: JSON.stringify({ username, password }),
        revalidate: false,
      },
    );
    // Persistir tokens en localStorage (solo cliente)
    if (typeof window !== "undefined") {
      localStorage.setItem("vertex_access_token", data.access);
      localStorage.setItem("vertex_refresh_token", data.refresh);
    }
    return data;
  },

  logout: () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("vertex_access_token");
      localStorage.removeItem("vertex_refresh_token");
    }
  },

  refresh: async () => {
    const refresh =
      typeof window !== "undefined"
        ? localStorage.getItem("vertex_refresh_token")
        : null;
    if (!refresh) throw new ApiError(401, "No hay token de refresco.");
    const data = await apiFetch<{ access: string }>("/auth/refresh/", {
      method: "POST",
      body: JSON.stringify({ refresh }),
      revalidate: false,
    });
    localStorage.setItem("vertex_access_token", data.access);
    return data;
  },
};