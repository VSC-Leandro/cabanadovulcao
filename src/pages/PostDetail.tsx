import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import DOMPurify from 'dompurify';
import { getPostBySlug, type Post } from '@/src/lib/api';

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
}

export default function PostDetail() {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!slug) return;
    getPostBySlug(slug)
      .then((p) => {
        if (!p) setNotFound(true);
        else setPost(p);
      })
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="text-center py-32 text-coffee/40 font-bold uppercase tracking-widest text-sm">
        Carregando...
      </div>
    );
  }

  if (notFound || !post) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-32 text-center">
        <h1 className="text-3xl font-extrabold uppercase tracking-tighter text-coffee mb-4">
          Publicação não encontrada
        </h1>
        <Link
          to="/novidades"
          className="inline-flex items-center gap-2 text-vibrant-orange font-black uppercase tracking-widest text-xs"
        >
          <ArrowLeft size={16} /> Voltar para Novidades
        </Link>
      </div>
    );
  }

  return (
    <article className="max-w-3xl mx-auto px-4 md:px-8 py-10 pb-24">
      <Link
        to="/novidades"
        className="inline-flex items-center gap-2 text-coffee/50 hover:text-vibrant-orange font-black uppercase tracking-widest text-[10px] mb-8 transition-colors"
      >
        <ArrowLeft size={14} /> Novidades
      </Link>

      <p className="text-[10px] font-black uppercase tracking-[0.3em] text-vibrant-orange mb-3">
        {formatDate(post.created_at)}
      </p>
      <h1 className="text-3xl md:text-5xl font-extrabold uppercase tracking-tighter text-coffee leading-[0.95] mb-8">
        {post.title}
      </h1>

      {post.cover_image_url && (
        <img
          src={post.cover_image_url}
          alt={post.title}
          className="w-full rounded-[2rem] mb-10 shadow-lg object-cover max-h-[460px]"
        />
      )}

      {post.excerpt && (
        <p className="text-lg text-coffee/70 font-medium italic leading-relaxed mb-8 border-l-4 border-terracotta pl-6">
          {post.excerpt}
        </p>
      )}

      <div
        className="post-content"
        dangerouslySetInnerHTML={{
          __html: DOMPurify.sanitize(
            // Compatibilidade: posts antigos em texto puro viram parágrafos.
            post.content.includes('<')
              ? post.content
              : post.content
                  .split(/\n{2,}/)
                  .map((p) => `<p>${p.replace(/\n/g, '<br/>')}</p>`)
                  .join(''),
            { ADD_ATTR: ['target', 'rel'] },
          ),
        }}
      />
    </article>
  );
}
