import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Newspaper } from 'lucide-react';
import { listPublishedPosts, type Post } from '@/src/lib/api';

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
}

export default function News() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    listPublishedPosts()
      .then(setPosts)
      .catch(() => setPosts([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="px-4 md:px-8 py-10 pb-24 max-w-5xl mx-auto">
      <div className="mb-12">
        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-vibrant-orange">
          Diário da Serra
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold uppercase tracking-tighter text-coffee mt-2">
          Novidades & Notícias
        </h1>
        <p className="text-coffee/60 font-medium mt-3 max-w-xl">
          Tudo que acontece na Cabana do Vulcão — cardápios, expedições, eventos e
          histórias da Mata Atlântica.
        </p>
      </div>

      {loading ? (
        <div className="text-center py-20 text-coffee/40 font-bold uppercase tracking-widest text-sm">
          Carregando...
        </div>
      ) : posts.length === 0 ? (
        <div className="bg-white rounded-[2rem] border border-coffee/5 p-16 text-center shadow-sm">
          <Newspaper className="mx-auto text-terracotta mb-4" size={40} />
          <p className="text-coffee/60 font-medium">
            Ainda não há publicações por aqui. Volte em breve!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {posts.map((post, i) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Link
                to={`/novidades/${post.slug}`}
                className="block bg-white rounded-[2rem] border border-coffee/5 overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-1 hover:border-vibrant-orange transition-all group h-full"
              >
                {post.cover_image_url ? (
                  <div className="h-48 overflow-hidden">
                    <img
                      src={post.cover_image_url}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                ) : (
                  <div className="h-48 bg-gradient-to-br from-terracotta to-coffee" />
                )}
                <div className="p-8">
                  <p className="text-[10px] font-black uppercase tracking-widest text-vibrant-orange mb-3">
                    {formatDate(post.created_at)}
                  </p>
                  <h2 className="text-lg font-extrabold uppercase tracking-tight text-coffee mb-2 leading-tight group-hover:text-vibrant-orange transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-sm text-coffee/60 font-medium leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                  <span className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-coffee mt-5 group-hover:gap-3 transition-all">
                    Ler mais <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
