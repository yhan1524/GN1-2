// 분류 필터 버튼들. 클릭하면 부모에게 onChange로 알려줌 (상태는 부모가 가짐)
export default function CategoryFilter({ categories, value, onChange }) {
  const all = ['전체', ...categories];
  return (
    <div className="filter">
      {all.map((category) => (
        <button
          key={category}
          type="button"
          className={value === category ? 'chip chip-active' : 'chip'}
          onClick={() => onChange(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
