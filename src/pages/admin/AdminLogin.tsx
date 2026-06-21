import { useEffect, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mountain, AlertTriangle } from 'lucide-react';
import { useAuth } from '@/src/lib/auth';

export default function AdminLogin() {
  const { signIn, signUp, session, isAdmin, loading, configured, refresh } = useAuth();
  const navigate = useNavigate();

  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');
  const [busy, setBusy] = useState(false);

  // Já logado e admin → vai pro painel
  useEffect(() => {
    if (!loading && session && isAdmin) navigate('/admin/dashboard', { replace: true });
  }, [loading, session, isAdmin, navigate]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setInfo('');
    setBusy(true);
    try {
      if (mode === 'login') {
        await signIn(email, password);
      } else {
        await signUp(email, password);
        setInfo('Conta criada! Se o e-mail estiver na lista de admins, você já tem acesso.');
      }
      await refresh();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Erro ao autenticar.';
      setError(traduzErro(msg));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-coffee bg-texture px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-vibrant-orange rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
            <Mountain className="text-white" size={26} />
          </div>
          <h1 className="text-2xl font-extrabold uppercase tracking-tighter text-sand">
            Painel da Cabana
          </h1>
          <p className="text-sand/50 text-xs font-bold uppercase tracking-widest mt-1">
            Acesso restrito
          </p>
        </div>

        {!configured && (
          <div className="bg-vibrant-orange/10 border border-vibrant-orange/30 rounded-2xl p-4 mb-6 flex gap-3">
            <AlertTriangle className="text-vibrant-orange shrink-0 mt-0.5" size={18} />
            <p className="text-sand/80 text-xs leading-relaxed">
              O Supabase ainda não está configurado. Siga o arquivo{' '}
              <strong>SETUP.md</strong> e defina as variáveis de ambiente para ativar o login.
            </p>
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="bg-sand rounded-[2rem] p-8 shadow-2xl space-y-5"
        >
          <div className="flex gap-2 bg-coffee/5 p-1 rounded-full">
            <button
              type="button"
              onClick={() => setMode('login')}
              className={`flex-1 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-colors ${
                mode === 'login' ? 'bg-coffee text-sand' : 'text-coffee/50'
              }`}
            >
              Entrar
            </button>
            <button
              type="button"
              onClick={() => setMode('signup')}
              className={`flex-1 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-colors ${
                mode === 'signup' ? 'bg-coffee text-sand' : 'text-coffee/50'
              }`}
            >
              Primeiro acesso
            </button>
          </div>

          <div>
            <label className="block text-[10px] font-black uppercase tracking-widest text-coffee/50 mb-2">
              E-mail
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-white border border-coffee/10 text-coffee font-medium focus:outline-none focus:border-vibrant-orange transition-colors"
              placeholder="voce@email.com"
            />
          </div>

          <div>
            <label className="block text-[10px] font-black uppercase tracking-widest text-coffee/50 mb-2">
              Senha
            </label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-white border border-coffee/10 text-coffee font-medium focus:outline-none focus:border-vibrant-orange transition-colors"
              placeholder="••••••••"
            />
          </div>

          {error && (
            <p className="text-sm text-terracotta font-bold bg-terracotta/10 rounded-xl px-4 py-3">
              {error}
            </p>
          )}
          {info && (
            <p className="text-sm text-coffee/70 font-medium bg-vibrant-orange/10 rounded-xl px-4 py-3">
              {info}
            </p>
          )}

          <button
            type="submit"
            disabled={busy || !configured}
            className="w-full bg-vibrant-orange text-white py-4 rounded-xl font-black uppercase tracking-widest text-xs shadow-lg hover:bg-terracotta transition-colors disabled:opacity-40"
          >
            {busy ? 'Aguarde...' : mode === 'login' ? 'Entrar' : 'Criar acesso'}
          </button>

          {mode === 'signup' && (
            <p className="text-[11px] text-coffee/40 leading-relaxed text-center">
              Seu e-mail precisa ter sido adicionado por um administrador para que o
              acesso funcione.
            </p>
          )}
        </form>
      </div>
    </div>
  );
}

function traduzErro(msg: string): string {
  const m = msg.toLowerCase();
  if (m.includes('invalid login')) return 'E-mail ou senha incorretos.';
  if (m.includes('already registered')) return 'Este e-mail já tem conta. Use "Entrar".';
  if (m.includes('email not confirmed'))
    return 'E-mail ainda não confirmado. Verifique sua caixa de entrada.';
  if (m.includes('password')) return 'Senha inválida (mínimo 6 caracteres).';
  return msg;
}
