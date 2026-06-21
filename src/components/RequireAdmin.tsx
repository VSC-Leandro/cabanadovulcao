import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '@/src/lib/auth';

export default function RequireAdmin() {
  const { session, isAdmin, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-coffee text-sand">
        <p className="font-bold uppercase tracking-widest text-sm animate-pulse">
          Verificando acesso...
        </p>
      </div>
    );
  }

  if (!session || !isAdmin) {
    return <Navigate to="/admin" replace />;
  }

  return <Outlet />;
}
