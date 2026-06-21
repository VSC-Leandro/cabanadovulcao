import { motion } from 'motion/react';
import { Utensils, Download, Clock, CreditCard, Flame } from 'lucide-react';
import { MENU_DATA } from '@/src/constants';

export default function Restaurant() {
  return (
    <div className="pb-24">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center">
        <img 
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2000" 
          alt="Gastronomia regional" 
          className="absolute inset-0 w-full h-full object-cover brightness-50"
        />
        <div className="relative z-10 text-center text-sand px-4">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
            <h1 className="text-5xl md:text-7xl font-display font-bold mb-6">Bar e Restaurante</h1>
            <p className="text-xl md:text-2xl font-light italic text-sand/80 max-w-2xl mx-auto">
              Comida com afeto, feita no tempo da serra e com o tempero da nossa terra.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Intro block */}
      <section className="container mx-auto px-4 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative overflow-hidden rounded-[2.5rem] shadow-2xl h-[400px]">
             <img 
               src="https://images.unsplash.com/photo-1606787366850-de6330128bfc?q=80&w=1200" 
               alt="Cooking food" 
               className="w-full h-full object-cover"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
               <div className="flex items-center space-x-3 text-sand">
                  <Flame className="text-vibrant-orange animate-pulse" />
                  <span className="font-bold uppercase tracking-widest text-sm text-sand/90">Sabor de Lenha</span>
               </div>
             </div>
          </div>
          <div className="space-y-8">
            <h2 className="text-4xl font-display font-bold text-coffee uppercase">Sabor de Afeto</h2>
            <div className="space-y-4 text-coffee/70 text-lg leading-relaxed">
              <p>
                Nosso restaurante é um convite para desacelerar. O preparo começa cedo, com ingredientes selecionados e o fogo que aquece não só a comida, mas as conversas.
              </p>
              <p>
                Da nossa famosa Feijoada completa à regionalidade da Vaca Atolada, cada prato é uma história contada em sabores.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6 pt-4 border-t border-coffee/10">
              <div className="flex items-center space-x-3 text-coffee">
                <Clock className="text-terracotta" size={20} />
                <span className="text-sm font-medium">Preparo autêntico</span>
              </div>
              <div className="flex items-center space-x-3 text-coffee">
                <CreditCard className="text-terracotta" size={20} />
                <span className="text-sm font-medium">PIX, Dinheiro ou Cartão</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Menu */}
      <section className="bg-clay-light/40 py-24">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-16">
            <span className="text-vibrant-orange font-black uppercase tracking-[0.4em] text-xs mb-4 block">Nossa Cozinha</span>
            <h2 className="text-5xl font-display font-bold text-coffee">Cardápio Completo</h2>
            <div className="flex justify-center mt-8">
              <button className="flex items-center space-x-2 bg-coffee text-sand px-6 py-3 rounded-full hover:bg-terracotta transition-all text-sm font-bold shadow-lg">
                <Download size={18} />
                <span>BAIXAR PDF</span>
              </button>
            </div>
          </div>

          <div className="space-y-20">
            {Object.entries(MENU_DATA).map(([category, items]) => (
              <div key={category}>
                <div className="flex items-center space-x-4 mb-10">
                   <div className="h-px bg-coffee/10 flex-grow"></div>
                   <h3 className="text-2xl font-display font-bold text-terracotta uppercase tracking-[0.2em]">{category}</h3>
                   <div className="h-px bg-coffee/10 flex-grow"></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-10">
                  {items.map((item, idx) => (
                    <motion.div 
                      key={idx}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      className="group"
                    >
                      <div className="flex justify-between items-baseline mb-2">
                        <h4 className="font-bold text-lg uppercase tracking-tight text-coffee group-hover:text-vibrant-orange transition-colors">
                          {item.name}
                        </h4>
                        <div className="flex-grow border-b border-dotted border-coffee/20 mx-4"></div>
                        <span className="font-bold text-terracotta whitespace-nowrap">
                          R${item.price}
                        </span>
                      </div>
                      {item.description && (
                        <p className="text-coffee/60 text-sm leading-relaxed mb-1">
                          {item.description}
                        </p>
                      )}
                      {item.details && (
                        <span className="text-[10px] font-black uppercase tracking-widest text-vibrant-orange">
                          {item.details}
                        </span>
                      )}
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-24 p-12 bg-terracotta rounded-[3rem] text-sand text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Utensils size={120} />
            </div>
            <h3 className="text-3xl font-display font-bold mb-6">Decolonizar é um Movimento</h3>
            <p className="text-lg text-sand/80 max-w-2xl mx-auto italic">
              "Um movimento de apropriação da história e da cultura a partir da perspectiva histórica dos povos originários, sendo eles os povos indígenas e os africanos."
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
