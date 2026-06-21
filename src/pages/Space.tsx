import { motion } from 'motion/react';
import { Camera, Users, Coffee, ChevronLeft, ChevronRight, Info } from 'lucide-react';
import useEmblaCarousel from 'embla-carousel-react';
import { useCallback, useEffect, useState } from 'react';
import { cn } from '@/src/lib/utils';

const spaceDetails = [
  { 
    title: 'Vista da Varanda', 
    desc: 'Onde o café da manhã encontra o nascer do sol. Nossas varandas são portais para a imensidão da Baixada Fluminense, equipadas com redes e mesas para contemplação.',
    images: [
      'https://images.unsplash.com/photo-1542224566-6e85f2e6772f?q=80&w=1200',
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1200',
      'https://images.unsplash.com/photo-1502082553048-f009c37129b9?q=80&w=1200'
    ]
  },
  { 
    title: 'Área da Fogueira', 
    desc: 'O centro de energia ao entardecer. Noites estreladas, histórias compartilhadas e o calor do fogo que une os visitantes sob o céu da serra.',
    images: [
      'https://images.unsplash.com/photo-1518173946687-a4c8a9ba203c?q=80&w=1200',
      'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?q=80&w=1200',
      'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?q=80&w=1200'
    ]
  },
  { 
    title: 'Cozinha Comunitária', 
    desc: 'O coração pulsante e afetivo. Um espaço colaborativo totalmente equipado para preparar refeições, trocar temperos e fazer novas amizades.',
    images: [
      'https://images.unsplash.com/photo-1590603740183-980e7f988fbb?q=80&w=1200',
      'https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=1200',
      'https://images.unsplash.com/photo-1556911229-8d373453960c?q=80&w=1200'
    ]
  },
  { 
    title: 'Infraestrutura e Banheiros', 
    desc: 'Conforto rústico e limpeza absoluta. Mantemos nossos banheiros com chuveiro quente e áreas comuns sempre prontas para o seu bem-estar.',
    images: [
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=1200',
      'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?q=80&w=1200',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200'
    ]
  }
];

