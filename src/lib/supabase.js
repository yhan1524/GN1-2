import { createClient } from '@supabase/supabase-js';

// .env 파일(또는 Vercel 환경변수)에서 값을 읽어옴
const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;

// 환경변수가 없으면 null → 요청할 때 화면에 에러로 알려줌
export const supabase = url && key ? createClient(url, key) : null;
