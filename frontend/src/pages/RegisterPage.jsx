
import React, { useState } from 'react';
import {
  GraduationCap,
  User,
  Mail,
  Lock,
  UserRound,
  ArrowRight,
  Eye,
  ShieldCheck,
  Home
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function RegisterPage({ onLogin, onHome }) {
  const { register } = useAuth();

  const [form, setForm] = useState({
    username: '',
    full_name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const updateField = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (form.password.length < 8) {
      setError('Password must contain at least 8 characters.');
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);

    const result = await register({
      username: form.username.trim(),
      full_name: form.full_name.trim(),
      email: form.email.trim(),
      password: form.password
    });

    setLoading(false);

    if (result.success) {
      onLogin();
    } else {
      setError(
        typeof result.error === 'string'
          ? result.error
          : 'Please check your details and try again.'
      );
    }
  };

  const fields = [
    { name: 'full_name', label: 'Full Name', icon: UserRound, type: 'text', placeholder: 'Enter your full name' },
    { name: 'username', label: 'Username', icon: User, type: 'text', placeholder: 'Choose a username' },
    { name: 'email', label: 'Email Address', icon: Mail, type: 'email', placeholder: 'Enter your email address' },
    { name: 'password', label: 'Password', icon: Lock, type: 'password', placeholder: 'Minimum 8 characters' },
    { name: 'confirmPassword', label: 'Confirm Password', icon: Lock, type: 'password', placeholder: 'Enter password again' }
  ];

  return (
    <div className="min-h-screen bg-[#F3F1E9] flex items-center justify-center p-4">
      <div className="w-full max-w-lg">

        <div className="flex justify-between items-center mb-6">
          <button onClick={onHome} className="flex items-center gap-2 text-[#142B36] font-semibold text-sm hover:text-[#16866A]">
            <Home size={17} /> Home
          </button>

          <div className="flex items-center gap-2">
            <GraduationCap size={27} className="text-[#16866A]" />
            <span className="font-extrabold text-xl text-[#142B36]">
              Placement<span className="text-[#16866A]">IQ</span>
            </span>
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-[#DFE4DC] shadow-xl p-6 sm:p-9">

          <div className="mb-7">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#16866A] mb-2">
              Create your account
            </p>
            <h1 className="text-3xl font-extrabold text-[#142B36]">
              Join PlacementIQ
            </h1>
            <p className="text-sm text-slate-500 mt-2">
              Create an account to explore placement insights and analytics.
            </p>
          </div>

          {error && (
            <div className="mb-5 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {fields.map((field) => {
              const Icon = field.icon;

              return (
                <div key={field.name}>
                  <label className="block text-sm font-semibold text-[#142B36] mb-1.5">
                    {field.label}
                  </label>

                  <div className="relative">
                    <Icon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />

                    <input
                      type={field.type}
                      name={field.name}
                      value={form[field.name]}
                      onChange={updateField}
                      placeholder={field.placeholder}
                      required
                      minLength={field.name === 'username' ? 3 : field.name === 'password' || field.name === 'confirmPassword' ? 8 : undefined}
                      autoComplete={field.name === 'password' || field.name === 'confirmPassword' ? 'new-password' : field.name === 'email' ? 'email' : 'off'}
                      className="w-full pl-11 pr-4 py-3 rounded-xl border border-[#DFE4DC] bg-[#F8F8F5] text-sm text-[#142B36] outline-none focus:border-[#16866A] focus:ring-2 focus:ring-[#16866A]/10"
                    />
                  </div>
                </div>
              );
            })}

            <div className="flex items-start gap-3 p-4 rounded-xl bg-[#E3F1EB] border border-[#C9E5D8]">
              <ShieldCheck className="w-5 h-5 text-[#16866A] shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-bold text-[#142B36]">
                  Viewer Account
                </p>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  New accounts automatically receive Viewer access. You can explore dashboards, analytics and reports, but cannot modify system data.
                </p>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl bg-[#16866A] hover:bg-[#116B55] text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors disabled:opacity-60"
            >
              {loading ? 'Creating account...' : 'Create Account'}
              {!loading && <ArrowRight size={17} />}
            </button>
          </form>

          <p className="text-center text-sm text-slate-500 mt-6">
            Already have an account?{' '}
            <button onClick={onLogin} className="font-bold text-[#16866A] hover:underline">
              Sign In
            </button>
          </p>
        </div>

        <p className="text-center text-xs text-slate-400 mt-5">
          PlacementIQ · Student Placement Analytics System
        </p>
      </div>
    </div>
  );
}
