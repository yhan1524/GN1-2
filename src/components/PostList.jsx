import PostCard from './PostCard.jsx';

// 게시글 배열(posts)을 받아서 카드 목록으로 표시
export default function PostList({ posts }) {
  return (
    <div className="post-list">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}
