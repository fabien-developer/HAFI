'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [step, setStep] = useState<'email' | 'password'>('email'); // 'email' cyangwa 'password'
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [magicLinkSent, setMagicLinkSent] = useState(false);

  // 1. Kwinjira na Google (OAuth)
  async function handleGoogleLogin() {
    setLoading(true);
    setError(null);
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/portal`, // Nyuma yo kwinjira na Google, ujya kuri portal
      },
    });
    if (error) {
      setError(error.message);
      setLoading(false);
    }
  }

  // 2. Kwemeza Email (Magic Link / OTP)
  async function handleEmailSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Dukoresha signInWithOtp kugira ngo twohereze Magic Link kuri email
    const { error } = await supabase.auth.signInWithOtp({
      email: email,
      options: {
        shouldCreateUser: false, // Ntukore user mushya niba atabayeho
      },
    });

    if (error) {
      setError(error.message);
      setLoading(false);
    } else {
      setMagicLinkSent(true); // Hano turabwira umukoresha ngo ajye kureba email
      setStep('password'); // Tujya kuri step ya kabiri
      setLoading(false);
    }
  }

  // 3. Kwinjira na Password nyuma yo kwemeza
  async function handlePasswordLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const { error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }

    router.push('/portal'); // Ijya kuri portal
    router.refresh();
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F3F6FF] p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">
        <div className="text-center mb-8">
          <Link href="/" className="text-3xl font-black text-[#2457FF]">
            hafi<span className="text-[#FF6B00]">.</span>
          </Link>
          <h1 className="mt-4 text-2xl font-bold text-[#101B3F]">Welcome back</h1>
          <p className="text-sm text-gray-500 mt-2">Log in to manage your account.</p>
        </div>

        {/* ==== BUTO YA GOOGLE ==== */}
        {!magicLinkSent && (
          <>
            <button
              onClick={handleGoogleLogin}
              disabled={loading}
              className="w-full flex items-center justify-center gap-3 rounded-lg border border-gray-300 bg-white px-4 py-3 font-medium text-gray-700 hover:bg-gray-50 transition disabled:opacity-50"
            >
              {/* Logo ya Google */}
              <svg className="h-5 w-5" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
              </svg>
              Continue with Google
            </button>

            <div className="my-6 flex items-center">
              <div className="flex-1 border-t border-gray-300"></div>
              <span className="px-4 text-sm text-gray-500">or</span>
              <div className="flex-1 border-t border-gray-300"></div>
            </div>
          </>
        )}

        {/* ==== STEP 1: KWANDIKA EMAIL ==== */}
        {step === 'email' && !magicLinkSent && (
          <form onSubmit={handleEmailSubmit} className="space-y-4">
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-[#2457FF] focus:outline-none"
                placeholder="you@example.com"
              />
            </div>
            {error && <div className="rounded-lg bg-red-50 p-3 text-sm text-red-600">{error}</div>}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-[#2457FF] py-3 font-bold text-white hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? 'Sending...' : 'Continue with Email'}
            </button>
          </form>
        )}

        {/* ==== STEP 2: KWEMEZA EMAIL (MAGIC LINK) ==== */}
        {magicLinkSent && (
          <div className="rounded-xl bg-green-50 p-6 border border-green-200 text-center mb-4">
            <div className="text-4xl mb-2">📩</div>
            <h3 className="text-lg font-bold text-green-800 mb-1">Check your email!</h3>
            <p className="text-sm text-green-700">
              Twebwe twohereje ubutumwa kuri <b>{email}</b>. Kanda kuri link iri muri iyo email kugira ngo wemeze ko ari wowe.
            </p>
            <button
              onClick={() => {
                setMagicLinkSent(false);
                setStep('password'); // Nyuma yo kwemeza, ujya kuri step ya password
              }}
              className="mt-4 text-sm font-bold text-[#2457FF] hover:underline"
            >
              I have verified my email (Continue to password)
            </button>
          </div>
        )}

        {/* ==== STEP 3: KWANDIKA PASSWORD (Nyuma yo kwemeza) ==== */}
        {step === 'password' && !magicLinkSent && (
          <form onSubmit={handlePasswordLogin} className="space-y-4">
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-[#2457FF] focus:outline-none"
                placeholder="••••••••"
              />
            </div>
            {error && <div className="rounded-lg bg-red-50 p-3 text-sm text-red-600">{error}</div>}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-[#2457FF] py-3 font-bold text-white hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? 'Logging in...' : 'Log In'}
            </button>
          </form>
        )}

        <p className="mt-6 text-center text-sm text-gray-600">
          Don't have an account?{' '}
          <Link href="/signup" className="font-semibold text-[#2457FF] hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </main>
  );
}