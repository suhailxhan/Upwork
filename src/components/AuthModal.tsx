import React, { useState } from 'react';
import { X, Lock, Mail, User as UserIcon, Check } from 'lucide-react';
import { api } from '../services/api';
import { User } from '../../server';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode: 'login' | 'register';
  onAuthSuccess: (user: User) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  initialMode,
  onAuthSuccess
}) => {
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('sarah.chen@finscale.io');
  const [role, setRole] = useState<'CLIENT' | 'FREELANCER'>('CLIENT');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      if (mode === 'login') {
        const res = await api.login(email.trim());
        onAuthSuccess(res.user);
        onClose();
      } else {
        if (!name.trim()) {
          setError('Full name is required to create an account.');
          setLoading(false);
          return;
        }
        const res = await api.register({
          name: name.trim(),
          email: email.trim(),
          role
        });
        onAuthSuccess(res.user);
        onClose();
      }
    } catch (err: any) {
      setError(err.message || 'Authentication error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const selectDemoAccount = (demoEmail: string) => {
    setEmail(demoEmail);
    setMode('login');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white rounded-3xl border border-[#D5E0D5] max-w-md w-full p-6 sm:p-8 shadow-2xl my-8">
        <div className="flex items-center justify-between pb-4 border-b border-[#D5E0D5]">
          <div className="flex items-center gap-1 text-xl font-bold tracking-tight text-[#001E00]">
            <span>DevPort</span>
            <span className="text-[#14A800] text-2xl leading-none">.</span>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-[#5E6D55] hover:text-[#001E00] rounded-full hover:bg-[#F2F7F2] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mode Toggle Tabs */}
        <div className="flex border-b border-[#D5E0D5] mt-4">
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setError(null);
            }}
            className={`flex-1 pb-3 text-xs font-bold transition-colors cursor-pointer text-center ${
              mode === 'login'
                ? 'text-[#14A800] border-b-2 border-[#14A800]'
                : 'text-[#5E6D55] hover:text-[#001E00]'
            }`}
          >
            Log in to DevPort
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('register');
              setError(null);
            }}
            className={`flex-1 pb-3 text-xs font-bold transition-colors cursor-pointer text-center ${
              mode === 'register'
                ? 'text-[#14A800] border-b-2 border-[#14A800]'
                : 'text-[#5E6D55] hover:text-[#001E00]'
            }`}
          >
            Create an Account
          </button>
        </div>

        {/* Demo Fast Account Switcher */}
        <div className="mt-4 p-3 bg-[#F2F7F2] rounded-xl border border-[#D5E0D5]">
          <div className="text-[11px] font-bold text-[#001E00] mb-2">
            ⚡ Quick Demo Accounts (1-Click Test):
          </div>
          <div className="grid grid-cols-1 gap-1.5 text-xs">
            <button
              type="button"
              onClick={() => selectDemoAccount('sarah.chen@finscale.io')}
              className={`text-left px-2.5 py-1.5 rounded-lg border transition-all cursor-pointer flex items-center justify-between ${
                email === 'sarah.chen@finscale.io'
                  ? 'bg-white border-[#14A800] font-semibold text-[#001E00]'
                  : 'bg-white/70 border-transparent hover:bg-white text-[#5E6D55]'
              }`}
            >
              <span>Sarah Chen (Client - FinScale Tech)</span>
              {email === 'sarah.chen@finscale.io' && <Check className="w-3.5 h-3.5 text-[#14A800]" />}
            </button>
            <button
              type="button"
              onClick={() => selectDemoAccount('alex.rivera@dev.pro')}
              className={`text-left px-2.5 py-1.5 rounded-lg border transition-all cursor-pointer flex items-center justify-between ${
                email === 'alex.rivera@dev.pro'
                  ? 'bg-white border-[#14A800] font-semibold text-[#001E00]'
                  : 'bg-white/70 border-transparent hover:bg-white text-[#5E6D55]'
              }`}
            >
              <span>Alex Rivera (Freelancer - Java & React Architect)</span>
              {email === 'alex.rivera@dev.pro' && <Check className="w-3.5 h-3.5 text-[#14A800]" />}
            </button>
          </div>
        </div>

        {error && (
          <div className="mt-4 p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          {mode === 'register' && (
            <>
              <div>
                <label className="block text-xs font-bold text-[#001E00] mb-1">
                  Full Name *
                </label>
                <div className="relative">
                  <UserIcon className="w-4 h-4 text-[#5E6D55] absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Jane Doe"
                    className="w-full text-xs sm:text-sm pl-9 pr-4 py-2.5 bg-[#F2F7F2] border border-[#D5E0D5] rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#14A800]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#001E00] mb-1">
                  I want to:
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setRole('CLIENT')}
                    className={`py-2 text-xs font-semibold rounded-xl border transition-all cursor-pointer ${
                      role === 'CLIENT'
                        ? 'bg-[#14A800] text-white border-[#14A800]'
                        : 'bg-[#F2F7F2] text-[#001E00] border-[#D5E0D5]'
                    }`}
                  >
                    Hire for a Project
                  </button>
                  <button
                    type="button"
                    onClick={() => setRole('FREELANCER')}
                    className={`py-2 text-xs font-semibold rounded-xl border transition-all cursor-pointer ${
                      role === 'FREELANCER'
                        ? 'bg-[#14A800] text-white border-[#14A800]'
                        : 'bg-[#F2F7F2] text-[#001E00] border-[#D5E0D5]'
                    }`}
                  >
                    Work as a Freelancer
                  </button>
                </div>
              </div>
            </>
          )}

          <div>
            <label className="block text-xs font-bold text-[#001E00] mb-1">
              Work Email Address *
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#5E6D55] absolute left-3 top-3" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full text-xs sm:text-sm pl-9 pr-4 py-2.5 bg-[#F2F7F2] border border-[#D5E0D5] rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#14A800]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-[#14A800] hover:bg-[#108A00] text-white text-xs sm:text-sm font-bold rounded-full transition-colors cursor-pointer shadow-sm disabled:opacity-50 mt-2"
          >
            {loading ? 'Authenticating...' : mode === 'login' ? 'Log In' : 'Create Free Account'}
          </button>
        </form>
      </div>
    </div>
  );
};
