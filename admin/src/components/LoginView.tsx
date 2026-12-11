import { useState, type FormEvent } from 'react';
import { Eye, EyeOff, Lock, Mail, ShoppingBag } from 'lucide-react';
import { ADMIN_EMAIL, ADMIN_PASSWORD, validateAdminLogin } from '../utils/storeLogic';

interface LoginViewProps {
  shopName: string;
  onLoginSuccess: () => void;
}

export function LoginView({ shopName, onLoginSuccess }: LoginViewProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const result = validateAdminLogin(email, password);
    if (!result.valid) {
      setError(result.error ?? 'Invalid credentials.');
      return;
    }
    setError(null);
    onLoginSuccess();
  };

  const handleFillDemo = () => {
    setEmail(ADMIN_EMAIL);
    setPassword(ADMIN_PASSWORD);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-[#F6F6F8] flex flex-col justify-center items-center px-4 py-10">
      <div className="w-full max-w-[420px]">
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-lg bg-[#111113] text-white flex items-center justify-center">
            <ShoppingBag className="w-5 h-5 text-purple-400" aria-hidden="true" />
          </div>
          <div>
            <p className="font-display text-lg font-bold tracking-tight text-[#111113]">
              {shopName}
            </p>
            <p className="text-xs text-zinc-500">Store Admin Panel</p>
          </div>
        </div>

        <div className="bg-white border border-zinc-200 rounded-xl p-6 sm:p-8 shadow-xs">
          <div className="mb-6">
            <h1 className="font-display text-2xl font-bold tracking-tight text-[#111113]">
              Log in to Admin
            </h1>
            <p className="text-sm text-zinc-500 mt-1">
              Sign in with your store owner credentials to manage products and orders.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label
                htmlFor="login-email"
                className="block text-sm font-medium text-[#111113] mb-1.5"
              >
                Email
              </label>
              <div className="relative">
                <Mail
                  className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="admin@shop.com"
                  className="w-full h-11 pl-10 pr-3.5 text-sm bg-white border border-zinc-300 rounded-lg text-[#111113] placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-purple-600/20 focus:border-purple-600 transition-colors"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="block text-sm font-medium text-[#111113] mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <Lock
                  className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="Enter your password"
                  className="w-full h-11 pl-10 pr-11 text-sm bg-white border border-zinc-300 rounded-lg text-[#111113] placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-purple-600/20 focus:border-purple-600 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-zinc-400 hover:text-zinc-700 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-600"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Eye className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <div
                role="alert"
                className="text-xs font-medium text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-3.5 py-2.5"
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full h-11 bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-sm font-semibold rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-600 focus-visible:ring-offset-2 cursor-pointer"
            >
              Login
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-zinc-200 flex items-center justify-between gap-3">
            <div className="text-xs text-zinc-500">
              <span>Demo access: </span>
              <span className="font-mono-num text-zinc-800">admin@shop.com</span>
              <span className="mx-1">/</span>
              <span className="font-mono-num text-zinc-800">admin123</span>
            </div>
            <button
              type="button"
              onClick={handleFillDemo}
              className="text-xs font-semibold text-purple-700 hover:text-purple-900 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Fill credentials
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
