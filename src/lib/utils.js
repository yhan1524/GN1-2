// 게시글 분류 목록
export const CATEGORIES = ['일상', '공부', '정보'];

// "2026-12-09T07:13:00Z" → "2026. 12. 9." 처럼 보기 좋게
export function formatDate(value) {
  return new Date(value).toLocaleDateString('ko-KR');
}
