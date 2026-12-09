// 선택 상자: options 배열을 받아서 <option>으로 그려줌
export default function Select({ label, name, value, onChange, options }) {
  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <select id={name} name={name} value={value} onChange={onChange} className="input">
        {options.map((option) => (
          <option key={option} value={option}>{option}</option>
        ))}
      </select>
    </div>
  );
}
