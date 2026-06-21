import { motion, AnimatePresence } from 'motion/react';
import { Mountain, Utensils, Home as HomeIcon, Truck, ChevronDown, ChevronUp, Instagram, ExternalLink } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/src/lib/utils';
import { listPublishedPosts, type Post } from '@/src/lib/api';

// Mostrado quando ainda não há publicações cadastradas no Supabase.
const FALLBACK_POSTS = [
  {
    slug: '',
    title: 'Novo Cardápio de Inverno',
    excerpt: 'Sopas e caldos servidos no fogão a lenha...',
  },
  {
    slug: '',
    title: 'Expedição ao Topo do Vulcão',
    excerpt: 'Abertas as vagas para o próximo feriado...',
  },
];

const pillars = [
  { 
    title: 'Ecoturismo', 
    icon: Mountain, 
    path: '/a-serra-do-vulcao', 
    color: 'bg-terracotta',
    desc: 'Trilhas e cachoeiras guiadas.',
    image: 'https://images.unsplash.com/photo-1542224566-6e85f2e6772f?q=80&w=800'
  },
  { 
    title: 'Restaurante', 
    icon: Utensils, 
    path: '/restaurante', 
    color: 'bg-vibrant-orange',
    desc: 'Gastronomia regional afetiva.',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=800'
  },
  { 
    title: 'Hospedagem', 
    icon: HomeIcon, 
    path: '/hospedagem', 
    color: 'bg-coffee',
    desc: 'Chalés e Camping imersivo.',
    image: 'https://images.unsplash.com/photo-1473163928189-3f40dd5305b7?q=80&w=800'
  },
  { 
    title: 'Transporte', 
    icon: Truck, 
    path: '/como-chegar', 
    color: 'bg-terracotta',
    desc: 'Subida de gaiola Pé na Serra.',
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bd?q=80&w=800'
  },
];

