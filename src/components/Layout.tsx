import { Link } from 'react-router-dom';
import { Menu, X, Instagram, MapPin, Phone } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/lib/utils';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Nosso Espaço', path: '/nosso-espaco' },
  { name: 'Hospedagem', path: '/hospedagem' },
  { name: 'Restaurante', path: '/restaurante' },
  { name: 'A Serra do Vulcão', path: '/a-serra-do-vulcao' },
  { name: 'Novidades', path: '/novidades' },
  { name: 'Como Chegar?', path: '/como-chegar' },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-sand/90 backdrop-blur-sm border-b border-coffee/10">
      <nav className="container mx-auto px-8 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-4 group">
          <div className="w-10 h-10 bg-terracotta rounded-full flex items-center justify-center text-white font-bold transition-transform group-hover:scale-105 shadow-lg">
            CV
          </div>
          <span className="text-xl font-bold uppercase tracking-widest text-terracotta font-sans h-fit py-0">
            Cabana do Vulcão
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="text-[10px] font-bold uppercase tracking-widest hover:text-vibrant-orange transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <a
            href="https://wa.me/5521970134038"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2 bg-vibrant-orange text-white rounded-full font-bold uppercase text-[10px] tracking-widest shadow-lg shadow-vibrant-orange/20 hover:bg-terracotta transition-colors"
          >
            Reservar Agora
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden p-2 hover:bg-orange-900/20 rounded-lg transition-colors"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden absolute top-full left-0 w-full bg-terracotta border-t border-orange-800 shadow-2xl p-6"
          >
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-lg font-medium py-2 border-b border-orange-800/30"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <a
                href="https://wa.me/5521970134038"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-vibrant-orange text-center py-4 rounded-xl font-bold flex items-center justify-center space-x-2"
              >
                <Phone size={20} />
                <span>Faça sua Reserva</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-coffee text-sand/90">
      <div className="container mx-auto px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
          {/* Brand Column */}
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-bold uppercase tracking-tighter text-vibrant-orange mb-1">Cabana do Vulcão</h3>
              <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60">Bar · Restaurante · Hospedagem</p>
            </div>
            <p className="text-sm leading-relaxed opacity-70 font-medium">
              Refúgio rústico e acolhedor no alto da Serra do Vulcão. Um lugar para reconectar com a natureza, a cultura e o sabor da Mata Atlântica.
            </p>
          </div>

          {/* Navigation Column */}
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-vibrant-orange mb-8">Navegação</h4>
            <ul className="grid grid-cols-1 gap-4">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-sm font-bold uppercase tracking-widest hover:text-vibrant-orange transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/restaurante" className="text-sm font-bold uppercase tracking-widest hover:text-vibrant-orange transition-colors">
                  Cardápio
                </Link>
              </li>
            </ul>
          </div>

          {/* Hours Column */}
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-vibrant-orange mb-8">Horários</h4>
            <div className="space-y-6">
              <div>
                <p className="text-xs font-black uppercase tracking-widest mb-1">Qui, Sex e Dom</p>
                <p className="text-sm font-medium opacity-70">8h às 17h</p>
              </div>
              <div>
                <p className="text-xs font-black uppercase tracking-widest mb-1">Sábado e Feriados</p>
                <p className="text-sm font-medium opacity-70">8h às 00h</p>
              </div>
              <p className="text-[10px] italic opacity-50 leading-relaxed font-medium">
                Cozinha fecha às 16h (qui–dom)<br />
                e às 22h (sáb)
              </p>
            </div>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-vibrant-orange mb-8">Contato</h4>
            <div className="space-y-8">
              <a href="https://wa.me/5521970134038" target="_blank" className="flex items-start space-x-4 group">
                <div className="w-10 h-10 bg-white/5 rounded-2xl flex items-center justify-center group-hover:bg-vibrant-orange transition-colors">
                  <Phone size={18} className="text-vibrant-orange group-hover:text-white transition-colors" />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest opacity-60 mb-1">WhatsApp / PIX</p>
                  <p className="text-sm font-bold">(21) 97013-4038</p>
                </div>
              </a>
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-white/5 rounded-2xl flex items-center justify-center">
                  <span className="text-lg">✉️</span>
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest opacity-60 mb-1">E-mail</p>
                  <p className="text-sm font-bold">cabanadovulcao@gmail.com</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-white/5 rounded-2xl flex items-center justify-center">
                  <span className="text-lg">💳</span>
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest opacity-60 mb-1">Pagamento</p>
                  <p className="text-xs font-bold uppercase tracking-widest">PIX · Dinheiro · Cartão Físico</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/5 py-8">
        <div className="container mx-auto px-8 text-center">
          <p className="text-[10px] font-black uppercase tracking-[0.4em] opacity-30">
            © {new Date().getFullYear()} Cabana do Vulcão. A alma da serra em cada detalhe.
          </p>
        </div>
      </div>
    </footer>
  );
}
