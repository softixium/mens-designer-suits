import React, { useState } from 'react';
import { ArrowLeft, Lock } from 'lucide-react';
import { AdminCredentials } from '../../types/store';
import { validateAdminCredentials } from '../../utils/storeLogic';

interface AdminLoginProps {
  brandName: string;
  storedCredentials: AdminCredentials;
  onSuccess: () => void;
  onReturnStorefront: () => void;
}

export const AdminLogin: React.FC<AdminLoginProps> = ({
  brandName,
  storedCredentials,
  onSuccess,
  onReturnStorefront,
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password) {
      setError('Please enter both your administrator email and password.');
      return;
    }

    if (!validateAdminCredentials(email, password, storedCredentials)) {
      setError('Invalid demonstration credentials. Check the project README for access details.');
      return;
    }

    onSuccess();
  };

  return (
    <div className="min-h-screen bg-[#141413] text-[#F7F5F2] flex flex-col justify-between px-4 py-8">
      <div className="max-w-md w-full mx-auto">
        <button
          type="button"
          onClick={onReturnStorefront}
          className="inline-flex items-center gap-2 text-xs text-[#F7F5F2]/75 hover:text-[#F7F5F2] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Return to Storefront</span>
        </button>
      </div>

      <div className="max-w-md w-full mx-auto bg-[#1D1C1A] border border-white/12 p-8 sm:p-10">
        <div className="flex items-center gap-2.5 text-xs uppercase tracking-[0.14em] text-[#C7A173] mb-3">
          <Lock className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Store Administration</span>
        </div>

        <h1 className="font-editorial text-3xl font-bold text-[#F7F5F2] mb-2">
          {brandName || 'YOUR BRAND NAME'} Admin
        </h1>
        <p className="text-xs text-[#F7F5F2]/65 leading-relaxed mb-6">
          Demo admin login. All changes made here are saved locally in your browser and update the website right away.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <p
              role="alert"
              className="text-xs text-[#FCA5A5] bg-[#7F1D1D]/40 border border-[#EF4444]/40 px-3 py-2.5"
            >
              {error}
            </p>
          )}

          <div>
            <label htmlFor="admin-email" className="block text-xs text-[#F7F5F2]/75 mb-1.5">
              Username
            </label>
            <input
              id="admin-email"
              type="text"
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter admin username"
              className="w-full px-3.5 py-2.5 bg-[#141413] border border-white/15 text-sm text-[#F7F5F2] placeholder:text-[#F7F5F2]/35 focus:outline-none focus:border-[#C7A173]"
            />
          </div>

          <div>
            <label htmlFor="admin-password" className="block text-xs text-[#F7F5F2]/75 mb-1.5">
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="w-full px-3.5 py-2.5 bg-[#141413] border border-white/15 text-sm text-[#F7F5F2] placeholder:text-[#F7F5F2]/35 focus:outline-none focus:border-[#C7A173]"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 px-5 bg-[#F7F5F2] text-[#141413] text-xs font-semibold uppercase tracking-wider hover:bg-[#E8E3DB] transition-colors cursor-pointer"
          >
            Sign In to Admin Portal
          </button>
        </form>
      </div>

      <p className="max-w-md w-full mx-auto text-center text-[11px] text-[#F7F5F2]/45">
        Softixium Menswear E-Commerce Demonstration · Local Browser Persistence Only
      </p>
    </div>
  );
};
