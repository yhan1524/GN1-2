// 한 줄 입력칸 + 라벨 + 에러 메시지
export default function Input({ label, name, type = 'text', value, onChange, error, placeholder, maxLength }) {
  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        maxLength={maxLength}
        className={error ? 'input input-error' : 'input'}
      />
      {error && <p className="field-error">{error}</p>}
    </div>
  );
}
