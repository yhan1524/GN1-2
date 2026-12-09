import { Link } from 'react-router-dom';
import { formatDate } from '../lib/utils.js';

// 게시글 1개를 카드 모양으로 표시. 클릭하면 상세 페이지로 이동
export default function PostCard({ post }) {
  return (
    <Link to={`/posts/${post.id}`} className="card">
      <span className="badge">{post.category}</span>
      <h3 className="card-title">{post.title}</h3>
      <p className="card-content">{post.content}</p>
      <p className="card-date">{formatDate(post.created_at)}</p>
    </Link>
  );
}
