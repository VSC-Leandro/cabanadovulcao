import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from 'react-router-dom';
import { useEffect } from 'react';
import { Header, Footer } from './components/Layout';
import { AuthProvider } from './lib/auth';
import { recordPageView } from './lib/api';
import RequireAdmin from './components/RequireAdmin';

import Home from './pages/Home';
import Space from './pages/Space';
import Accommodation from './pages/Accommodation';
import Restaurant from './pages/Restaurant';
import Mountain from './pages/Mountain';
import Contact from './pages/Contact';
import News from './pages/News';
import PostDetail from './pages/PostDetail';

import AdminLogin from './pages/admin/AdminLogin';
import AdminLayout from './pages/admin/AdminLayout';
import Dashboard from './pages/admin/Dashboard';
import PostsManager from './pages/admin/PostsManager';
import PostEditor from './pages/admin/PostEditor';
import AdminsManager from './pages/admin/AdminsManager';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

// Conta um acesso a cada mudança de página pública (ignora /admin).
function PageViewTracker() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (!pathname.startsWith('/admin')) {
      recordPageView(pathname);
    }
  }, [pathname]);
  return null;
}

function Shell() {
  const { pathname } = useLocation();
  const isAdminArea = pathname.startsWith('/admin');

  return (
    <div className="min-h-screen flex flex-col bg-texture">
      {!isAdminArea && <Header />}
      <main className="flex-grow">
        <Routes>
          {/* Público */}
          <Route path="/" element={<Home />} />
          <Route path="/nosso-espaco" element={<Space />} />
          <Route path="/hospedagem" element={<Accommodation />} />
          <Route path="/restaurante" element={<Restaurant />} />
          <Route path="/a-serra-do-vulcao" element={<Mountain />} />
          <Route path="/como-chegar" element={<Contact />} />
          <Route path="/novidades" element={<News />} />
          <Route path="/novidades/:slug" element={<PostDetail />} />

          {/* Admin */}
          <Route path="/admin" element={<AdminLogin />} />
          <Route element={<RequireAdmin />}>
            <Route element={<AdminLayout />}>
              <Route path="/admin/dashboard" element={<Dashboard />} />
              <Route path="/admin/posts" element={<PostsManager />} />
              <Route path="/admin/posts/new" element={<PostEditor />} />
              <Route path="/admin/posts/:id" element={<PostEditor />} />
              <Route path="/admin/admins" element={<AdminsManager />} />
            </Route>
          </Route>
        </Routes>
      </main>
      {!isAdminArea && <Footer />}
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <ScrollToTop />
        <PageViewTracker />
        <Shell />
      </AuthProvider>
    </Router>
  );
}
