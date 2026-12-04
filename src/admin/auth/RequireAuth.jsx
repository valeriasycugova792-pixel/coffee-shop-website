import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from './AuthContext.jsx';

// Пускает дальше только вошедших, остальных отправляет на экран входа
export default function RequireAuth() {
  const { session, ready } = useAuth();
  const location = useLocation();
  if (!ready) return null; // Supabase ещё проверяет, кто вошёл: без мигания экрана входа
  if (!session) return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />;
  return <Outlet />;
}
