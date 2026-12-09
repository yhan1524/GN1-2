import { useNavigate } from 'react-router-dom';
import { createPost } from '../lib/postsApi.js';
import { useToast } from '../context/ToastContext.jsx';
import PostForm from '../components/PostForm.jsx';

export default function PostNewPage() {
  const navigate = useNavigate();
  const showToast = useToast();

  // 폼이 검증을 통과하면 이 함수가 호출됨. 실패하면 에러가 폼으로 전달됨
  async function handleCreate(values) {
    const created = await createPost(values);
    showToast('✅ 등록되었습니다.');
    navigate(`/posts/${created.id}`); // 등록 후 상세로 이동
  }

  return (
    <section>
      <h1>새 글 쓰기</h1>
      <PostForm submitLabel="등록" onSubmit={handleCreate} onCancel={() => navigate(-1)} />
    </section>
  );
}
