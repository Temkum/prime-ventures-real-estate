import { useEffect, useState } from 'react';
import { Session, User } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';

interface AuthState {
  user: User | null;
  session: Session | null;
  loading: boolean;
}

/**
 * Subscribe to Supabase auth state and expose { user, session, loading }.
 * Keeps state in memory – production apps may want context + persisting.
 */
export function useAuth(): AuthState {
  const [state, setState] = useState<AuthState>(() => ({
    user: null,
    session: null,
    loading: true,
  }));

  useEffect(() => {
    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setState({ user: session?.user ?? null, session, loading: false });
      },
    );

    // initial fetch in case onAuthStateChange hasn't fired yet
    supabase.auth.getSession().then(({ data }) => {
      setState({
        user: data.session?.user ?? null,
        session: data.session,
        loading: false,
      });
    });

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  return state;
}
