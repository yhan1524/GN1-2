// variant: 'primary' | 'secondary' | 'danger' 에 따라 색이 바뀜
export default function Button({ children, variant = 'primary', type = 'button', disabled = false, onClick }) {
  return (
    <button type={type} className={`btn btn-${variant}`} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  );
}
