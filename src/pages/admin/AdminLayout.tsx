import { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  FileText,
  Users,
  LogOut,
  Mountain,
  ExternalLink,
  Menu,
  X,
} from 'lucide-react';
import { useAuth } from '@/src/lib/auth';
import { cn } from '@/src/lib/utils';

const links = [
  { to: '/admin/dashboard', label: 'Métricas', icon: LayoutDashboard },
  { to: '/admin/posts', label: 'Publicações', icon: FileText },
  { to: '/admin/admins', label: 'Administradores', icon: Users },
];

export default function AdminLayout() {
  const { signOut, session } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  async function handleLogout() {
    await signOut();
    navigate('/admin', { replace: true });
  }

  const sidebar = (
    <div className="flex flex-col h-full">
      <Link to="/admin/dashboard" className="flex items-center gap-3 mb-10 px-2">
        <div className="w-10 h-10 bg-vibrant-orange rounded-xl flex items-center justify-center">
          <Mountain className="text-white" size={20} />
        </div>
        <div>
          <p className="text-sand font-extrabold uppercase tracking-tight text-sm leading-none">
            Cabana
          </p>
          <p className="text-sand/40 text-[9px] font-black uppercase tracking-widest">
            Painel
          </p>
        </div>
      </Link>

      <nav className="flex flex-col gap-1 flex-grow">
        {links.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-colors',
                isActive
                  ? 'bg-vibrant-orange text-white'
                  : 'text-sand/60 hover:text-sand hover:bg-white/5',
              )
            }
          >
            <l.icon size={18} />
            {l.label}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto pt-6 border-t border-white/10 space-y-1">
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-black uppercase tracking-widest text-sand/60 hover:text-sand hover:bg-white/5 transition-colors"
        >
          <ExternalLink size={18} /> Ver site
        </a>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-black uppercase tracking-widest text-sand/60 hover:text-terracotta hover:bg-white/5 transition-colors"
        >
          <LogOut size={18} /> Sair
        </button>
        {session?.user?.email && (
          <p className="px-4 pt-2 text-[10px] text-sand/30 truncate font-medium">
            {session.user.email}
          </p>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-clay-light flex">
      {/* Sidebar desktop */}
      <aside className="hidden lg:flex w-64 bg-coffee p-6 fixed inset-y-0 left-0">
        {sidebar}
      </aside>

      {/* Topbar mobile */}
      <div className="lg:hidden fixed top-0 inset-x-0 z-40 bg-coffee px-4 py-3 flex items-center justify-between">
        <span className="text-sand font-extrabold uppercase tracking-tight text-sm">
          Painel Cabana
        </span>
        <button onClick={() => setOpen(true)} className="text-sand p-1">
          <Menu size={24} />
        </button>
      </div>

      {/* Sidebar mobile overlay */}
      {open && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="w-64 bg-coffee p-6 relative">
            <button
              onClick={() => setOpen(false)}
              className="absolute top-4 right-4 text-sand"
            >
              <X size={22} />
            </button>
            {sidebar}
          </div>
          <div className="flex-1 bg-black/50" onClick={() => setOpen(false)} />
        </div>
      )}

      {/* Conteúdo */}
      <main className="flex-1 lg:ml-64 p-4 md:p-10 pt-20 lg:pt-10">
        <Outlet />
      </main>
    </div>
  );
}
