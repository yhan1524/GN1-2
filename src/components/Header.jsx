import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { signOut } from '../lib/authApi.js';

export default function Header() {
  const { user } = useAuth();
  const showToast = useToast();
  const navigate = useNavigate();

  async function handleLogout() {
    try {
      await signOut();
      showToast('로그아웃되었습니다.');
      navigate('/');
    } catch (err) {
      showToast(`로그아웃 실패: ${err.message}`);
    }
  }

  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="logo">📝 React 게시판</Link>
        <nav className="nav">
          {/* NavLink는 현재 주소와 같으면 active 클래스가 붙음 */}
          <NavLink to="/" end>홈</NavLink>
          <NavLink to="/posts" end>목록</NavLink>
          <NavLink to="/posts/new">글쓰기</NavLink>
          {/* user 상태에 따라 로그인/로그아웃이 바뀌어 보임 */}
          {user ? (
            <>
              <span className="user-email">{user.email}</span>
              <button type="button" className="link-button" onClick={handleLogout}>로그아웃</button>
            </>
          ) : (
            <NavLink to="/login">로그인</NavLink>
          )}
        </nav>
      </div>
    </header>
  );
}
