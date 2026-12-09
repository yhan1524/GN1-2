import { Link, NavLink } from 'react-router-dom';

export default function Header() {
  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="logo">📝 React 게시판</Link>
        <nav className="nav">
          {/* NavLink는 현재 주소와 같으면 active 클래스가 붙음 */}
          <NavLink to="/" end>홈</NavLink>
          <NavLink to="/posts" end>목록</NavLink>
          <NavLink to="/posts/new">글쓰기</NavLink>
        </nav>
      </div>
    </header>
  );
}
