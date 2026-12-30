import { useCallback, useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import {
  isSupabaseConfigured,
  supabase,
  supabaseConfigError,
} from '../../lib/supabase';
import { checkAdminAccess } from '../../utils/adminService';
import { AdminDashboard } from './AdminDashboard';
import { AdminLogin } from './AdminLogin';

export default function AdminPage({ onBackToPortfolio }) {
  const [initializing, setInitializing] = useState(true);
  const [session, setSession] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [authError, setAuthError] = useState(null);

  // Prevent search indexing of private admin route
  useEffect(() => {
    const prevTitle = document.title;
    const robotsMeta = document.querySelector('meta[name="robots"]');
    const prevRobots = robotsMeta?.getAttribute('content') || null;

    document.title = 'Admin Dashboard — Vangapalli Jeevan Kumar';
    if (robotsMeta) {
      robotsMeta.setAttribute('content', 'noindex, nofollow');
    }

    return () => {
      document.title = prevTitle;
      if (robotsMeta && prevRobots) {
        robotsMeta.setAttribute('content', prevRobots);
      }
    };
  }, []);

  const verifySession = useCallback(
    async (activeSession) => {
      if (!activeSession) {
        setSession(null);
        setIsAdmin(false);
        return;
      }

      const result = await checkAdminAccess(activeSession);
      if (result.authorized) {
        setSession(activeSession);
        setIsAdmin(true);
        setAuthError(null);
        return;
      }

      // Immediately sign out any session that fails UUID or server-side is_admin() check
      await supabase?.auth.signOut();
      setSession(null);
      setIsAdmin(false);

      if (result.unauthorizedUser) {
        // Redirect unauthorized authenticated users away from /admin
        onBackToPortfolio();
        return;
      }

      setAuthError(result.message);
    },
    [onBackToPortfolio]
  );

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setInitializing(false);
      return undefined;
    }

    let active = true;

    supabase.auth
      .getSession()
      .then(async ({ data }) => {
        if (!active) return;
        await verifySession(data?.session || null);
      })
      .finally(() => {
        if (active) setInitializing(false);
      });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, nextSession) => {
      if (event === 'SIGNED_OUT') {
        setSession(null);
        setIsAdmin(false);
      } else if (event === 'TOKEN_REFRESHED' && nextSession) {
        setSession(nextSession);
      }
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [verifySession]);

  const handleSignIn = async (email, password) => {
    if (!supabase) return;
    setAuthError(null);

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setAuthError(error.message || 'Invalid email or password.');
      return;
    }

    await verifySession(data?.session || null);
  };

  const handleSignOut = async () => {
    await supabase?.auth.signOut();
    setSession(null);
    setIsAdmin(false);
    setAuthError(null);
  };

  if (initializing) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#030306] text-[#F5F5FA]">
        <Loader2 className="h-7 w-7 animate-spin text-[#A78BFA]" aria-hidden="true" />
        <p className="mt-3 font-mono text-xs text-[#9A9DB8]">Checking session…</p>
      </div>
    );
  }

  if (!session || !isAdmin) {
    return (
      <AdminLogin
        onSignIn={handleSignIn}
        authError={authError}
        isConfigured={isSupabaseConfigured}
        configError={supabaseConfigError}
        onBackToPortfolio={onBackToPortfolio}
      />
    );
  }

  return (
    <AdminDashboard
      userEmail={session.user?.email || 'Admin'}
      onSignOut={handleSignOut}
      onBackToPortfolio={onBackToPortfolio}
    />
  );
}
