import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { TextStyleKit } from '@tiptap/extension-text-style';
import TiptapImage from '@tiptap/extension-image';
import { useRef, useState, type ChangeEvent, type ReactNode } from 'react';
import {
  Bold,
  Italic,
  Underline,
  Strikethrough,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Quote,
  Link2,
  Link2Off,
  Image as ImageIcon,
  Paperclip,
  Undo2,
  Redo2,
  Loader2,
} from 'lucide-react';
import { uploadToStorage } from '@/src/lib/api';
import { cn } from '@/src/lib/utils';

const FONT_FAMILIES = [
  { label: 'Padrão', value: '' },
  { label: 'Inter', value: 'Inter, sans-serif' },
  { label: 'Playfair', value: '"Playfair Display", serif' },
  { label: 'Georgia', value: 'Georgia, serif' },
  { label: 'Arial', value: 'Arial, sans-serif' },
  { label: 'Mono', value: '"Courier New", monospace' },
];

const FONT_SIZES = [
  { label: 'Normal', value: '' },
  { label: 'Pequeno', value: '14px' },
  { label: 'Médio', value: '18px' },
  { label: 'Grande', value: '24px' },
  { label: 'Enorme', value: '32px' },
];

const COLORS = ['#2d1b14', '#bf5b30', '#ff6b00', '#1565c0', '#2e7d32', '#b00020', '#666666'];

interface Props {
  value: string;
  onChange: (html: string) => void;
}

