import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Pencil, Trash2, Eye, EyeOff } from 'lucide-react';
import { listAllPosts, deletePost, updatePost, type Post } from '@/src/lib/api';

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('pt-BR');
}

export default function PostsManager() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function load() {
    setLoading(true);
    try {
      setPosts(await listAllPosts());
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Erro ao carregar.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function handleDelete(post: Post) {
    if (!confirm(`Excluir "${post.title}"? Esta ação não pode ser desfeita.`)) return;
    try {
      await deletePost(post.id);
      setPosts((prev) => prev.filter((p) => p.id !== post.id));
    } catch (e) {
      alert(e instanceof Error ? e.message : 'Erro ao excluir.');
    }
  }

  async function togglePublish(post: Post) {
    try {
      const updated = await updatePost(post.id, {
        title: post.title,
        excerpt: post.excerpt,
        content: post.content,
        cover_image_url: post.cover_image_url,
        published: !post.published,
      });
      setPosts((prev) => prev.map((p) => (p.id === post.id ? updated : p)));
    } catch (e) {
      alert(e instanceof Error ? e.message : 'Erro ao atualizar.');
    }
  }

  return (
    <div>
      <header className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-extrabold uppercase tracking-tighter text-coffee">
            Publicações
          </h1>
          <p className="text-coffee/50 font-medium text-sm mt-1">
            Crie e gerencie as notícias do site.
          </p>
        </div>
        <Link
          to="/admin/posts/new"
          className="inline-flex items-center gap-2 bg-vibrant-orange text-white px-5 py-3 rounded-xl font-black uppercase tracking-widest text-[10px] shadow-lg hover:bg-terracotta transition-colors"
        >
          <Plus size={16} /> Nova
        </Link>
      </header>

      {loading ? (
        <p className="text-coffee/40 font-bold uppercase tracking-widest text-sm">Carregando...</p>
      ) : error ? (
        <p className="text-terracotta font-bold">{error}</p>
      ) : posts.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-coffee/5">
          <p className="text-coffee/50 font-medium mb-4">Nenhuma publicação ainda.</p>
          <Link
            to="/admin/posts/new"
            className="inline-flex items-center gap-2 text-vibrant-orange font-black uppercase tracking-widest text-xs"
          >
            <Plus size={16} /> Criar a primeira
          </Link>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-coffee/5 overflow-hidden shadow-sm divide-y divide-coffee/5">
          {posts.map((post) => (
            <div
              key={post.id}
              className="flex items-center gap-4 p-4 hover:bg-clay-light/40 transition-colors"
            >
              <div className="w-14 h-14 rounded-xl overflow-hidden bg-coffee/5 shrink-0">
                {post.cover_image_url ? (
                  <img src={post.cover_image_url} alt="" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-terracotta to-coffee" />
                )}
              </div>

              <div className="flex-grow min-w-0">
                <p className="font-extrabold text-coffee uppercase tracking-tight text-sm truncate">
                  {post.title}
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <span
                    className={`text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full ${
                      post.published
                        ? 'bg-green-100 text-green-700'
                        : 'bg-coffee/10 text-coffee/50'
                    }`}
                  >
                    {post.published ? 'Publicado' : 'Rascunho'}
                  </span>
                  <span className="text-[10px] text-coffee/40 font-medium">
                    {formatDate(post.created_at)}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  onClick={() => togglePublish(post)}
                  title={post.published ? 'Despublicar' : 'Publicar'}
                  className="p-2.5 rounded-lg text-coffee/50 hover:text-vibrant-orange hover:bg-coffee/5 transition-colors"
                >
                  {post.published ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
                <Link
                  to={`/admin/posts/${post.id}`}
                  title="Editar"
                  className="p-2.5 rounded-lg text-coffee/50 hover:text-vibrant-orange hover:bg-coffee/5 transition-colors"
                >
                  <Pencil size={16} />
                </Link>
                <button
                  onClick={() => handleDelete(post)}
                  title="Excluir"
                  className="p-2.5 rounded-lg text-coffee/50 hover:text-terracotta hover:bg-coffee/5 transition-colors"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
