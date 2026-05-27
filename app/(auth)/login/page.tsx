'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { Shield, User, Lock, Loader2, AlertCircle, Eye, EyeOff } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const result = await signIn('credentials', {
        username,
        password,
        redirect: false,
      });

      if (result?.error) {
        setError('Username atau password salah');
      } else {
        router.push('/dashboard');
        router.refresh();
      }
    } catch {
      setError('Terjadi kesalahan. Coba lagi.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center px-5 py-8 min-h-dvh">
      {/* Error toast */}
      {error && (
        <div className="fixed top-4 left-4 right-4 z-50 animate-fade-in-up">
          <div className="flex items-center gap-3 px-4 py-3 bg-red-500/15 border border-red-500/30 rounded-xl backdrop-blur-xl">
            <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
            <p className="text-sm text-red-300 font-medium">{error}</p>
          </div>
        </div>
      )}

      {/* Logo section */}
      <div className="flex flex-col items-center mb-8 animate-fade-in-up">
        {/* Shield logo with glow */}
        <div className="relative mb-5">
          <div className="absolute inset-0 bg-blue-500/20 rounded-3xl blur-2xl scale-150" />
          <div className="relative w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-700 rounded-3xl flex items-center justify-center shadow-lg shadow-blue-500/30 animate-pulse-glow">
            <Shield className="w-10 h-10 text-white" strokeWidth={2.5} />
          </div>
        </div>

        {/* Brand text */}
        <h1 className="text-3xl font-black tracking-tight text-white mb-1">
          SMAT <span className="text-blue-400">PRO</span>
        </h1>
        <p className="text-sm text-slate-500 font-medium tracking-wide">
          Sistem Monitoring Aset Terpadu
        </p>
      </div>

      {/* Login card */}
      <div
        className="w-full max-w-sm glass-card p-6 animate-fade-in-up"
        style={{ animationDelay: '0.1s' }}
      >
        <h2 className="text-lg font-bold text-white mb-1">Selamat Datang</h2>
        <p className="text-sm text-slate-400 mb-6">
          Masuk untuk melanjutkan ke dashboard
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Username field */}
          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">
              Username
            </label>
            <div className="relative">
              <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-500" />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="input-field pl-11"
                placeholder="Masukkan username"
                autoComplete="username"
                required
                disabled={isLoading}
              />
            </div>
          </div>

          {/* Password field */}
          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-500" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-field pl-11 pr-11"
                placeholder="Masukkan password"
                autoComplete="current-password"
                required
                disabled={isLoading}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors touch-target"
                tabIndex={-1}
              >
                {showPassword ? (
                  <EyeOff className="w-4.5 h-4.5" />
                ) : (
                  <Eye className="w-4.5 h-4.5" />
                )}
              </button>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isLoading || !username || !password}
            className="btn-primary w-full flex items-center justify-center gap-2 mt-6"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Memproses...</span>
              </>
            ) : (
              <span>Masuk</span>
            )}
          </button>
        </form>
      </div>

      {/* Footer */}
      <p
        className="mt-8 text-xs text-slate-600 animate-fade-in-up"
        style={{ animationDelay: '0.2s' }}
      >
        © 2026 SMAT PRO v1.0
      </p>
    </div>
  );
}
