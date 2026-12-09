// 빈 상태: children으로 버튼/링크 등을 추가로 넣을 수 있음
export default function EmptyState({ message = '표시할 데이터가 없습니다.', children }) {
  return (
    <div className="state-box">
      <p className="state-title">📭 {message}</p>
      {children}
    </div>
  );
}
