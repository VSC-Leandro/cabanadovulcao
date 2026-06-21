import { motion } from 'motion/react';
import { Mountain as Peak, Compass, ShieldCheck, MapPin, ArrowRight } from 'lucide-react';

const activities = [
  { 
    title: 'Trilhas Guiadas', 
    desc: 'Explore o Maciço com guias especializados que conhecem cada atalho e história.',
    icon: Compass 
  },
  { 
    title: 'Cachoeiras', 
    desc: 'Descubra os véus de água escondidos no coração da Mata Atlântica.',
    icon: MapPin 
  },
  { 
    title: 'Conscientização', 
    desc: 'Turismo regenerativo focado na preservação da memória e do ecossistema.',
    icon: ShieldCheck 
  }
];

export default function Mountain() {
  return (
    <div className="pb-24">
      {/* Hero */}
      <section className="relative h-[70vh] flex items-center overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2000" 
          alt="Serra do Vulcão peak" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-coffee/80 via-coffee/40 to-transparent"></div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} className="max-w-2xl">
            <span className="inline-block bg-vibrant-orange text-sand px-4 py-1 rounded-full text-xs font-black uppercase tracking-[0.2em] mb-6">
              Território e Memória
            </span>
            <h1 className="text-5xl md:text-7xl font-display font-bold text-sand mb-8 leading-tight">
              A Serra do Vulcão <br /> é Ancestralidade.
            </h1>
            <p className="text-xl text-sand/80 leading-relaxed font-light mb-10">
              Mais que um destino, um espaço de reconexão. Mapeamos as trilhas e desvendamos a força da Mata Atlântica neste território único da Baixada Fluminense.
            </p>
            <a 
              href="https://wa.me/5521970134038"
              className="bg-sand text-coffee px-10 py-4 rounded-full font-bold hover:bg-vibrant-orange hover:text-sand transition-all inline-flex items-center space-x-3 group"
            >
              <span>Agendar Guia Especializado</span>
              <ArrowRight className="group-hover:translate-x-2 transition-transform" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Story section */}
      <section className="container mx-auto px-4 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2 space-y-12">
            <div className="space-y-6">
               <h2 className="text-4xl font-display font-bold text-coffee uppercase">O Maciço do Tinguá</h2>
               <div className="prose prose-lg text-coffee/80">
                  <p>
                    A Serra do Vulcão é um remanescente geológico e histórico de valor incalculável. Suas encostas guardam a memória da Baixada, desde os povos originários até a preservação atual da Mata Atlântica.
                  </p>
                  <p>
                    Nossa missão é promover um ecoturismo que educa e protege. Ao trilhar conosco, você não apenas contempla o relevo local, mas entende a importância hídrica e biológica de cada nascente e espécie que aqui habita.
                  </p>
               </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {activities.map((item, idx) => (
                <div key={idx} className="p-8 bg-clay-light/50 rounded-3xl border border-coffee/5 hover:border-terracotta/20 transition-colors group">
                  <div className="p-4 bg-terracotta/10 rounded-2xl w-fit mb-6 group-hover:bg-terracotta group-hover:text-sand transition-all">
                    <item.icon size={26} />
                  </div>
                  <h3 className="font-bold uppercase tracking-tight text-coffee mb-2">{item.title}</h3>
                  <p className="text-coffee/60 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-coffee text-sand p-10 rounded-[3rem] shadow-2xl space-y-8 flex flex-col justify-between">
            <div>
              <Peak className="text-vibrant-orange mb-6" size={40} />
              <h3 className="text-3xl font-display font-bold mb-4">Prepare sua Aventura</h3>
              <ul className="space-y-6 text-sand/70">
                <li className="flex items-start space-x-3">
                   <div className="w-1.5 h-1.5 bg-vibrant-orange rounded-full mt-2 flex-shrink-0"></div>
                   <span>Uso obrigatório de calçados fechados e adequados para trilha.</span>
                </li>
                <li className="flex items-start space-x-3">
                   <div className="w-1.5 h-1.5 bg-vibrant-orange rounded-full mt-2 flex-shrink-0"></div>
                   <span>Leve pelo menos 1,5L de água por pessoa.</span>
                </li>
                <li className="flex items-start space-x-3">
                   <div className="w-1.5 h-1.5 bg-vibrant-orange rounded-full mt-2 flex-shrink-0"></div>
                   <span>Respeite a sinalização e as orientações dos guias.</span>
                </li>
              </ul>
            </div>
            <div className="bg-sand/10 p-6 rounded-2xl border border-sand/10">
               <span className="block text-xs uppercase font-black text-vibrant-orange mb-2">Dica de mestre</span>
               <p className="text-sm italic">"O topo da serra revela um dos pores do sol mais bonitos de todo o estado. Não tenha pressa na descida."</p>
            </div>
          </div>
        </div>
      </section>

      {/* Landscape Gallery */}
      <section className="container mx-auto px-4 pb-24">
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          <img src="https://images.unsplash.com/photo-1502082553048-f009c37129b9?q=80&w=800" alt="Mata Atlantica" className="rounded-3xl w-full" />
          <img src="https://images.unsplash.com/photo-1542224566-6e85f2e6772f?q=80&w=800" alt="Trail path" className="rounded-3xl w-full" />
          <img src="https://images.unsplash.com/photo-1518173946687-a4c8a9ba203c?q=80&w=800" alt="Rocks" className="rounded-3xl w-full" />
          <img src="https://images.unsplash.com/photo-1590603740183-980e7f988fbb?q=80&w=800" alt="Nature close up" className="rounded-3xl w-full" />
        </div>
      </section>
    </div>
  );
}
