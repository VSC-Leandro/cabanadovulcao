import { useEffect, useState, type ReactNode } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';
import {
  createPost,
  updatePost,
  getPostById,
  type PostInput,
} from '@/src/lib/api';
import { useAuth } from '@/src/lib/auth';

const EMPTY: PostInput = {
  title: '',
  excerpt: '',
  content: '',
  cover_image_url: '',
  published: false,
};

export default function PostEditor() {
  const { id } = useParams<{ id: string }>();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const { session } = useAuth();

  const [form, setForm] = useState<PostInput>(EMPTY);
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) return;
    getPostById(id)
      .then((p) => {
        if (p) {
          setForm({
            title: p.title,
            excerpt: p.excerpt,
            content: p.content,
            cover_image_url: p.cover_image_url,
            published: p.published,
          });
        } else {
          setError('Publicação não encontrada.');
        }
      })
      .catch((e) => setError(e instanceof Error ? e.message : 'Erro.'))
      .finally(() => setLoading(false));
  }, [id]);

  function update<K extends keyof PostInput>(key: K, value: PostInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function save(publish?: boolean) {
    setError('');
    if (!form.title.trim()) {
      setError('Dê um título à publicação.');
      return;
    }
    setSaving(true);
    const payload: PostInput = {
      ...form,
      published: publish !== undefined ? publish : form.published,
    };
    try {
      if (isEdit && id) {
        await updatePost(id, payload);
      } else {
        await createPost(payload, session?.user?.email ?? undefined);
      }
      navigate('/admin/posts');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Erro ao salvar.');
      setSaving(false);
    }
  }

  if (loading) {
    return <p className="text-coffee/40 font-bold uppercase tracking-widest text-sm">Carregando...</p>;
  }

  return (
    <div className="max-w-3xl">
      <Link
        to="/admin/posts"
        className="inline-flex items-center gap-2 text-coffee/50 hover:text-vibrant-orange font-black uppercase tracking-widest text-[10px] mb-6 transition-colors"
      >
        <ArrowLeft size={14} /> Publicações
      </Link>

      <h1 className="text-3xl font-extrabold uppercase tracking-tighter text-coffee mb-8">
        {isEdit ? 'Editar publicação' : 'Nova publicação'}
      </h1>

      <div className="bg-white rounded-2xl border border-coffee/5 p-6 md:p-8 shadow-sm space-y-6">
        <Field label="Título">
          <input
            type="text"
            value={form.title}
            onChange={(e) => update('title', e.target.value)}
            placeholder="Ex: Novo cardápio de inverno"
            className="w-full px-4 py-3 rounded-xl bg-clay-light/40 border border-coffee/10 text-coffee font-bold focus:outline-none focus:border-vibrant-orange transition-colors"
          />
        </Field>

        <Field label="Resumo" hint="Aparece na listagem e na home (1–2 frases).">
          <textarea
            value={form.excerpt}
            onChange={(e) => update('excerpt', e.target.value)}
            rows={2}
            placeholder="Breve chamada da publicação..."
            className="w-full px-4 py-3 rounded-xl bg-clay-light/40 border border-coffee/10 text-coffee font-medium focus:outline-none focus:border-vibrant-orange transition-colors resize-none"
          />
        </Field>

        <Field label="Imagem de capa (URL)" hint="Cole o link de uma imagem. Opcional.">
          <input
            type="url"
            value={form.cover_image_url}
            onChange={(e) => update('cover_image_url', e.target.value)}
            placeholder="https://..."
            className="w-full px-4 py-3 rounded-xl bg-clay-light/40 border border-coffee/10 text-coffee font-medium focus:outline-none focus:border-vibrant-orange transition-colors"
          />
          {form.cover_image_url && (
            <img
              src={form.cover_image_url}
              alt="Pré-visualização"
              className="mt-3 rounded-xl max-h-40 object-cover w-full"
              onError={(e) => ((e.target as HTMLImageElement).style.display = 'none')}
            />
          )}
        </Field>

        <Field label="Conteúdo" hint="Separe parágrafos com uma linha em branco.">
          <textarea
            value={form.content}
            onChange={(e) => update('content', e.target.value)}
            rows={12}
            placeholder="Escreva o texto da publicação..."
            className="w-full px-4 py-3 rounded-xl bg-clay-light/40 border border-coffee/10 text-coffee font-medium leading-relaxed focus:outline-none focus:border-vibrant-orange transition-colors resize-y"
          />
        </Field>

        {error && (
          <p className="text-sm text-terracotta font-bold bg-terracotta/10 rounded-xl px-4 py-3">
            {error}
          </p>
        )}

        <div className="flex flex-wrap gap-3 pt-2">
          <button
            onClick={() => save(true)}
            disabled={saving}
            className="inline-flex items-center gap-2 bg-vibrant-orange text-white px-6 py-3 rounded-xl font-black uppercase tracking-widest text-[10px] shadow-lg hover:bg-terracotta transition-colors disabled:opacity-40"
          >
            <Save size={15} /> {saving ? 'Salvando...' : 'Publicar'}
          </button>
          <button
            onClick={() => save(false)}
            disabled={saving}
            className="inline-flex items-center gap-2 bg-coffee/10 text-coffee px-6 py-3 rounded-xl font-black uppercase tracking-widest text-[10px] hover:bg-coffee/20 transition-colors disabled:opacity-40"
          >
            Salvar como rascunho
          </button>
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label className="block text-[10px] font-black uppercase tracking-widest text-coffee/50 mb-2">
        {label}
      </label>
      {children}
      {hint && <p className="text-[11px] text-coffee/40 mt-1.5 font-medium">{hint}</p>}
    </div>
  );
}
