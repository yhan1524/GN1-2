import { Link } from 'react-router-dom';
import EmptyState from '../components/EmptyState.jsx';

export default function NotFoundPage() {
  return (
    <EmptyState message="404 · 페이지를 찾을 수 없습니다.">
      <Link to="/" className="btn btn-primary">홈으로</Link>
    </EmptyState>
  );
}
