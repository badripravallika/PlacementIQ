
import React, { useState } from 'react';
import {
  GraduationCap,
  Lock,
  User,
  ArrowRight,
  AlertCircle,
  Home,
  UserPlus
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function LoginPage({ onRegister, onHome }) {
  const { login } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);
    const success = await login(username, password);
    setLoading(false);

    if (!success) {
      setErrorMsg('Invalid username or password. Please verify your credentials and try again.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-[#F3F1E9] text-[#142B36]">
      <div className="w-full max-w-md">

        {/* Navigation */}
        <div className="flex justify-between items-center mb-6">
          <button
            onClick={onHome}
            className="flex items-center gap-2 text-sm font-semibold hover:text-[#16866A]"
          >
            <Home size={17} /> Home
          </button>

          <button
            onClick={onRegister}
            className="flex items-center gap-2 text-sm font-semibold text-[#16866A] hover:underline"
          >
            <UserPlus size={17} /> Sign Up
          </button>
        </div>

        {/* Brand header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#16866A] text-white shadow-xl mb-4">
            <GraduationCap className="w-8 h-8" />
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Placement<span className="text-[#16866A]">IQ</span>
          </h1>

          <p className="text-xs sm:text-sm text-slate-500 mt-1 font-medium">
            Student Placement Data Analysis & Management System
          </p>
        </div>

        {/* Login card */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-[#DFE4DC]">
          <h2 className="text-lg font-bold mb-5">
            Sign In to PlacementIQ
          </h2>

          {errorMsg && (
            <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold mb-1.5">
                Username
              </label>

              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <User className="w-4 h-4" />
                </div>

                <input
                  type="text"
                  value={username}
                  onChange={(e) => {
                    setUsername(e.target.value);
                    if (errorMsg) setErrorMsg('');
                  }}
                  required
                  autoComplete="username"
                  placeholder="Enter your registered username"
                  className="w-full pl-10 pr-4 py-2.5 bg-[#F8F8F5] border border-[#DFE4DC] rounded-xl text-sm focus:outline-none focus:border-[#16866A]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1.5">
                Password
              </label>

              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Lock className="w-4 h-4" />
                </div>

                <input
                  type="password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errorMsg) setErrorMsg('');
                  }}
                  required
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  className="w-full pl-10 pr-4 py-2.5 bg-[#F8F8F5] border border-[#DFE4DC] rounded-xl text-sm focus:outline-none focus:border-[#16866A]"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 py-3 px-4 bg-[#16866A] hover:bg-[#116B55] text-white font-semibold rounded-xl text-sm transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <span>Sign In</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <p className="text-center text-sm text-slate-500 mt-6">
            Don't have an account?{' '}
            <button
              onClick={onRegister}
              className="font-bold text-[#16866A] hover:underline"
            >
              Create Account
            </button>
          </p>
        </div>

        <div className="text-center mt-6 text-xs text-slate-400 font-medium">
          PlacementIQ · Student Placement Analytics System
        </div>
      </div>
    </div>
  );
}
