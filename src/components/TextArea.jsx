// 여러 줄 입력칸 + 라벨 + 에러 메시지
export default function TextArea({ label, name, value, onChange, error, placeholder, rows = 6 }) {
  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <textarea
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={rows}
        className={error ? 'input input-error' : 'input'}
      />
      {error && <p className="field-error">{error}</p>}
    </div>
  );
}
