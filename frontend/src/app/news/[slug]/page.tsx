import { notFound } from "next/navigation";
import Image from "next/image";
import type { Metadata } from "next";
import { newsApi } from "@/lib/api";

interface Props {
  params: { slug: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  try {
    const post = await newsApi.detail(params.slug);
    return {
      title: post.title,
      description: post.excerpt,
      openGraph: { images: post.cover_image_url ? [post.cover_image_url] : [] },
    };
  } catch {
    return { title: "Noticia — VERTEX" };
  }
}

export default async function NewsDetailPage({ params }: Props) {
  let post;
  try {
    post = await newsApi.detail(params.slug);
  } catch {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white pt-24 pb-20">
      <article className="max-w-3xl mx-auto px-4">
        {/* Breadcrumb */}
        <nav className="text-sm text-slate-500 mb-8">
          <a href="/" className="hover:text-slate-300">
            Inicio
          </a>
          {" / "}
          <a href="/news" className="hover:text-slate-300">
            Noticias
          </a>
          {" / "}
          <span className="text-slate-300">{post.title}</span>
        </nav>

        {/* Fecha y etiquetas */}
        <div className="flex flex-wrap items-center gap-3 mb-4">
          {post.published_at && (
            <time className="text-sm text-slate-500">
              {new Date(post.published_at).toLocaleDateString("es-CU", {
                dateStyle: "long",
              })}
            </time>
          )}
          {post.tags &&
            post.tags.split(",").map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs"
              >
                {tag.trim()}
              </span>
            ))}
        </div>

        {/* Título */}
        <h1 className="text-4xl font-bold text-white mb-6 leading-tight">
          {post.title}
        </h1>

        {/* Imagen de portada */}
        {post.cover_image_url && (
          <div className="relative h-64 md:h-80 rounded-2xl overflow-hidden mb-8">
            <Image
              src={post.cover_image_url}
              alt={post.title}
              fill
              className="object-cover"
              priority
            />
          </div>
        )}

        {/* Extracto destacado */}
        <p className="text-xl text-slate-300 border-l-2 border-indigo-500 pl-4 mb-8 leading-relaxed">
          {post.excerpt}
        </p>

        {/* Cuerpo de la noticia */}
        <div className="prose prose-invert prose-slate max-w-none text-slate-300 leading-relaxed whitespace-pre-wrap">
          {post.body}
        </div>
      </article>
    </main>
  );
}
