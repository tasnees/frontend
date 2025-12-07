import React, { useState } from 'react';
import { api } from '../services/api';

interface LoginPageProps {
  onNavigate?: (page: string) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onNavigate }) => {
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [rememberMe, setRememberMe] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      // Call the real API
      const response = await api.auth.login({ email, password });
      console.log('Login successful:', response);
      
      // Redirect to intro page after successful login
      onNavigate?.('intro');
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Login failed';
      setError(errorMessage);
      console.error('Login error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center bg-background-light dark:bg-background-dark bg-cover bg-center">
      {/* Background Gradient */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-background-dark/80" />
        <div className="absolute bottom-0 left-[-20%] right-0 top-[-10%] h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle_farthest-side,rgba(17,82,212,0.3),rgba(255,255,255,0))]" />
        <div className="absolute bottom-0 right-[-20%] top-[-10%] h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle_farthest-side,rgba(17,82,212,0.2),rgba(255,255,255,0))]" />
      </div>

      {/* Login Form Card */}
      <div className="relative z-10 flex w-full max-w-md flex-col items-center justify-center p-4 sm:p-6 lg:p-8">
        <div className="w-full rounded-xl bg-background-dark/50 p-8 shadow-2xl backdrop-blur-lg border border-white/10">
          {/* Header */}
          <div className="flex flex-col items-center space-y-4">
            <svg
              className="h-10 w-10 text-primary"
              fill="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" />
            </svg>
            <div className="text-center">
              <p className="text-white text-3xl font-black leading-tight tracking-[-0.033em]">Welcome Back</p>
              <p className="text-gray-400 text-base font-normal leading-normal mt-2">
                Securely login to your Qubic Coin account.
              </p>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="mt-8 flex flex-col gap-y-6">
            {/* Username/Email Field */}
            <label className="flex flex-col flex-1">
              <p className="text-white text-sm font-medium leading-normal pb-2">Username or Email <span className="text-red-500">*</span></p>
              <div className="flex w-full flex-1 items-stretch rounded-lg">
                <div className="text-gray-400 flex border-none bg-[#282e39] items-center justify-center pl-4 rounded-l-lg border-r-0">
                  <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>
                    person
                  </span>
                </div>
                <input
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 focus:ring-offset-0 focus:ring-offset-background-dark border-none bg-[#282e39] h-14 placeholder:text-gray-500 p-4 rounded-l-none text-base font-normal leading-normal"
                  placeholder="Enter your username or email"
                />
              </div>
            </label>

            {/* Password Field */}
            <label className="flex flex-col flex-1">
              <p className="text-white text-sm font-medium leading-normal pb-2">Password <span className="text-red-500">*</span></p>
              <div className="flex w-full flex-1 items-stretch rounded-lg">
                <div className="text-gray-400 flex border-none bg-[#282e39] items-center justify-center pl-4 rounded-l-lg border-r-0">
                  <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>
                    lock
                  </span>
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 focus:ring-offset-0 focus:ring-offset-background-dark border-none bg-[#282e39] h-14 placeholder:text-gray-500 p-4 rounded-l-none text-base font-normal leading-normal"
                  placeholder="Enter your password"
                />
              </div>
            </label>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-5 w-5 rounded border-gray-600 border-2 bg-transparent text-primary checked:bg-primary checked:border-primary focus:ring-2 focus:ring-offset-0 focus:ring-primary/50 focus:ring-offset-background-dark focus:outline-none cursor-pointer"
                />
                <p className="text-white text-sm font-normal leading-normal">Remember Me</p>
              </label>
              <a className="text-sm font-medium text-primary hover:underline" href="#">
                Forgot Password?
              </a>
            </div>

            {/* Error Message */}
            {error && (
              <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/50">
                <p className="text-red-500 text-sm font-medium">{error}</p>
              </div>
            )}

            {/* Login Button */}
            <button
              type="submit"
              disabled={loading}
              className="flex min-w-[84px] w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-primary text-white text-base font-bold leading-normal tracking-[0.015em] hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 focus:ring-offset-background-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span className="truncate">{loading ? 'Logging in...' : 'Login'}</span>
            </button>
          </form>

          {/* Sign Up Link */}
          <div className="mt-8 text-center">
            <p className="text-sm text-gray-400">
              Don't have an account?{' '}
              <button 
                onClick={() => onNavigate?.('signup')}
                className="font-semibold text-primary hover:underline cursor-pointer bg-transparent border-none"
              >
                Sign Up
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
