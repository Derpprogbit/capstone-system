// FILE: src/app/login/page.js
// PURPOSE: Main entry screen where users Sign In or Register before entering Knowledge Bridge.

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { ShieldCheck, LogIn } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [isRegister, setIsRegister] = useState(false);
  const [logoError, setLogoError] = useState(false);

  // Form inputs for Sign In and Registration
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [section, setSection] = useState('BSIT 3-A');
  const [track, setTrack] = useState('Networking & Infrastructure');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  // Handles Sign In and New Account Creation
  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    if (isRegister) {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { full_name: fullName, section, track } },
      });
      setLoading(false);
      if (error) return setMessage(error.message);
      setMessage('Account created! Switch to Sign In to enter the portal.');
      setIsRegister(false);
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      setLoading(false);
      if (error) return setMessage(error.message);
      router.replace('/');
    }
  }

  return (
    <div className="min-h-screen flex flex-col justify-between px-4 py-8 sm:px-6 lg:px-8">
      {/* Top Institutional Header */}
      <header className="max-w-5xl w-full mx-auto flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          {!logoError ? (
            <img src="/gnc-logo.png" alt="GNC Seal" onError={() => setLogoError(true)} className="w-10 h-10 rounded-full object-contain" />
          ) : (
            <div className="w-10 h-10 rounded-full bg-[#0F4C25] border-2 border-[#C59B27] text-white font-bold text-xs flex items-center justify-center">GNC</div>
          )}
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#0F4C25] dark:text-emerald-400 font-semibold block">Guagua National Colleges • Est. 1918</span>
            <h1 className="text-base sm:text-lg font-bold tracking-tight">Knowledge Bridge</h1>
          </div>
        </div>
        <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-mono text-slate-500 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-2.5 py-1 rounded-md">
          <span className="w-2 h-2 rounded-full bg-[#0F4C25]"></span> BSIT Portal
        </span>
      </header>

      {/* Center 2-Column Gateway */}
      <main className="max-w-5xl w-full mx-auto my-auto py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left: Portal Overview */}
        <div className="lg:col-span-6 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#C59B27]/15 border border-[#C59B27]/30 text-xs font-medium">
            <ShieldCheck className="w-3.5 h-3.5 text-[#C59B27]" />
            <span>Fides, Scientia et Patria — BSIT Peer Learning Network</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight leading-tight">
            Team-oriented collaboration &amp; verified peer mentorship for GNC IT students.
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Sign in to access Cisco Packet Tracer labs, interactive OSI references, capstone team recruitment threads, and peer trust ratings.
          </p>
        </div>

        {/* Right: Sign In / Register Card */}
        <div className="lg:col-span-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 shadow-sm space-y-5">
            {/* Tabs to switch between Sign In and Create Account */}
            <div className="flex border-b border-slate-200 dark:border-slate-800 text-xs font-semibold">
              <button type="button" onClick={() => setIsRegister(false)} className={`pb-3 pr-6 border-b-2 transition-colors ${!isRegister ? 'border-[#0F4C25] text-[#0F4C25] dark:text-emerald-400' : 'border-transparent text-slate-500'}`}>
                Sign In
              </button>
              <button type="button" onClick={() => setIsRegister(true)} className={`pb-3 px-6 border-b-2 transition-colors ${isRegister ? 'border-[#0F4C25] text-[#0F4C25] dark:text-emerald-400' : 'border-transparent text-slate-500'}`}>
                Create Account
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              {isRegister && (
                <>
                  <div>
                    <label className="block font-semibold uppercase tracking-wider text-slate-500 mb-1">Full Name</label>
                    {/* Input for full name */}
                    <input type="text" required value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Juan Dela Cruz" className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950" />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block font-semibold uppercase tracking-wider text-slate-500 mb-1">Year &amp; Section</label>
                      {/* Selector for BSIT year and section */}
                      <select value={section} onChange={(e) => setSection(e.target.value)} className="w-full px-3 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950">
                        <option>BSIT 1-A</option><option>BSIT 2-A</option><option>BSIT 3-A</option><option>BSIT 4-A</option>
                      </select>
                    </div>
                    <div>
                      <label className="block font-semibold uppercase tracking-wider text-slate-500 mb-1">IT Track</label>
                      {/* Selector for primary IT track */}
                      <select value={track} onChange={(e) => setTrack(e.target.value)} className="w-full px-3 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950">
                        <option>Networking & Infrastructure</option><option>Web UI & Full-Stack Dev</option><option>Software Engineering</option><option>Game Development</option>
                      </select>
                    </div>
                  </div>
                </>
              )}

              <div>
                <label className="block font-semibold uppercase tracking-wider text-slate-500 mb-1">Email Address</label>
                {/* Input for email address */}
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="student@gnc.edu.ph" className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 font-mono" />
              </div>

              <div>
                <label className="block font-semibold uppercase tracking-wider text-slate-500 mb-1">Password</label>
                {/* Input for account password */}
                <input type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950" />
              </div>

              {message && <p className="p-2.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200">{message}</p>}

              {/* Submit button to Sign In or Register */}
              <button type="submit" disabled={loading} className="w-full py-2.5 px-4 rounded-lg bg-[#0F4C25] hover:bg-[#0A361A] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors">
                <span>{loading ? 'Please wait...' : isRegister ? 'Create BSIT Account' : 'Sign In to Knowledge Bridge'}</span>
                <LogIn className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </main>

      {/* Bottom Institutional Footer */}
      <footer className="max-w-5xl w-full mx-auto border-t border-slate-200 dark:border-slate-800 pt-4 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-2">
        <span>© 2026 Guagua National Colleges — College of Computer Studies / BSIT</span>
        <span className="font-mono">Fides, Scientia et Patria</span>
      </footer>
    </div>
  );
}