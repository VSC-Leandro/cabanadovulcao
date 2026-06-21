import { useEffect, useRef, useState, type ReactNode, type ChangeEvent } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { ArrowLeft, Save, Upload, X, Loader2 } from 'lucide-react';
import {
  createPost,
  updatePost,
  getPostById,
  uploadToStorage,
  type PostInput,
} from '@/src/lib/api';
import { useAuth } from '@/src/lib/auth';
import RichTextEditor from '@/src/components/RichTextEditor';

const EMPTY: PostInput = {
  title: '',
  excerpt: '',
  content: '',
  cover_image_url: '',
  published: false,
};

// Limites pensados para não quebrar o layout do site.
const TITLE_MAX = 90;
const TITLE_RECO = 70;
const EXCERPT_MAX = 200;
const EXCERPT_RECO = 160;

export default function PostEditor() {
  const { id } = useParams<{ id: string }>();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const { session } = useAuth();

  const [form, setForm] = useState<PostInput>(EMPTY);
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [uploadingCover, setUploadingCover] = useState(false);
  const [error, setError] = useState('');
  const coverInput = useRef<HTMLInputElement>(null);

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

  async function handleCoverUpload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setUploadingCover(true);
    setError('');
    try {
      const url = await uploadToStorage(file, 'covers');
      update('cover_image_url', url);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao enviar a imagem.');
    } finally {
      setUploadingCover(false);
    }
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

  const excerptWords = form.excerpt.trim() ? form.excerpt.trim().split(/\s+/).length : 0;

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
        {/* Título */}
        <Field
          label="Título"
          counter={
            <Counter value={form.title.length} max={TITLE_MAX} reco={TITLE_RECO} />
          }
        >
          <input
            type="text"
            maxLength={TITLE_MAX}
            value={form.title}
            onChange={(e) => update('title', e.target.value)}
            placeholder="Ex: Novo cardápio de inverno"
            className="w-full px-4 py-3 rounded-xl bg-clay-light/40 border border-coffee/10 text-coffee font-bold focus:outline-none focus:border-vibrant-orange transition-colors"
          />
        </Field>

        {/* Resumo */}
        <Field
          label="Resumo"
          hint="Aparece na listagem e na home. Mantenha curto para não cortar no card."
          counter={
            <span className="flex items-center gap-2">
              <span className="text-coffee/30">{excerptWords} palavras</span>
              <Counter value={form.excerpt.length} max={EXCERPT_MAX} reco={EXCERPT_RECO} />
            </span>
          }
        >
          <textarea
            value={form.excerpt}
            maxLength={EXCERPT_MAX}
            onChange={(e) => update('excerpt', e.target.value)}
            rows={2}
            placeholder="Breve chamada da publicação..."
            className="w-full px-4 py-3 rounded-xl bg-clay-light/40 border border-coffee/10 text-coffee font-medium focus:outline-none focus:border-vibrant-orange transition-colors resize-none"
          />
        </Field>

        {/* Capa */}
        <Field label="Imagem de capa" hint="Envie um arquivo do seu computador. Opcional.">
          {form.cover_image_url ? (
            <div className="relative">
              <img
                src={form.cover_image_url}
                alt="Capa"
                className="rounded-xl max-h-52 w-full object-cover"
                onError={(e) => ((e.target as HTMLImageElement).style.display = 'none')}
              />
              <button
                type="button"
                onClick={() => update('cover_image_url', '')}
                className="absolute top-2 right-2 bg-coffee text-white p-1.5 rounded-lg hover:bg-terracotta transition-colors"
                title="Remover capa"
              >
                <X size={16} />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => coverInput.current?.click()}
              disabled={uploadingCover}
              className="w-full border-2 border-dashed border-coffee/15 rounded-xl py-8 flex flex-col items-center gap-2 text-coffee/50 hover:border-vibrant-orange hover:text-vibrant-orange transition-colors disabled:opacity-50"
            >
              {uploadingCover ? (
                <Loader2 size={22} className="animate-spin" />
              ) : (
                <Upload size={22} />
              )}
              <span className="text-xs font-bold uppercase tracking-widest">
                {uploadingCover ? 'Enviando...' : 'Enviar imagem'}
              </span>
            </button>
          )}
          <input
            ref={coverInput}
            type="file"
            accept="image/*"
            hidden
            onChange={handleCoverUpload}
          />
        </Field>

        {/* Conteúdo */}
        <Field label="Conteúdo" hint="Formate o texto, adicione imagens, links e documentos.">
          <RichTextEditor value={form.content} onChange={(html) => update('content', html)} />
        </Field>

        {error && (
          <p className="text-sm text-terracotta font-bold bg-terracotta/10 rounded-xl px-4 py-3">
            {error}
          </p>
        )}

        <div className="flex flex-wrap gap-3 pt-2">
          <button
            onClick={() => save(true)}
            disabled={saving || uploadingCover}
            className="inline-flex items-center gap-2 bg-vibrant-orange text-white px-6 py-3 rounded-xl font-black uppercase tracking-widest text-[10px] shadow-lg hover:bg-terracotta transition-colors disabled:opacity-40"
          >
            <Save size={15} /> {saving ? 'Salvando...' : 'Publicar'}
          </button>
          <button
            onClick={() => save(false)}
            disabled={saving || uploadingCover}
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
  counter,
  children,
}: {
  label: string;
  hint?: string;
  counter?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div>
      <div className="flex justify-between items-center mb-2">
        <label className="block text-[10px] font-black uppercase tracking-widest text-coffee/50">
          {label}
        </label>
        {counter && <span className="text-[10px] font-bold">{counter}</span>}
      </div>
      {children}
      {hint && <p className="text-[11px] text-coffee/40 mt-1.5 font-medium">{hint}</p>}
    </div>
  );
}

function Counter({ value, max, reco }: { value: number; max: number; reco: number }) {
  const over = value > reco;
  return (
    <span className={over ? 'text-terracotta' : 'text-coffee/30'}>
      {value}/{max}
      {over && ' · ficou longo'}
    </span>
  );
}
