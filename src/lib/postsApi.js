import { supabase } from './supabase.js';

// Supabase와 통신하는 함수만 모아둔 파일 (CRUD)
// 컴포넌트는 "어떻게 저장하는지" 몰라도 이 함수만 부르면 됨

function getClient() {
  if (!supabase) {
    throw new Error('Supabase 환경변수(VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY)가 설정되지 않았습니다.');
  }
  return supabase;
}

// R: 목록 조회 (최신 글이 위로)
export async function getPosts() {
  const { data, error } = await getClient()
    .from('posts')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data;
}

// R: 상세 조회 (없으면 null)
export async function getPost(id) {
  const { data, error } = await getClient()
    .from('posts')
    .select('*')
    .eq('id', id)
    .maybeSingle();
  if (error) throw error;
  return data;
}

// C: 등록 → 새로 만들어진 글을 돌려줌
export async function createPost(post) {
  const { data, error } = await getClient()
    .from('posts')
    .insert(post)
    .select()
    .single();
  if (error) throw error;
  return data;
}

// U: 수정
export async function updatePost(id, post) {
  const { data, error } = await getClient()
    .from('posts')
    .update(post)
    .eq('id', id)
    .select()
    .single();
  if (error) throw error;
  return data;
}

// D: 삭제
export async function deletePost(id) {
  const { error } = await getClient().from('posts').delete().eq('id', id);
  if (error) throw error;
}
