import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAdminAuth } from '../../context/AdminAuthContext';
import { Lock, Mail, ArrowRight, AlertCircle, Database } from 'lucide-react';

const MAX_LOGIN_ATTEMPTS = 5;
const LOCKOUT_SECONDS = 30;

export const AdminLoginPage: React.FC = () => {
  const { login, isConfigured } = useAdminAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [lockoutRemaining, setLockoutRemaining] = useState(0);

  const rawFrom = (location.state as any)?.from?.pathname;
  const from = typeof rawFrom === 'string' && rawFrom.startsWith('/admin') ? rawFrom : '/admin/dashboard';

  useEffect(() => {
    if (lockoutRemaining <= 0) return;
    const timer = setTimeout(() => setLockoutRemaining((prev) => prev - 1), 1000);
    return () => clearTimeout(timer);
  }, [lockoutRemaining]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (lockoutRemaining > 0) return;
    setErrorMessage(null);
    setLoading(true);

    try {
      const res = await login(email, password);
      if (res.success) {
        setFailedAttempts(0);
        navigate(from, { replace: true });
      } else {
        const nextAttempts = failedAttempts + 1;
        setFailedAttempts(nextAttempts);
        if (nextAttempts >= MAX_LOGIN_ATTEMPTS) {
          setLockoutRemaining(LOCKOUT_SECONDS);
          setFailedAttempts(0);
          setErrorMessage(`Too many failed attempts. Please wait ${LOCKOUT_SECONDS}s before trying again.`);
        } else {
          setErrorMessage(res.error || 'Failed to authenticate.');
        }
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'An unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0C0E] text-[#F2F1EC] flex flex-col justify-center items-center px-4 py-12 selection:bg-[#22D3B8]/30">
      <div className="w-full max-w-md">
        {/* Brand Header */}
        <div className="text-center mb-8">
          <div className="inline-block mb-3 select-none">
            <span className="font-extrabold uppercase leading-tight text-3xl tracking-tight block text-white text-center">
              RUPESH<br />SAHA<span style={{ color: '#22D3B8' }}>.</span>
            </span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-white">Administrator Login</h1>
          <p className="text-sm text-slate-400 mt-1 font-mono">
            Rupesh Saha Portfolio Control Center
          </p>
        </div>

        {/* Configuration Notice if Supabase is unconfigured */}
        {!isConfigured && (
          <div className="mb-6 p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs space-y-2">
            <div className="flex items-center gap-2 font-semibold">
              <Database size={16} className="text-amber-400 shrink-0" />
              <span>Supabase Not Yet Connected</span>
            </div>
            <p className="text-amber-200/80 leading-relaxed">
              To connect your database and activate admin authentication:
            </p>
            <ol className="list-decimal pl-4 space-y-1 text-slate-300">
              <li>Create a Supabase project at <a href="https://supabase.com" target="_blank" rel="noreferrer" className="underline text-amber-300">supabase.com</a>.</li>
              <li>Add your credentials to <code className="bg-black/40 px-1 py-0.5 rounded text-amber-200">.env</code> using <code className="bg-black/40 px-1 py-0.5 rounded">.env.example</code>.</li>
              <li>Execute <code className="bg-black/40 px-1 py-0.5 rounded">supabase/schema.sql</code> in SQL Editor.</li>
              <li>Create an Admin user and run <code className="bg-black/40 px-1 py-0.5 rounded">supabase/create_admin.sql</code>.</li>
            </ol>
          </div>
        )}

        {/* Error notification */}
        {errorMessage && (
          <div className="mb-6 p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-start gap-3">
            <AlertCircle size={16} className="text-rose-400 shrink-0 mt-0.5" />
            <div className="flex-1 leading-relaxed">{errorMessage}</div>
          </div>
        )}

        {/* Login Card */}
        <div className="bg-[#141618] border border-[#26292D] rounded-2xl p-6 sm:p-8 shadow-xl">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-mono font-medium text-slate-400 mb-2">
                ADMIN EMAIL
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                  <Mail size={16} />
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="off"
                  className="w-full bg-[#0B0C0E] border border-[#26292D] rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-[#22D3B8] transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono font-medium text-slate-400 mb-2">
                SECURE PASSWORD
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                  <Lock size={16} />
                </div>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="new-password"
                  className="w-full bg-[#0B0C0E] border border-[#26292D] rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-[#22D3B8] transition-colors"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading || !isConfigured || lockoutRemaining > 0}
              className={`w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-medium text-sm transition-all duration-200 ${loading || !isConfigured || lockoutRemaining > 0
                  ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                  : 'bg-[#22D3B8] text-black hover:bg-[#22D3B8]/90 active:scale-[0.99] font-semibold shadow-lg shadow-[#22D3B8]/20'
                }`}
            >
              {lockoutRemaining > 0 ? (
                <span>Try again in {lockoutRemaining}s</span>
              ) : loading ? (
                <span>Authenticating...</span>
              ) : (
                <>
                  <span>Sign In to Admin</span>
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-[#26292D] flex items-center justify-between text-xs text-slate-500">
            <Link to="/" className="hover:text-slate-300 transition-colors">
              ← Return to website
            </Link>
            <span className="flex items-center gap-1 font-mono text-[11px]">
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

