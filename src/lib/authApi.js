import { supabase } from './supabase.js';

// Supabase Auth(이메일 + 비밀번호) 함수 모음

function getClient() {
  if (!supabase) {
    throw new Error('Supabase 환경변수(VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY)가 설정되지 않았습니다.');
  }
  return supabase;
}

export async function signIn(email, password) {
  const { error } = await getClient().auth.signInWithPassword({ email, password });
  if (error) throw error;
}

// 가입 후 바로 로그인되면 true, 이메일 인증이 필요하면 false
export async function signUp(email, password) {
  const { data, error } = await getClient().auth.signUp({ email, password });
  if (error) throw error;
  return Boolean(data.session);
}

export async function signOut() {
  const { error } = await getClient().auth.signOut();
  if (error) throw error;
}
