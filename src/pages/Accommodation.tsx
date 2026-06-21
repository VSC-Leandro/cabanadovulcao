import { Link } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Tent, Home, CheckCircle2, Phone, Sparkles } from 'lucide-react';

const accommodationTypes = [
  {
    id: 'camping',
    title: 'Área de Camping',
    icon: Tent,
    desc: 'O contato mais direto com a terra. Nossa área de camping oferece o equilíbrio perfeito entre aventura selvagem e infraestrutura de suporte.',
    features: [
      'Espaço amplo para barracas',
      'Pontos de energia próximos',
      'Cozinha comunitária completa',
      'Banheiros com chuveiro quente',
      'Área de fogueira integrada'
    ],
    image: 'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?q=80&w=1200'
  },
  {
    id: 'chale',
    title: 'Chalés do Vulcão',
    icon: Home,
    desc: 'O aconchego em meio à serra. Nossos chalés proporcionam privacidade e o conforto interno necessário para uma noite revigorante.',
    features: [
      'Cama de casal confortável',
      'Vista panorâmica da varanda',
      'Roupa de cama inclusa',
      'Banheiro privativo',
      'Decoração rústica artesanal'
    ],
    image: 'https://images.unsplash.com/photo-1473163928189-3f40dd5305b7?q=80&w=1200'
  }
];

export default function Accommodation() {
  return (
    <div className="pb-24">
      <section className="relative h-[60vh] flex items-center justify-center">
        <img 
          src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2000" 
          alt="Mountains" 
          className="absolute inset-0 w-full h-full object-cover brightness-50"
        />
        <div className="relative z-10 text-center text-sand px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="uppercase tracking-[0.3em] text-sm font-bold text-vibrant-orange mb-4 block">Pernoite na Serra</span>
            <h1 className="text-5xl md:text-7xl font-display font-bold mb-6">Hospedagem</h1>
            <p className="text-xl md:text-2xl font-light italic text-sand/80 max-w-2xl mx-auto">
              Escolha sua forma de imersão e deixe o som da mata embalar seu sono.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-24">
        <div className="space-y-32">
          {accommodationTypes.map((type, idx) => (
            <div 
              key={type.id} 
              className={`flex flex-col ${idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-16 items-center`}
            >
              <motion.div 
                initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex-1 space-y-8"
              >
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-terracotta rounded-2xl text-sand">
                    <type.icon size={32} />
                  </div>
                  <h2 className="text-4xl font-display font-bold text-coffee uppercase">{type.title}</h2>
                </div>
                <p className="text-xl text-coffee/70 leading-relaxed">
                  {type.desc}
                </p>
                <ul className="space-y-4 pt-4">
                  {type.features.map(f => (
                    <li key={f} className="flex items-center space-x-3 text-coffee/80">
                      <CheckCircle2 size={20} className="text-vibrant-orange flex-shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-6">
                  <a 
                    href="https://wa.me/5521970134038"
                    className="inline-flex items-center space-x-3 bg-coffee text-sand px-8 py-4 rounded-full font-bold hover:bg-terracotta transition-all shadow-xl hover:scale-105"
                  >
                    <Phone size={20} />
                    <span>Consultar Disponibilidade</span>
                  </a>
                </div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="flex-1 relative group"
              >
                <div className="absolute -inset-4 bg-clay-light rounded-[3rem] transform -rotate-1 group-hover:rotate-0 transition-transform"></div>
                <div className="relative overflow-hidden rounded-[2.5rem] shadow-2xl">
                  <img 
                    src={type.image} 
                    alt={type.title} 
                    className="w-full h-[500px] object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-6 right-6 bg-sand/90 backdrop-blur px-4 py-2 rounded-full text-xs font-black text-terracotta uppercase tracking-widest flex items-center space-x-2">
                    <Sparkles size={14} />
                    <span>Favorito dos trilheiros</span>
                  </div>
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-terracotta py-24 text-sand">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-8">Vivencie a Serra como ela é.</h2>
          <p className="text-xl text-sand/80 font-light mb-12">
            Independentemente da sua escolha, a energia renovadora da montanha estará presente em cada detalhe da sua estadia.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link to="/como-chegar" className="border-2 border-sand/30 hover:border-sand px-8 py-4 rounded-full font-bold transition-all">
              Ver Como Chegar
            </Link>
            <a href="https://wa.me/5521970134038" className="bg-vibrant-orange px-8 py-4 rounded-full font-bold hover:scale-105 transition-all shadow-xl">
              Garantir minha vaga
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