function ImageCarousel({ images }: { images: string[] }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
  }, [emblaApi, onSelect]);

  return (
    <div className="relative group">
      <div className="overflow-hidden rounded-[2.5rem] shadow-2xl bg-coffee/5" ref={emblaRef}>
        <div className="flex">
          {images.map((src, index) => (
            <div className="flex-[0_0_100%] min-w-0" key={index}>
              <img 
                src={src} 
                alt={`Image ${index + 1}`} 
                className="w-full h-[500px] object-cover"
              />
            </div>
          ))}
        </div>
      </div>
      
      {/* Controls */}
      <button 
        onClick={scrollPrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-white/90 backdrop-blur rounded-full text-coffee shadow-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-terracotta hover:text-white"
      >
        <ChevronLeft size={20} />
      </button>
      <button 
        onClick={scrollNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-white/90 backdrop-blur rounded-full text-coffee shadow-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-terracotta hover:text-white"
      >
        <ChevronRight size={20} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
        {images.map((_, index) => (
          <div 
            key={index}
            className={cn(
              "w-2 h-2 rounded-full transition-all",
              selectedIndex === index ? "bg-vibrant-orange w-6" : "bg-white/50"
            )}
          />
        ))}
      </div>
    </div>
  );
}

export default function Space() {
  return (
    <div className="pb-24">
      {/* Hero */}
      <section className="bg-terracotta py-24 text-sand text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')] opacity-10"></div>
        <div className="container mx-auto px-4 max-w-4xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="text-[10px] uppercase tracking-[0.4em] font-black opacity-60 mb-4 block underline decoration-vibrant-orange underline-offset-8">Exploração Visual</span>
            <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 uppercase tracking-tighter">Nosso Espaço</h1>
            <p className="text-lg md:text-xl font-medium text-sand/80 leading-relaxed italic max-w-2xl mx-auto">
              "Um ambiente onde o rústico abraça o colaborativo, criando memórias em cada detalhe da infraestrutura."
            </p>
          </motion.div>
        </div>
      </section>

      {/* Architecture Intro */}
      <section className="container mx-auto px-4 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 order-2 lg:order-1">
            <h2 className="text-4xl font-display font-bold text-coffee uppercase tracking-tight">Arquitetura da Terra</h2>
            <div className="space-y-6 text-coffee/70 leading-relaxed text-lg font-medium">
              <p>
                A Cabana do Vulcão foi construída respeitando a orografia do Maciço. Utilizamos materiais que conversam com a Mata Atlântica, garantindo que o local seja uma extensão da própria serra.
              </p>
              <p>
                Aqui, a privacidade e a colaboração caminham juntas. Áreas sociais integradas convidam à troca de experiências entre trilheiros e amantes da natureza.
              </p>
            </div>
            <div className="flex flex-wrap gap-6 pt-4">
              <div className="flex items-center space-x-3 text-terracotta bg-terracotta/5 px-6 py-3 rounded-2xl border border-terracotta/10">
                <Users size={20} />
                <span className="font-black text-xs uppercase tracking-widest">Colaborativo</span>
              </div>
              <div className="flex items-center space-x-3 text-terracotta bg-terracotta/5 px-6 py-3 rounded-2xl border border-terracotta/10">
                <Coffee size={20} />
                <span className="font-black text-xs uppercase tracking-widest">Afetivo</span>
              </div>
            </div>
          </div>
          <div className="relative order-1 lg:order-2">
            <div className="absolute -inset-4 bg-terracotta/10 rounded-[3rem] transform rotate-3"></div>
            <img 
              src="https://images.unsplash.com/photo-1473163928189-3f40dd5305b7?q=80&w=1200" 
              alt="Architecture detail" 
              className="relative rounded-[2.5rem] shadow-2xl z-10 w-full h-[500px] object-cover"
            />
          </div>
        </div>
      </section>

      {/* Detailed Sections with Carousels */}
      <section className="bg-sand/50 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-24 max-w-2xl mx-auto">
            <Camera className="mx-auto text-vibrant-orange mb-6" size={40} />
            <h2 className="text-5xl font-display font-bold text-coffee mb-4">Cada Canto, Uma História</h2>
            <p className="text-coffee/50 uppercase tracking-widest text-[11px] font-bold">Deslize para ver mais fotos de cada área</p>
          </div>

          <div className="space-y-40">
            {spaceDetails.map((area, idx) => (
              <div key={idx} className={cn(
                "flex flex-col gap-12 lg:items-center",
                idx % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
              )}>
                <div className="lg:w-1/2 space-y-8">
                  <div className="inline-flex items-center space-x-3 text-vibrant-orange mb-2">
                    <Info size={16} className="animate-pulse" />
                    <span className="text-[11px] font-black uppercase tracking-[0.3em]">Ambiente {idx + 1}</span>
                  </div>
                  <h3 className="text-4xl md:text-5xl font-display font-bold text-coffee uppercase leading-tight">
                    {area.title}
                  </h3>
                  <p className="text-lg md:text-xl text-coffee/70 leading-relaxed font-medium">
                    {area.desc}
                  </p>
                  <div className="pt-4 h-px bg-coffee/10 w-full"></div>
                </div>
                
                <div className="lg:w-1/2">
                   <motion.div
                     initial={{ opacity: 0, scale: 0.95 }}
                     whileInView={{ opacity: 1, scale: 1 }}
                     viewport={{ once: true }}
                     transition={{ duration: 0.6 }}
                   >
                     <ImageCarousel images={area.images} />
                   </motion.div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="container mx-auto px-4 py-24 text-center">
        <div className="bg-coffee text-sand p-16 rounded-[4rem] shadow-2xl relative overflow-hidden group">
          <div className="absolute inset-0 bg-terracotta/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-4xl font-display font-bold mb-8 italic">Sentiu a energia?</h2>
            <p className="text-sand/70 text-lg mb-10 leading-relaxed uppercase tracking-wide">
              A Serra do Vulcão está esperando por você. O espaço é rústico, o café é quente e a vista é inesquecível.
            </p>
            <a 
              href="https://wa.me/5521970134038"
              className="inline-block bg-vibrant-orange text-white px-12 py-5 rounded-full font-black uppercase tracking-widest text-sm shadow-xl hover:scale-105 transition-all"
            >
              Planejar Minha Visita
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

