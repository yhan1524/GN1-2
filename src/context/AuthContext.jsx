import { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '../lib/supabase.js';

// 전역 상태(Context): 지금 로그인한 사용자(user)를 모든 컴포넌트가 알 수 있게 함
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // 로그인 여부를 확인하는 중인지

  useEffect(() => {
    if (!supabase) {
      setLoading(false);
      return;
    }

    // 1) 처음 열었을 때: 이미 로그인되어 있는지 확인
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null);
      setLoading(false);
    });

    // 2) 로그인/로그아웃이 일어날 때마다 user 상태 갱신
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    // 컴포넌트가 사라질 때 구독 해제 (useEffect 정리 함수)
    return () => data.subscription.unsubscribe();
  }, []);

  return <AuthContext.Provider value={{ user, loading }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
