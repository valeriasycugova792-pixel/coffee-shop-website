import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { supabase, supabaseReady } from '../../lib/supabase.js';
import { mockGetSession, mockSignIn, mockSignOut } from './mockAuth.js';

// Единственное место, через которое интерфейс узнаёт, кто вошёл.
// Вход идёт через Supabase Auth. Пустить в админку можно только того, чей id записан в таблице admins.
// Если ключи Supabase не заданы (например, на чужом компьютере без .env.local), остаётся старый демо-вход.
const AuthContext = createContext(null);

// Состоит ли пользователь в таблице admins (политика RLS отдаёт ему только его собственную строку)
async function isAdmin(userId) {
  const { data, error } = await supabase.from('admins').select('user_id').eq('user_id', userId).maybeSingle();
  return !error && !!data;
}

const toSession = (user) => ({ email: user.email, userId: user.id });

export function AuthProvider({ children }) {
  const [session, setSession] = useState(() => (supabaseReady ? null : mockGetSession()));
  // пока Supabase не ответил, кто вошёл, нельзя отправлять человека на экран входа
  const [ready, setReady] = useState(!supabaseReady);

  useEffect(() => {
    if (!supabaseReady) return undefined;
    let alive = true;

    supabase.auth
      .getSession()
      .then(async ({ data }) => {
        const s = data.session;
        if (!s) return;
        if (await isAdmin(s.user.id)) {
          if (alive) setSession(toSession(s.user));
        } else {
          await supabase.auth.signOut();
        }
      })
      .catch(() => {})
      .finally(() => alive && setReady(true));

    // выход в другой вкладке или истёкшая сессия
    const { data: sub } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'SIGNED_OUT' && alive) setSession(null);
    });
    return () => {
      alive = false;
      sub.subscription.unsubscribe();
    };
  }, []);

  const signIn = useCallback(async (email, password) => {
    if (!supabaseReady) {
      const res = await mockSignIn(email, password);
      if (res.session) setSession(res.session);
      return res;
    }
    const { data, error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    if (error) {
      const wrong = error.status === 400 || /invalid/i.test(error.message || '');
      return { error: wrong ? 'Неверный email или пароль' : 'Не удалось войти. Проверьте интернет и попробуйте ещё раз' };
    }
    if (!(await isAdmin(data.user.id))) {
      await supabase.auth.signOut();
      return { error: 'У этой учётной записи нет доступа к админке' };
    }
    const next = toSession(data.user);
    setSession(next);
    return { session: next };
  }, []);

  const signOut = useCallback(async () => {
    if (supabaseReady) await supabase.auth.signOut();
    else mockSignOut();
    setSession(null);
  }, []);

  const value = useMemo(() => ({ session, ready, signIn, signOut }), [session, ready, signIn, signOut]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