const faqs = [
  { question: 'Como faço uma reserva?', answer: 'As reservas são feitas exclusivamente via WhatsApp pelo número (21) 97013-4038.' },
  { question: 'Quais os horários de funcionamento?', answer: 'Qui, Sex e Dom: 8h às 17h. Sáb: 8h às 00h (Cozinha fecha às 22h). Feriados: 8h às 17h.' },
  { question: 'Aceitam cartão?', answer: 'Aceitamos PIX, Dinheiro e Cartão Físico (não aceitamos aproximação).' },
  { question: 'Pode levar animal?', answer: 'Sim, somos um espaço pet-friendly, desde que os animais estejam sob supervisão dos tutores.' },
];

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [recentPosts, setRecentPosts] = useState<Post[]>([]);

  useEffect(() => {
    listPublishedPosts(3)
      .then(setRecentPosts)
      .catch(() => setRecentPosts([]));
  }, []);

  const newsItems =
    recentPosts.length > 0
      ? recentPosts.slice(0, 2).map((p) => ({
          slug: p.slug,
          title: p.title,
          excerpt: p.excerpt || '',
        }))
      : FALLBACK_POSTS;

  return (
    <div className="flex flex-col gap-6 px-4 md:px-8 py-6 pb-20 relative overflow-hidden">
      {/* Background Accents */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-terracotta opacity-5 rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

      {/* Hero & Recent News Split */}
      <div className="flex flex-col lg:flex-row gap-6 h-auto lg:h-[350px]">
        <div className="lg:w-2/3 relative rounded-[2rem] overflow-hidden group min-h-[300px]">
          <img 
            src="https://images.unsplash.com/photo-1542224566-6e85f2e6772f?q=80&w=2000" 
            alt="Hero background" 
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-coffee via-coffee/20 to-transparent opacity-80"></div>
          <div className="absolute inset-0 bg-terracotta/20"></div>
          <div className="absolute bottom-8 left-8 text-white pr-8">
            <h1 className="text-4xl md:text-6xl font-extrabold uppercase leading-[0.95] mb-4 tracking-tighter">
              Onde o fogo da terra<br/>encontra a alma da serra
            </h1>
            <p className="text-sm md:text-base text-white/80 max-w-md font-medium">
              Explore a natureza exuberante da Mata Atlântica e sinta a energia da Baixada Fluminense.
            </p>
          </div>
          <div className="absolute top-6 right-6 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-[10px] text-white uppercase tracking-widest font-bold">
            Destaque da Semana
          </div>
        </div>
        
        <div className="lg:w-1/3 bg-terracotta rounded-[2rem] p-8 text-white flex flex-col justify-between shadow-xl">
          <div>
            <h3 className="text-[10px] uppercase tracking-[0.2em] font-black opacity-60 mb-6">Publicações Recentes</h3>
            <div className="space-y-6">
              {newsItems.map((item, idx) => {
                const inner = (
                  <>
                    <p className="text-sm font-bold uppercase tracking-tight mb-1">{item.title}</p>
                    <p className="text-[11px] opacity-70 leading-relaxed italic line-clamp-2">{item.excerpt}</p>
                  </>
                );
                return item.slug ? (
                  <Link
                    key={idx}
                    to={`/novidades/${item.slug}`}
                    className={cn('block hover:opacity-100 transition-opacity', idx === 0 && 'border-b border-white/20 pb-4')}
                  >
                    {inner}
                  </Link>
                ) : (
                  <div key={idx} className={cn(idx === 0 && 'border-b border-white/20 pb-4')}>
                    {inner}
                  </div>
                );
              })}
            </div>
          </div>
          <Link to="/novidades" className="text-[10px] font-black uppercase tracking-widest underline underline-offset-4 mt-8 hover:text-sand transition-colors">
            Ver todas as notícias
          </Link>
        </div>
      </div>

      {/* Core Navigation Blocks (The Heart) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {pillars.map((pillar) => (
          <div
            key={pillar.title}
            className="aspect-square bg-white rounded-[2.5rem] border border-coffee/5 flex flex-col overflow-hidden hover:border-vibrant-orange hover:shadow-2xl hover:-translate-y-2 transition-all cursor-pointer shadow-sm group"
          >
            {/* Image Top - Smaller section */}
            <div className="h-[38%] overflow-hidden relative">
              <img 
                src={pillar.image} 
                alt={pillar.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-coffee/20 to-transparent"></div>
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur p-2.5 rounded-xl text-terracotta shadow-md flex items-center justify-center">
                <pillar.icon size={20} />
              </div>
            </div>

            {/* Content Bottom - Larger section */}
            <div className="h-[62%] p-8 flex flex-col justify-between">
              <div>
                <h4 className="font-extrabold uppercase text-xs tracking-[0.2em] mb-3 text-coffee group-hover:text-vibrant-orange transition-colors">
                  {pillar.title}
                </h4>
                <p className="text-[11px] text-coffee/60 font-medium leading-relaxed line-clamp-2 md:line-clamp-3">
                  {pillar.desc}
                </p>
              </div>
              <Link
                to={pillar.path}
                className="w-full bg-coffee text-white text-center py-3.5 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-vibrant-orange transition-all shadow-lg hover:shadow-vibrant-orange/20"
              >
                Explorar
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Section: Instagram & FAQ */}
      <div className="flex flex-col lg:grid lg:grid-cols-3 gap-6 flex-1 min-h-[400px]">
        <div className="lg:col-span-2 flex flex-col gap-4">
          <div className="flex justify-between items-center mb-2">
            <h5 className="text-[10px] font-black uppercase tracking-[0.2em] opacity-40">No Instagram @cabanadovulcao</h5>
            <div className="flex gap-2">
              <div className="w-2 h-2 rounded-full bg-vibrant-orange"></div>
              <div className="w-2 h-2 rounded-full bg-coffee/10"></div>
              <div className="w-2 h-2 rounded-full bg-coffee/10"></div>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 flex-grow h-full">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-coffee/5 rounded-2xl overflow-hidden relative group aspect-square lg:aspect-auto">
                <img 
                  src={`https://images.unsplash.com/photo-154${10 + i}224566-6e85f2e6772f?q=80&w=400`} 
                  alt="Feed item" 
                  className="w-full h-full object-cover transition-transform group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-terracotta/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                   <Instagram className="text-white" size={20} />
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="flex flex-col gap-4">
          <h5 className="text-[10px] font-black uppercase tracking-[0.2em] opacity-40">Perguntas Frequentes</h5>
          <div className="space-y-3">
            {faqs.slice(0, 3).map((faq, idx) => (
              <div 
                key={idx}
                className="bg-white rounded-2xl p-5 border border-coffee/5 shadow-sm cursor-pointer hover:border-vibrant-orange/30 transition-all group"
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <div className="flex justify-between items-center">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-coffee/80">{faq.question}</span>
                  <span className={cn("text-vibrant-orange transition-transform duration-300", openFaq === idx && "rotate-45")}>+</span>
                </div>
                <AnimatePresence>
                  {openFaq === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="text-[11px] text-coffee/50 pt-4 leading-relaxed font-medium lowercase first-letter:uppercase">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Partners Strip - Home Only */}
      <div className="bg-sand pt-16 pb-20 border-t border-coffee/5">
        <div className="container mx-auto px-4 text-center">
          <h4 className="text-lg md:text-xl font-black uppercase tracking-[0.5em] text-terracotta mb-14">Nossos Parceiros</h4>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-700">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-coffee max-w-[200px] leading-relaxed">Instituto EAE - Educação Ambiental e Ecoturismo</span>
            <span className="text-3xl font-black uppercase tracking-tighter italic text-coffee">Visão Coop</span>
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-coffee max-w-[200px] leading-relaxed">NUPDEC Brigada Florestal Voluntária de Nova Iguaçu - RJ</span>
          </div>
        </div>
      </div>
    </div>
  );
}
