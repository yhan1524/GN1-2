import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <section className="home">
      <h1>React 게시판에 오신 것을 환영합니다 👋</h1>
      <p>React + Supabase로 만든 간단한 게시판입니다. 글을 쓰고, 읽고, 고치고, 지울 수 있어요.</p>
      <div className="actions">
        <Link to="/posts" className="btn btn-secondary">목록 보기</Link>
        <Link to="/posts/new" className="btn btn-primary">글쓰기</Link>
      </div>
    </section>
  );
}
