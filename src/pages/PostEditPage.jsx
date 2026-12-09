import { useNavigate, useParams } from 'react-router-dom';
import { usePost } from '../hooks/usePost.js';
import { updatePost } from '../lib/postsApi.js';
import { useToast } from '../context/ToastContext.jsx';
import PostForm from '../components/PostForm.jsx';
import Loading from '../components/Loading.jsx';
import ErrorState from '../components/ErrorState.jsx';
import EmptyState from '../components/EmptyState.jsx';

export default function PostEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const showToast = useToast();
  const { post, loading, error, refetch } = usePost(id);

  async function handleUpdate(values) {
    await updatePost(id, values);
    showToast('✏️ 수정되었습니다.');
    navigate(`/posts/${id}`); // 수정 후 상세로 이동
  }

  if (loading) return <Loading />;
  if (error) return <ErrorState message={error} onRetry={refetch} />;
  if (!post) return <EmptyState message="수정할 게시글을 찾을 수 없습니다." />;

  return (
    <section>
      <h1>글 수정</h1>
      <PostForm
        initialValues={{ title: post.title, content: post.content, category: post.category }}
        submitLabel="수정 완료"
        onSubmit={handleUpdate}
        onCancel={() => navigate(-1)}
      />
    </section>
  );
}
