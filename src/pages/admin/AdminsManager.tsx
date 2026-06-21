import { useEffect, useState, type FormEvent } from 'react';
import { UserPlus, Trash2, ShieldCheck } from 'lucide-react';
import { listAdmins, addAdmin, removeAdmin, type AdminEntry } from '@/src/lib/api';
import { useAuth } from '@/src/lib/auth';

export default function AdminsManager() {
  const { session } = useAuth();
  const myEmail = session?.user?.email?.toLowerCase();

  const [admins, setAdmins] = useState<AdminEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function load() {
    setLoading(true);
    try {
      setAdmins(await listAdmins());
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Erro ao carregar.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function handleAdd(e: FormEvent) {
    e.preventDefault();
    setError('');
    if (!email.trim()) return;
    setBusy(true);
    try {
      await addAdmin(email, name);
      setEmail('');
      setName('');
      await load();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Erro ao adicionar.';
      setError(msg.toLowerCase().includes('duplicate') ? 'Este e-mail já é administrador.' : msg);
    } finally {
      setBusy(false);
    }
  }

  async function handleRemove(entry: AdminEntry) {
    if (entry.email.toLowerCase() === myEmail) {
      alert('Você não pode remover a si mesmo.');
      return;
    }
    if (!confirm(`Remover acesso de ${entry.email}?`)) return;
    try {
      await removeAdmin(entry.email);
      setAdmins((prev) => prev.filter((a) => a.email !== entry.email));
    } catch (e) {
      alert(e instanceof Error ? e.message : 'Erro ao remover.');
    }
  }

  return (
    <div className="max-w-3xl">
      <header className="mb-8">
        <h1 className="text-3xl font-extrabold uppercase tracking-tighter text-coffee">
          Administradores
        </h1>
        <p className="text-coffee/50 font-medium text-sm mt-1">
          Quem pode acessar este painel e publicar no site.
        </p>
      </header>

      {/* Adicionar */}
      <form
        onSubmit={handleAdd}
        className="bg-white rounded-2xl border border-coffee/5 p-6 shadow-sm mb-8"
      >
        <h2 className="text-[10px] font-black uppercase tracking-widest text-coffee/40 mb-4">
          Adicionar administrador
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="email@exemplo.com"
            className="px-4 py-3 rounded-xl bg-clay-light/40 border border-coffee/10 text-coffee font-medium focus:outline-none focus:border-vibrant-orange transition-colors"
          />
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nome (opcional)"
            className="px-4 py-3 rounded-xl bg-clay-light/40 border border-coffee/10 text-coffee font-medium focus:outline-none focus:border-vibrant-orange transition-colors"
          />
        </div>
        {error && <p className="text-sm text-terracotta font-bold mb-3">{error}</p>}
        <button
          type="submit"
          disabled={busy}
          className="inline-flex items-center gap-2 bg-vibrant-orange text-white px-5 py-3 rounded-xl font-black uppercase tracking-widest text-[10px] shadow-lg hover:bg-terracotta transition-colors disabled:opacity-40"
        >
          <UserPlus size={15} /> {busy ? 'Adicionando...' : 'Adicionar'}
        </button>
        <p className="text-[11px] text-coffee/40 mt-3 font-medium leading-relaxed">
          A pessoa deve ir até <strong>/admin</strong>, escolher "Primeiro acesso" e criar
          uma senha com este mesmo e-mail.
        </p>
      </form>

      {/* Lista */}
      {loading ? (
        <p className="text-coffee/40 font-bold uppercase tracking-widest text-sm">Carregando...</p>
      ) : (
        <div className="bg-white rounded-2xl border border-coffee/5 overflow-hidden shadow-sm divide-y divide-coffee/5">
          {admins.map((a) => (
            <div key={a.email} className="flex items-center gap-4 p-4">
              <div className="w-10 h-10 bg-terracotta/10 rounded-xl flex items-center justify-center shrink-0">
                <ShieldCheck className="text-terracotta" size={18} />
              </div>
              <div className="flex-grow min-w-0">
                <p className="font-bold text-coffee text-sm truncate">
                  {a.name || a.email}
                  {a.email.toLowerCase() === myEmail && (
                    <span className="ml-2 text-[9px] font-black uppercase tracking-widest text-vibrant-orange">
                      você
                    </span>
                  )}
                </p>
                {a.name && <p className="text-xs text-coffee/40 truncate">{a.email}</p>}
              </div>
              <button
                onClick={() => handleRemove(a)}
                disabled={a.email.toLowerCase() === myEmail}
                title="Remover"
                className="p-2.5 rounded-lg text-coffee/40 hover:text-terracotta hover:bg-coffee/5 transition-colors disabled:opacity-20 disabled:hover:bg-transparent"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
