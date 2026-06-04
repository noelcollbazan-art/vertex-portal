import { newsApi, type NewsPost } from "@/lib/api";
import Image from "next/image";
import Link from "next/link";

export const metadata = { title: "Noticias" };

function NewsCard({ post }: { post: NewsPost }) {
  return (
    <Link
      href={`/news/${post.slug}`}
      className="group block rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 hover:border-indigo-500/40 transition-all hover:-translate-y-1 duration-300"
    >
      <div className="relative h-44 bg-slate-800">
        {post.cover_image_url ? (
          <Image
            src={post.cover_image_url}
            alt={post.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-700 flex items-center justify-center text-3xl opacity-20">
            📰
          </div>
        )}
      </div>
      <div className="p-5">
        <p className="text-xs text-slate-500 mb-2">
          {post.published_at
            ? new Date(post.published_at).toLocaleDateString("es-CU", {
                dateStyle: "long",
              })
            : ""}
        </p>
        <h3 className="font-semibold text-white group-hover:text-indigo-300 transition-colors line-clamp-2 mb-2">
          {post.title}
        </h3>
        <p className="text-slate-400 text-sm line-clamp-3">{post.excerpt}</p>
      </div>
    </Link>
  );
}

export default async function NewsPage() {
  const data = await newsApi.list();
  return (
    <main className="min-h-screen bg-slate-950 text-white pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4">
        <header className="mb-12">
          <p className="text-cyan-400 text-sm font-semibold uppercase tracking-widest mb-2">
            Institucional
          </p>
          <h1 className="text-5xl font-bold">Noticias</h1>
        </header>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.results.map((post) => (
            <NewsCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </main>
  );
}
