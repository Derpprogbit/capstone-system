// FILE: src/app/layout.js
// PURPOSE: Redirects visitors to /login if not signed in, and keeps Light/Dark theme synced.

'use client';

import './globals.css';
import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import Navbar from '@/components/Navbar';

export default function RootLayout({ children }) {
  const pathname = usePathname();
  const router = useRouter();

  const [profile, setProfile] = useState(null);
  const [dark, setDark] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);

  // Load saved Light/Dark theme from browser localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem('kb_theme');
    if (savedTheme === 'dark') {
      setDark(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  // Check if user is logged in; redirect to /login if they are not
  useEffect(() => {
    async function syncUser(session) {
      const user = session?.user;
      if (!user) {
        setProfile(null);
        setCheckingAuth(false);
        if (pathname !== '/login') router.replace('/login');
        return;
      }

      const { data } = await supabase.from('profiles').select('*').eq('id', user.id).single();
      setProfile(data || null);
      setCheckingAuth(false);
      if (pathname === '/login') router.replace('/');
    }

    supabase.auth.getSession().then(({ data }) => syncUser(data?.session));
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => syncUser(session));

    return () => listener.subscription.unsubscribe();
  }, [pathname, router]);

  // Toggle Light and Dark mode and save choice
  function toggleTheme() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
    localStorage.setItem('kb_theme', next ? 'dark' : 'light');
  }

  const isLoginPage = pathname === '/login';

  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 pb-16 md:pb-0">
        {/* Hide the main navigation bar while on the login page */}
        {!isLoginPage && profile && (
          <Navbar profile={profile} dark={dark} onToggleTheme={toggleTheme} />
        )}

        {/* Wait until auth check finishes so protected pages do not flash */}
        {checkingAuth ? (
          <div className="min-h-screen flex items-center justify-center text-xs font-mono text-slate-500">
            Checking session...
          </div>
        ) : isLoginPage ? (
          children
        ) : (
          profile && <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6">{children}</main>
        )}
      </body>
    </html>
  );
}