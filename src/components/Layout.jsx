import { Outlet } from 'react-router-dom';
import Header from './Header.jsx';

// 공통 레이아웃: 위에 헤더, 아래(Outlet)에 각 페이지 내용
export default function Layout() {
  return (
    <>
      <Header />
      <main className="container">
        <Outlet />
      </main>
    </>
  );
}
