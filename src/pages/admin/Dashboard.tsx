import { useEffect, useState } from 'react';
import { Eye, TrendingUp, FileText, CheckCircle } from 'lucide-react';
import { getMetrics, type Metrics } from '@/src/lib/api';

const PATH_LABELS: Record<string, string> = {
  '/': 'Home',
  '/nosso-espaco': 'Nosso Espaço',
  '/hospedagem': 'Hospedagem',
  '/restaurante': 'Restaurante',
  '/a-serra-do-vulcao': 'A Serra do Vulcão',
  '/como-chegar': 'Como Chegar',
  '/novidades': 'Novidades',
};

function label(path: string) {
  if (PATH_LABELS[path]) return PATH_LABELS[path];
  if (path.startsWith('/novidades/')) return 'Post: ' + path.replace('/novidades/', '');
  return path;
}

export default function Dashboard() {
  const [metrics, setMetrics] = useState<Metrics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getMetrics()
      .then(setMetrics)
      .catch((e) => setError(e instanceof Error ? e.message : 'Erro ao carregar métricas.'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <p className="text-coffee/40 font-bold uppercase tracking-widest text-sm">Carregando métricas...</p>;
  }

  if (error || !metrics) {
    return (
      <div className="bg-white rounded-2xl p-8 border border-coffee/5">
        <p className="text-terracotta font-bold">{error || 'Sem dados.'}</p>
      </div>
    );
  }

  const maxDaily = Math.max(1, ...metrics.daily.map((d) => d.views));
  const cards = [
    { label: 'Acessos hoje', value: metrics.today, icon: Eye, color: 'bg-vibrant-orange' },
    { label: 'Últimos 7 dias', value: metrics.last7, icon: TrendingUp, color: 'bg-terracotta' },
    { label: 'Total de acessos', value: metrics.total, icon: Eye, color: 'bg-coffee' },
    {
      label: 'Publicações',
      value: `${metrics.published_count}/${metrics.post_count}`,
      icon: FileText,
      color: 'bg-terracotta',
    },
  ];

  return (
    <div>
      <header className="mb-8">
        <h1 className="text-3xl font-extrabold uppercase tracking-tighter text-coffee">Métricas</h1>
        <p className="text-coffee/50 font-medium text-sm mt-1">Visão geral dos acessos ao site.</p>
      </header>

      {/* Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {cards.map((c) => (
          <div key={c.label} className="bg-white rounded-2xl p-6 border border-coffee/5 shadow-sm">
            <div className={`w-10 h-10 ${c.color} rounded-xl flex items-center justify-center mb-4`}>
              <c.icon className="text-white" size={18} />
            </div>
            <p className="text-3xl font-extrabold text-coffee tracking-tight">{c.value}</p>
            <p className="text-[10px] font-black uppercase tracking-widest text-coffee/40 mt-1">
              {c.label}
            </p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Gráfico diário */}
        <div className="bg-white rounded-2xl p-6 border border-coffee/5 shadow-sm">
          <h2 className="text-[10px] font-black uppercase tracking-widest text-coffee/40 mb-6">
            Acessos — últimos 14 dias
          </h2>
          {metrics.daily.length === 0 ? (
            <p className="text-coffee/30 text-sm font-medium py-8 text-center">Sem dados ainda.</p>
          ) : (
            <div className="flex items-end gap-1.5 h-40">
              {metrics.daily.map((d) => (
                <div key={d.day} className="flex-1 flex flex-col items-center gap-2 group">
                  <div className="w-full flex items-end h-full">
                    <div
                      className="w-full bg-vibrant-orange/80 group-hover:bg-vibrant-orange rounded-t-md transition-all relative"
                      style={{ height: `${(d.views / maxDaily) * 100}%` }}
                      title={`${d.views} acessos`}
                    >
                      <span className="absolute -top-5 left-1/2 -translate-x-1/2 text-[9px] font-bold text-coffee opacity-0 group-hover:opacity-100 transition-opacity">
                        {d.views}
                      </span>
                    </div>
                  </div>
                  <span className="text-[8px] text-coffee/30 font-bold">
                    {d.day.slice(8)}/{d.day.slice(5, 7)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Páginas mais vistas */}
        <div className="bg-white rounded-2xl p-6 border border-coffee/5 shadow-sm">
          <h2 className="text-[10px] font-black uppercase tracking-widest text-coffee/40 mb-6">
            Páginas mais visitadas
          </h2>
          {metrics.by_path.length === 0 ? (
            <p className="text-coffee/30 text-sm font-medium py-8 text-center">Sem dados ainda.</p>
          ) : (
            <div className="space-y-3">
              {metrics.by_path.slice(0, 8).map((p) => {
                const max = metrics.by_path[0].views || 1;
                return (
                  <div key={p.path}>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs font-bold text-coffee/70 truncate pr-2">
                        {label(p.path)}
                      </span>
                      <span className="text-xs font-black text-coffee">{p.views}</span>
                    </div>
                    <div className="h-2 bg-coffee/5 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-terracotta rounded-full"
                        style={{ width: `${(p.views / max) * 100}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2 mt-6 text-coffee/40">
        <CheckCircle size={14} />
        <p className="text-[11px] font-medium">
          Os acessos são contados automaticamente a cada visita às páginas públicas.
        </p>
      </div>
    </div>
  );
}