export default function RichTextEditor({ value, onChange }: Props) {
  const [counts, setCounts] = useState({ words: 0, chars: 0 });
  const [uploading, setUploading] = useState<'image' | 'doc' | null>(null);
  const imageInput = useRef<HTMLInputElement>(null);
  const docInput = useRef<HTMLInputElement>(null);

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3] },
        link: { openOnClick: false, HTMLAttributes: { rel: 'noopener', target: '_blank' } },
      }),
      TextStyleKit,
      TiptapImage.configure({ inline: false, HTMLAttributes: { class: 'editor-image' } }),
    ],
    content: value || '',
    immediatelyRender: false,
    shouldRerenderOnTransaction: true,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
      const text = editor.getText();
      setCounts({
        chars: text.length,
        words: text.trim() ? text.trim().split(/\s+/).length : 0,
      });
    },
  });

  if (!editor) {
    return (
      <div className="rounded-xl border border-coffee/10 bg-clay-light/40 p-6 text-coffee/40 text-sm">
        Carregando editor...
      </div>
    );
  }

  async function handleUpload(
    e: ChangeEvent<HTMLInputElement>,
    kind: 'image' | 'doc',
  ) {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || !editor) return;
    setUploading(kind);
    try {
      if (kind === 'image') {
        const url = await uploadToStorage(file, 'content');
        editor.chain().focus().setImage({ src: url, alt: file.name }).run();
      } else {
        const url = await uploadToStorage(file, 'docs');
        editor
          .chain()
          .focus()
          .insertContent(
            `<p><a href="${url}" target="_blank" rel="noopener">📎 ${file.name}</a></p>`,
          )
          .run();
      }
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Erro ao enviar o arquivo.');
    } finally {
      setUploading(null);
    }
  }

  function setLink() {
    const previous = editor!.getAttributes('link').href as string | undefined;
    const url = window.prompt('Endereço do link (URL):', previous || 'https://');
    if (url === null) return;
    if (url === '') {
      editor!.chain().focus().unsetLink().run();
      return;
    }
    editor!.chain().focus().extendMarkRange('link').setLink({ href: url }).run();
  }

  const currentFont = (editor.getAttributes('textStyle').fontFamily as string) || '';
  const currentSize = (editor.getAttributes('textStyle').fontSize as string) || '';

  return (
    <div className="rounded-xl border border-coffee/10 overflow-hidden bg-white">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-1 p-2 border-b border-coffee/10 bg-clay-light/40">
        <Btn onClick={() => editor.chain().focus().toggleBold().run()} active={editor.isActive('bold')} title="Negrito">
          <Bold size={16} />
        </Btn>
        <Btn onClick={() => editor.chain().focus().toggleItalic().run()} active={editor.isActive('italic')} title="Itálico">
          <Italic size={16} />
        </Btn>
        <Btn onClick={() => editor.chain().focus().toggleUnderline().run()} active={editor.isActive('underline')} title="Sublinhado">
          <Underline size={16} />
        </Btn>
        <Btn onClick={() => editor.chain().focus().toggleStrike().run()} active={editor.isActive('strike')} title="Tachado">
          <Strikethrough size={16} />
        </Btn>

        <Divider />

        <Btn onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()} active={editor.isActive('heading', { level: 2 })} title="Título">
          <Heading2 size={16} />
        </Btn>
        <Btn onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()} active={editor.isActive('heading', { level: 3 })} title="Subtítulo">
          <Heading3 size={16} />
        </Btn>
        <Btn onClick={() => editor.chain().focus().toggleBulletList().run()} active={editor.isActive('bulletList')} title="Lista">
          <List size={16} />
        </Btn>
        <Btn onClick={() => editor.chain().focus().toggleOrderedList().run()} active={editor.isActive('orderedList')} title="Lista numerada">
          <ListOrdered size={16} />
        </Btn>
        <Btn onClick={() => editor.chain().focus().toggleBlockquote().run()} active={editor.isActive('blockquote')} title="Citação">
          <Quote size={16} />
        </Btn>

        <Divider />

        {/* Fonte */}
        <select
          value={currentFont}
          onChange={(e) => {
            const v = e.target.value;
            if (v) editor.chain().focus().setFontFamily(v).run();
            else editor.chain().focus().unsetFontFamily().run();
          }}
          className="text-xs border border-coffee/15 rounded-lg px-2 py-1.5 bg-white text-coffee focus:outline-none focus:border-vibrant-orange"
          title="Fonte"
        >
          {FONT_FAMILIES.map((f) => (
            <option key={f.label} value={f.value}>
              {f.label}
            </option>
          ))}
        </select>

        {/* Tamanho */}
        <select
          value={currentSize}
          onChange={(e) => {
            const v = e.target.value;
            if (v) editor.chain().focus().setFontSize(v).run();
            else editor.chain().focus().unsetFontSize().run();
          }}
          className="text-xs border border-coffee/15 rounded-lg px-2 py-1.5 bg-white text-coffee focus:outline-none focus:border-vibrant-orange"
          title="Tamanho da fonte"
        >
          {FONT_SIZES.map((s) => (
            <option key={s.label} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>

        {/* Cores */}
        <div className="flex items-center gap-1 px-1">
          {COLORS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => editor.chain().focus().setColor(c).run()}
              className="w-4 h-4 rounded-full border border-black/10 hover:scale-110 transition-transform"
              style={{ backgroundColor: c }}
              title={`Cor ${c}`}
            />
          ))}
        </div>

        <Divider />

        <Btn onClick={setLink} active={editor.isActive('link')} title="Inserir link">
          <Link2 size={16} />
        </Btn>
        <Btn onClick={() => editor.chain().focus().unsetLink().run()} title="Remover link">
          <Link2Off size={16} />
        </Btn>
        <Btn onClick={() => imageInput.current?.click()} title="Inserir imagem" disabled={uploading !== null}>
          {uploading === 'image' ? <Loader2 size={16} className="animate-spin" /> : <ImageIcon size={16} />}
        </Btn>
        <Btn onClick={() => docInput.current?.click()} title="Anexar documento para download" disabled={uploading !== null}>
          {uploading === 'doc' ? <Loader2 size={16} className="animate-spin" /> : <Paperclip size={16} />}
        </Btn>

        <Divider />

        <Btn onClick={() => editor.chain().focus().undo().run()} title="Desfazer">
          <Undo2 size={16} />
        </Btn>
        <Btn onClick={() => editor.chain().focus().redo().run()} title="Refazer">
          <Redo2 size={16} />
        </Btn>

        <input ref={imageInput} type="file" accept="image/*" hidden onChange={(e) => handleUpload(e, 'image')} />
        <input ref={docInput} type="file" accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.zip,.txt" hidden onChange={(e) => handleUpload(e, 'doc')} />
      </div>

      {/* Área de edição */}
      <EditorContent editor={editor} className="post-content tiptap-editor px-4 py-3" />

      {/* Rodapé com contadores */}
      <div className="flex justify-between items-center px-4 py-2 border-t border-coffee/10 bg-clay-light/30 text-[11px] text-coffee/50 font-medium">
        <span>{counts.words} palavras · {counts.chars} caracteres</span>
        <span className="text-coffee/30">Use a barra acima para formatar</span>
      </div>
    </div>
  );
}

function Btn({
  onClick,
  active,
  title,
  disabled,
  children,
}: {
  onClick: () => void;
  active?: boolean;
  title: string;
  disabled?: boolean;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={title}
      disabled={disabled}
      className={cn(
        'p-1.5 rounded-lg transition-colors disabled:opacity-40',
        active ? 'bg-vibrant-orange text-white' : 'text-coffee/70 hover:bg-coffee/10',
      )}
    >
      {children}
    </button>
  );
}

function Divider() {
  return <span className="w-px h-5 bg-coffee/10 mx-1" />;
}

