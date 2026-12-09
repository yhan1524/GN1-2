import { useCallback, useEffect, useState } from 'react';
import { getPosts } from '../lib/postsApi.js';

// 커스텀 훅: "목록 데이터 + 로딩 + 에러" 상태를 한 번에 관리
export function usePosts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchPosts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getPosts();
      setPosts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  // 화면이 처음 나타날 때 1번 실행 (fetchPosts는 바뀌지 않으므로)
  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  return { posts, loading, error, refetch: fetchPosts };
}
