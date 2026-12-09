import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import HomePage from './pages/HomePage.jsx';
import PostListPage from './pages/PostListPage.jsx';
import PostDetailPage from './pages/PostDetailPage.jsx';
import PostNewPage from './pages/PostNewPage.jsx';
import PostEditPage from './pages/PostEditPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

// 라우트 목록: "이 주소로 오면 이 페이지를 보여준다"
export default function App() {
  return (
    <Routes>
      {/* Layout(헤더)이 모든 페이지에 공통으로 적용됨 */}
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/posts" element={<PostListPage />} />
        <Route path="/posts/new" element={<PostNewPage />} />
        <Route path="/posts/:id" element={<PostDetailPage />} />
        <Route path="/posts/:id/edit" element={<PostEditPage />} />
        {/* 위에 없는 주소는 전부 Not Found */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
