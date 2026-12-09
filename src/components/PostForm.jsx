import { useState } from 'react';
import Input from './Input.jsx';
import TextArea from './TextArea.jsx';
import Select from './Select.jsx';
import Button from './Button.jsx';
import { CATEGORIES } from '../lib/utils.js';

const EMPTY_POST = { title: '', content: '', category: CATEGORIES[0] };
const TITLE_MAX = 50;

// 등록/수정 화면에서 같이 쓰는 폼
// - initialValues: 처음 채워질 값 (수정일 때는 기존 글)
// - onSubmit: 저장 버튼을 눌렀을 때 실제로 할 일 (페이지가 정해서 넘겨줌)
export default function PostForm({ initialValues = EMPTY_POST, submitLabel = '저장', onSubmit, onCancel }) {
  const [values, setValues] = useState(initialValues); // 입력값 (controlled input)
  const [errors, setErrors] = useState({}); // 필드별 에러
  const [submitting, setSubmitting] = useState(false); // 제출 중인지
  const [submitError, setSubmitError] = useState(''); // 서버 요청 실패 메시지

  // 입력할 때마다 상태 변경 → 화면(미리보기, 글자 수)이 다시 그려짐
  function handleChange(event) {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  }

  function validate() {
    const next = {};
    if (!values.title.trim()) next.title = '제목을 입력하세요.';
    if (!values.content.trim()) next.content = '내용을 입력하세요.';
    return next;
  }

  async function handleSubmit(event) {
    event.preventDefault(); // 페이지 새로고침 막기
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return; // 에러가 있으면 제출 안 함

    setSubmitting(true);
    setSubmitError('');
    try {
      await onSubmit({
        title: values.title.trim(),
        content: values.content.trim(),
        category: values.category,
      });
    } catch (err) {
      setSubmitError(err.message || '저장에 실패했습니다.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      {submitError && <div className="alert">저장에 실패했습니다: {submitError}</div>}

      <Input
        label={`제목 (${values.title.length}/${TITLE_MAX})`}
        name="title"
        value={values.title}
        onChange={handleChange}
        error={errors.title}
        placeholder="제목을 입력하세요"
        maxLength={TITLE_MAX}
      />
      <Select label="분류" name="category" value={values.category} onChange={handleChange} options={CATEGORIES} />
      <TextArea
        label="내용"
        name="content"
        value={values.content}
        onChange={handleChange}
        error={errors.content}
        placeholder="내용을 입력하세요"
      />

      <div className="preview">
        <p className="preview-label">미리보기</p>
        <span className="badge">{values.category}</span>
        <h3>{values.title || '(제목 없음)'}</h3>
        <p className="preview-content">{values.content || '(내용 없음)'}</p>
      </div>

      <div className="actions">
        {onCancel && (
          <Button variant="secondary" onClick={onCancel} disabled={submitting}>취소</Button>
        )}
        <Button type="submit" disabled={submitting}>
          {submitting ? '저장 중...' : submitLabel}
        </Button>
      </div>
    </form>
  );
}
