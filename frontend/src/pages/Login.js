import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Pill, Loader2, Eye, EyeOff, ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Login() {
  const [phone, setPhone] = useState('+92');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const { login, isLoading, error, clearError } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    clearError();

    const success = await login(phone, password);

    if (success) {
      toast.success('Welcome back!');
      navigate('/dashboard');
    } else {
      toast.error(error || 'Login failed');
    }
  };

  return (
    <div className="min-h-screen bg-[#071812] relative flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 overflow-hidden">

      {/* Background Glow Effects */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-[#29D28B]/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-20 w-72 h-72 bg-[#1AA66B]/10 rounded-full blur-3xl"></div>

      <div className="max-w-md w-full relative z-10">

        {/* Back Link */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-gray-400 hover:text-[#29D28B] mb-8 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>

        {/* Logo & Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-[#29D28B] rounded-2xl mb-6 shadow-lg shadow-[#29D28B]/30">
            <Pill className="h-8 w-8 text-white" />
          </div>

          <h2 className="text-3xl font-bold text-white">
            Welcome Back
          </h2>

          <p className="mt-2 text-gray-400">
            Sign in to manage your subscriptions
          </p>
        </div>

        {/* Login Card */}
        <div className="bg-[#0D231B] border border-[#1AA66B]/30 rounded-3xl p-8 backdrop-blur-xl shadow-2xl">

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Phone Number */}
            <div>
              <label className="block text-sm font-semibold text-white mb-2">
                Phone Number
              </label>

              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+923001234567"
                pattern="^\+92[0-9]{10}$"
                required
                className="w-full px-4 py-3 bg-[#071812] border border-[#1AA66B]/30 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#29D28B] focus:ring-2 focus:ring-[#29D28B]/20 transition-all"
              />

              <p className="mt-2 text-xs text-gray-500">
                Format: +92XXXXXXXXXX
              </p>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-semibold text-white mb-2">
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  minLength={6}
                  className="w-full px-4 py-3 bg-[#071812] border border-[#1AA66B]/30 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#29D28B] focus:ring-2 focus:ring-[#29D28B]/20 transition-all pr-12"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-[#29D28B] transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="bg-[#F5B842]/10 border border-[#F5B842]/30 text-[#F5B842] p-3 rounded-xl text-sm">
                {error}
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#29D28B] hover:bg-[#1AA66B] text-white font-semibold py-3.5 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-[#29D28B]/20 disabled:opacity-50"
            >
              {isLoading ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                'Sign In'
              )}
            </button>

          </form>

          {/* Register Link */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-400">
              Don't have an account?{' '}
              <Link
                to="/register"
                className="text-[#29D28B] hover:text-[#1AA66B] font-semibold transition-colors"
              >
                Register Now
              </Link>
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}