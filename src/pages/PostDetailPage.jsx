import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { usePost } from '../hooks/usePost.js';
import { deletePost } from '../lib/postsApi.js';
import { formatDate } from '../lib/utils.js';
import { useToast } from '../context/ToastContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import Button from '../components/Button.jsx';
import Loading from '../components/Loading.jsx';
import ErrorState from '../components/ErrorState.jsx';
import EmptyState from '../components/EmptyState.jsx';

export default function PostDetailPage() {
  const { id } = useParams(); // 주소 /posts/:id 의 id 값
  const navigate = useNavigate();
  const showToast = useToast();
  const { user } = useAuth();
  const { post, loading, error, refetch } = usePost(id);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');

  async function handleDelete() {
    if (!window.confirm('정말 삭제할까요?')) return;
    setDeleting(true);
    setDeleteError('');
    try {
      await deletePost(id);
      showToast('🗑️ 삭제되었습니다.');
      navigate('/posts'); // 삭제 후 목록으로 이동
    } catch (err) {
      setDeleteError(err.message);
      setDeleting(false);
    }
  }

  if (loading) return <Loading />;
  if (error) return <ErrorState message={error} onRetry={refetch} />;
  if (!post) {
    return (
      <EmptyState message="게시글을 찾을 수 없습니다.">
        <Link to="/posts" className="btn btn-secondary">목록으로</Link>
      </EmptyState>
    );
  }

  return (
    <article className="detail">
      <span className="badge">{post.category}</span>
      <h1>{post.title}</h1>
      <p className="card-date">{formatDate(post.created_at)}</p>
      <p className="detail-content">{post.content}</p>

      {deleteError && <div className="alert">삭제에 실패했습니다: {deleteError}</div>}

      <div className="actions">
        <Link to="/posts" className="btn btn-secondary">목록</Link>
        {/* 로그인한 사용자에게만 수정/삭제 버튼 표시 */}
        {user && (
          <>
            <Link to={`/posts/${post.id}/edit`} className="btn btn-primary">수정</Link>
            <Button variant="danger" onClick={handleDelete} disabled={deleting}>
              {deleting ? '삭제 중...' : '삭제'}
            </Button>
          </>
        )}
      </div>
    </article>
  );
}
