// 화면 아래에 잠깐 떴다 사라지는 알림. message가 없으면 아무것도 그리지 않음
export default function Toast({ message }) {
  if (!message) return null;
  return <div className="toast">{message}</div>;
}
