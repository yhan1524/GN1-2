import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { usePosts } from '../hooks/usePosts.js';
import { CATEGORIES } from '../lib/utils.js';
import CategoryFilter from '../components/CategoryFilter.jsx';
import PostList from '../components/PostList.jsx';
import Loading from '../components/Loading.jsx';
import ErrorState from '../components/ErrorState.jsx';
import EmptyState from '../components/EmptyState.jsx';

export default function PostListPage() {
  const { posts, loading, error, refetch } = usePosts();
  const [category, setCategory] = useState('전체'); // 필터 상태

  // 필터가 바뀌거나 posts가 바뀔 때만 다시 계산 (useMemo)
  const filteredPosts = useMemo(() => {
    if (category === '전체') return posts;
    return posts.filter((post) => post.category === category);
  }, [posts, category]);

  // 상태에 따라 보여줄 내용 결정: 로딩 → 에러 → 빈 상태 → 목록
  let content;
  if (loading) content = <Loading />;
  else if (error) content = <ErrorState message={error} onRetry={refetch} />;
  else if (filteredPosts.length === 0) content = <EmptyState />;
  else content = <PostList posts={filteredPosts} />;

  return (
    <section>
      <div className="page-head">
        <h1>게시글 목록</h1>
        <Link to="/posts/new" className="btn btn-primary">글쓰기</Link>
      </div>
      <CategoryFilter categories={CATEGORIES} value={category} onChange={setCategory} />
      {!loading && !error && <p className="count">총 {filteredPosts.length}개</p>}
      {content}
    </section>
  );
}
