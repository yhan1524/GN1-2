// 로딩 상태 (모든 페이지에서 같은 모양으로 사용)
export default function Loading({ message = '불러오는 중...' }) {
  return (
    <div className="state-box">
      <div className="spinner" />
      <p>{message}</p>
    </div>
  );
}
