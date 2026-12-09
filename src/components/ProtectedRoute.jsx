import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import Loading from './Loading.jsx';

// 보호 라우트: 로그인한 사용자만 안쪽 페이지(Outlet)를 볼 수 있음
// 로그인 안 했으면 /login으로 보내고, 로그인 후 원래 가려던 곳으로 돌아오게 from을 같이 넘김
export default function ProtectedRoute({ redirectTo = '/login' }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <Loading message="로그인 정보를 확인하는 중..." />;
  if (!user) return <Navigate to={redirectTo} replace state={{ from: location.pathname }} />;
  return <Outlet />;
}
