import { useCallback, useEffect, useState } from 'react';
import { getPost } from '../lib/postsApi.js';

// 커스텀 훅: id 하나에 해당하는 게시글을 불러옴
export function usePost(id) {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchPost = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getPost(id);
      setPost(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [id]);

  // id가 바뀔 때마다 다시 불러옴 (의존성 배열에 id가 들어 있는 fetchPost)
  useEffect(() => {
    fetchPost();
  }, [fetchPost]);

  return { post, loading, error, refetch: fetchPost };
}
