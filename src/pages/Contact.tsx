import { motion } from 'motion/react';
import { MapPin, Truck, Footprints, Info, Map as MapIcon, Phone } from 'lucide-react';

export default function Contact() {
  return (
    <div className="pb-24">
      {/* Header section */}
      <section className="bg-coffee py-24 text-sand text-center">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
             <h1 className="text-5xl md:text-7xl font-display font-bold mb-6">Como Chegar?</h1>
             <p className="text-xl font-light text-sand/60 max-w-2xl mx-auto italic">
               Sua jornada para o coração da serra começa aqui. Escolha seu caminho.
             </p>
          </motion.div>
        </div>
      </section>

      {/* Map visualization */}
      <section className="container mx-auto px-4 -mt-16 mb-24">
        <div className="bg-sand rounded-[3rem] shadow-2xl overflow-hidden border border-coffee/5 flex flex-col lg:flex-row min-h-[500px]">
           <div className="flex-grow bg-clay-light/50 relative flex items-center justify-center min-h-[300px]">
              {/* This would be an interactive map iframe in a real production app */}
              <div className="text-center p-8">
                 <div className="w-20 h-20 bg-vibrant-orange rounded-full mx-auto flex items-center justify-center animate-bounce mb-6 shadow-xl">
                    <MapPin className="text-sand" size={32} />
                 </div>
                 <h3 className="text-2xl font-display font-bold text-coffee mb-2">Cabana do Vulcão</h3>
                 <p className="text-coffee/60">Serra do Vulcão, Nova Iguaçu - RJ</p>
                 <a 
                   href="https://maps.google.com/?q=Cabana+do+Vulcão" 
                   target="_blank"
                   className="mt-6 inline-flex items-center space-x-2 bg-coffee text-sand px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest hover:bg-terracotta transition-colors"
                 >
                    <MapIcon size={14} />
                    <span>Abrir no Google Maps</span>
                 </a>
              </div>
           </div>
           <div className="lg:w-96 bg-terracotta p-10 text-sand flex flex-col justify-center">
              <div className="space-y-8">
                 <div>
                    <h4 className="font-bold uppercase tracking-widest text-xs text-sand/60 mb-4 flex items-center space-x-2">
                       <Info size={14} />
                       <span>Ponto de Encontro</span>
                    </h4>
                    <p className="text-lg font-medium leading-relaxed">
                       A subida motorizada tem ponto de partida fixo na base da trilha. Entre em contato para localização exata.
                    </p>
                 </div>
                 <div className="bg-sand/10 p-6 rounded-2xl">
                    <h4 className="font-bold text-sm mb-2">Dúvidas Frequentes</h4>
                    <p className="text-sm text-sand/70">
                       A estrada é íngreme. Recomendamos o uso do transporte local se você não possui veículo 4x4.
                    </p>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* Two Paths Side-by-Side */}
      <section className="container mx-auto px-4 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {/* Path 1: Walk */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-clay-light/30 rounded-[3rem] p-12 border border-coffee/5 flex flex-col justify-between"
          >
             <div className="space-y-8">
                <div className="w-16 h-16 bg-sand rounded-2xl flex items-center justify-center text-coffee shadow-sm">
                   <Footprints size={32} />
                </div>
                <div>
                   <h2 className="text-4xl font-display font-bold text-coffee mb-6">Subida a Pé</h2>
                   <p className="text-lg text-coffee/70 leading-relaxed">
                     Para os amantes de um bom desafio físico. Uma caminhada contemplativa pela trilha principal que leva cerca de 1h a 1h30 dependendo do ritmo.
                   </p>
                </div>
                <ul className="space-y-4">
                   <li className="flex items-center space-x-3 text-coffee/80">
                      <div className="w-1.5 h-1.5 bg-terracotta rounded-full"></div>
                      <span>Nível de esforço: Médio/Alto</span>
                   </li>
                   <li className="flex items-center space-x-3 text-coffee/80">
                      <div className="w-1.5 h-1.5 bg-terracotta rounded-full"></div>
                      <span>Trilha aberta e sinalizada</span>
                   </li>
                   <li className="flex items-center space-x-3 text-coffee/80">
                      <div className="w-1.5 h-1.5 bg-terracotta rounded-full"></div>
                      <span>Vista privilegiada da encosta</span>
                   </li>
                </ul>
             </div>
             <div className="mt-12 pt-8 border-t border-coffee/10 italic text-coffee/50">
                Lembre de levar água e protetor solar.
             </div>
          </motion.div>

          {/* Path 2: Transport */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-vibrant-orange rounded-[3rem] p-12 text-sand flex flex-col justify-between shadow-xl"
          >
             <div className="space-y-8">
                <div className="w-16 h-16 bg-sand/20 rounded-2xl flex items-center justify-center text-sand shadow-inner backdrop-blur-sm">
                   <Truck size={32} />
                </div>
                <div>
                   <span className="inline-block bg-coffee text-sand px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest mb-4">Recomendado</span>
                   <h2 className="text-4xl font-display font-bold mb-6">Transporte Gaiola</h2>
                   <p className="text-lg text-sand/80 leading-relaxed">
                     A forma mais segura e divertida de subir! Conectamos você ao grupo <span className="font-bold text-sand underline decoration-coffee underline-offset-4">Pé na Serra</span>, especialistas na tração motorizada do Maciço.
                   </p>
                </div>
                <div className="space-y-4 bg-coffee/20 p-6 rounded-2xl border border-sand/10">
                   <div className="flex flex-col space-y-1">
                      <span className="text-xs uppercase font-black text-sand/60">Horários de Saída</span>
                      <span className="font-bold">Solicitar via agendamento prévio</span>
                   </div>
                   <div className="flex flex-col space-y-1">
                      <span className="text-xs uppercase font-black text-sand/60">Capacidade</span>
                      <span className="font-bold">Até 4 passageiros por veículo</span>
                   </div>
                </div>
             </div>
             <div className="mt-12">
                <a 
                  href="https://wa.me/5521970134038"
                  className="w-full bg-sand text-vibrant-orange py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-sm flex items-center justify-center space-x-3 hover:bg-coffee hover:text-sand transition-all shadow-xl group"
                >
                   <Phone size={18} />
                   <span>Agendar Transporte</span>
                </a>
             </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
