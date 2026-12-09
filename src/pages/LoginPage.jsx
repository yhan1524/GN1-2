import { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { signIn, signUp } from '../lib/authApi.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import Input from '../components/Input.jsx';
import Button from '../components/Button.jsx';

export default function LoginPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const showToast = useToast();
  const from = location.state?.from || '/posts'; // 로그인 후 돌아갈 곳

  const [mode, setMode] = useState('login'); // 'login' | 'signup'
  const [values, setValues] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [notice, setNotice] = useState('');

  // 이미 로그인했다면 로그인 페이지를 볼 필요 없음
  if (user) return <Navigate to={from} replace />;

  const isLogin = mode === 'login';

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  }

  function validate() {
    const next = {};
    if (!values.email.includes('@')) next.email = '올바른 이메일을 입력하세요.';
    if (values.password.length < 6) next.password = '비밀번호는 6자 이상이어야 합니다.';
    return next;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    setSubmitError('');
    setNotice('');
    try {
      if (isLogin) {
        await signIn(values.email, values.password);
        showToast('👋 로그인되었습니다.');
        navigate(from, { replace: true });
      } else {
        const loggedIn = await signUp(values.email, values.password);
        if (loggedIn) {
          showToast('🎉 가입되었습니다.');
          navigate(from, { replace: true });
        } else {
          setNotice('가입 확인 메일을 보냈습니다. 메일의 링크를 누른 뒤 로그인하세요.');
          setMode('login');
        }
      }
    } catch (err) {
      setSubmitError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  function toggleMode() {
    setMode(isLogin ? 'signup' : 'login');
    setErrors({});
    setSubmitError('');
  }

  return (
    <section className="auth">
      <h1>{isLogin ? '로그인' : '회원가입'}</h1>
      <form className="form" onSubmit={handleSubmit} noValidate>
        {notice && <div className="notice">{notice}</div>}
        {submitError && <div className="alert">{isLogin ? '로그인' : '회원가입'}에 실패했습니다: {submitError}</div>}

        <Input label="이메일" name="email" value={values.email} onChange={handleChange} error={errors.email} placeholder="you@example.com" />
        <Input label="비밀번호" name="password" type="password" value={values.password} onChange={handleChange} error={errors.password} placeholder="6자 이상" />

        <div className="actions">
          <Button type="submit" disabled={submitting}>
            {submitting ? '처리 중...' : isLogin ? '로그인' : '가입하기'}
          </Button>
          <Button variant="secondary" onClick={toggleMode} disabled={submitting}>
            {isLogin ? '회원가입으로' : '로그인으로'}
          </Button>
        </div>
      </form>
    </section>
  );
}
