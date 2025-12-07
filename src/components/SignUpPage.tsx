import React, { useState } from 'react';
import { api } from '../services/api';

interface SignUpPageProps {
  onNavigate?: (page: string) => void;
}

const SignUpPage: React.FC<SignUpPageProps> = ({ onNavigate }) => {
  const [fullName, setFullName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [agreeToTerms, setAgreeToTerms] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  // Calculate password strength
  const calculatePasswordStrength = (pwd: string): number => {
    let strength = 0;
    if (pwd.length >= 8) strength += 25;
    if (pwd.length >= 12) strength += 25;
    if (/[A-Z]/.test(pwd)) strength += 25;
    if (/[0-9]/.test(pwd)) strength += 25;
    return strength;
  };

  const passwordStrength = calculatePasswordStrength(password);

  const getPasswordStrengthColor = (strength: number): string => {
    if (strength <= 25) return 'bg-red-500';
    if (strength <= 50) return 'bg-orange-500';
    if (strength <= 75) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Validate terms agreement
    if (!agreeToTerms) {
      setError('Please agree to the Terms of Service and Privacy Policy');
      setLoading(false);
      return;
    }

    try {
      // Call the real API
      const response = await api.auth.register({
        email,
        password,
        full_name: fullName,
      });
      console.log('Registration successful:', response);
      
      // Redirect to login page after successful signup
      onNavigate?.('login');
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Registration failed';
      setError(errorMessage);
      console.error('Registration error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignUp = () => {
    console.log('Sign up with Google');
  };

  const handleAppleSignUp = () => {
    console.log('Sign up with Apple');
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
      <div className="flex-grow">
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen">
          {/* Left Visual Panel */}
          <div className="hidden lg:flex flex-col items-center justify-center bg-zinc-900 p-12 text-white relative">
            <div 
              className="absolute inset-0 bg-cover bg-center" 
              style={{ 
                backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAcQRsbcFAqu7uo93qdhdh1g-QAHEakC8e53qBLU9Q_0UDGf1tN2gzoHUSeSJgTl-U00aDPISxfQYDbQijJR8ws-4YQ-MhM3JHwhhBqMvB92zww87RDHwErmTcOdfPGz_Krh7ib1KBdiI-_xGQZ_wu2N7VZoDVIb6bc2e8jSz9wMxudydbimd5c_ojXX-RaIZurJ7D5FK67GhZE061z1db_ZPg9GcaVS4R8W1YEDf0mFtFfhe8INrPOqmueQSwfysqadRp0PpIU0nrC')",
                opacity: 0.15 
              }}
            />
            <div className="relative z-10 text-center space-y-6">
              <svg 
                className="h-12 w-12 text-primary mx-auto" 
                fill="currentColor" 
                viewBox="0 0 24 24" 
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" />
              </svg>
              <h1 className="text-4xl font-bold leading-tight tracking-tight text-white">
                The Future of AI-Powered Finance
              </h1>
              <p className="text-lg text-zinc-300 max-w-md mx-auto">
                Join Qubic and take control of your financial future with our intelligent management tools.
              </p>
            </div>
          </div>

          {/* Right Sign-up Form Panel */}
          <div className="flex flex-col items-center justify-center p-6 sm:p-12 w-full bg-background-light dark:bg-background-dark">
            <div className="w-full max-w-md space-y-8">
              <div>
                <svg 
                  className="h-8 w-8 text-primary mx-auto lg:hidden" 
                  fill="currentColor" 
                  viewBox="0 0 24 24" 
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" />
                </svg>
                <h1 className="mt-6 text-center text-3xl font-black tracking-[-0.033em] text-gray-900 dark:text-white">
                  Create Your Account
                </h1>
                <p className="mt-2 text-center text-sm text-gray-600 dark:text-gray-400">
                  Join Qubic Coin today.
                </p>
              </div>

              {/* Social Sign-up Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <button 
                  onClick={handleGoogleSignUp}
                  className="flex-1 flex min-w-[84px] max-w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-primary/10 dark:bg-white/10 text-gray-800 dark:text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-primary/20 dark:hover:bg-white/20 transition-colors"
                >
                  <img 
                    className="w-5 h-5 mr-3" 
                    alt="Google logo" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDPXxYwGwoJNKgXsvGPYbXiE_po_xgda-22TE4UemG3yz05VGqsx7ZrwQR5ocK767MqUqhq4LGsU63XSEuB83LwQUvecSC1A7hyj2e2mupEsmu1QRNQ-ToqrRdYZzBzCncV4BTs8WZ8BHS8-EmbAP8sVQwpeQFhxPViDxHPhY0S7zZV4q4Q5HV2iEFUhSAQnPMXoLgQPvvI4I_k6X8vW0o4wiX-dBG8fGE2YxFJUrOhEmxKIVzFxLxf-SFB41fKXwRuO8Xkx1Gn8fMP"
                  />
                  <span className="truncate">Sign up with Google</span>
                </button>
                <button 
                  onClick={handleAppleSignUp}
                  className="flex-1 flex min-w-[84px] max-w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-primary/10 dark:bg-white/10 text-gray-800 dark:text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-primary/20 dark:hover:bg-white/20 transition-colors"
                >
                  <img 
                    className="w-5 h-5 mr-3 dark:invert" 
                    alt="Apple logo" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAjVwHcYA83d892BLHobLWF3RKx9DVo-gjKWighM1n66SMsu6ojlygAjixnAGW5gFWG3mrjALVBWCWPtOovcCE3nzKPhgoD1zrFE7vRmkEi6boaJ3O_UdHxniMlXjXv7LNWjyxHXjlMPkhwYWofg2L4bx2K6uFCYqE25FewvWioy0UelQMeUQyHo6adoFesJLgGixXZidGHTBinPSO9lh1UhDc2P0PK2S7fiKiQdr_iVh_v2DG6BpyQCO2gXIB2HyMAzIHUw1UmI5ZE"
                  />
                  <span className="truncate">Sign up with Apple</span>
                </button>
              </div>

              {/* Divider */}
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300 dark:border-gray-700"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="bg-background-light dark:bg-background-dark px-2 text-gray-500 dark:text-gray-400">
                    Or continue with
                  </span>
                </div>
              </div>

              {/* Sign-up Form */}
              <form onSubmit={handleSignUp} className="space-y-6">
                {/* Full Name Field */}
                <label className="flex flex-col w-full">
                  <p className="text-sm font-medium leading-normal pb-2 text-gray-900 dark:text-white">
                    Full Name
                  </p>
                  <input 
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-gray-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900/40 focus:border-primary h-12 placeholder:text-gray-400 dark:placeholder:text-gray-500 p-[15px] text-base font-normal leading-normal" 
                    placeholder="Enter your full name"
                  />
                </label>

                {/* Email Field */}
                <label className="flex flex-col w-full">
                  <p className="text-sm font-medium leading-normal pb-2 text-gray-900 dark:text-white">
                    Email Address <span className="text-red-500">*</span>
                  </p>
                  <input 
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-gray-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900/40 focus:border-primary h-12 placeholder:text-gray-400 dark:placeholder:text-gray-500 p-[15px] text-base font-normal leading-normal" 
                    placeholder="Enter your email address"
                  />
                </label>

                {/* Password Field */}
                <label className="flex flex-col w-full">
                  <p className="text-sm font-medium leading-normal pb-2 text-gray-900 dark:text-white">
                    Password <span className="text-red-500">*</span>
                  </p>
                  <div className="flex w-full flex-1 items-stretch rounded-lg">
                    <input 
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      minLength={8}
                      className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-l-lg text-gray-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900/40 focus:border-primary h-12 placeholder:text-gray-400 dark:placeholder:text-gray-500 p-[15px] border-r-0 pr-2 text-base font-normal leading-normal" 
                      placeholder="8+ characters, one uppercase, one number"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="text-gray-400 dark:text-gray-500 flex border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900/40 items-center justify-center px-3 rounded-r-lg border-l-0 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                    >
                      <span className="material-symbols-outlined text-xl">
                        {showPassword ? 'visibility' : 'visibility_off'}
                      </span>
                    </button>
                  </div>
                </label>

                {/* Password Strength Indicator */}
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between">
                    <p className="text-sm font-medium leading-normal text-gray-900 dark:text-white">
                      Password Strength
                    </p>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5">
                    <div 
                      className={`${getPasswordStrengthColor(passwordStrength)} h-1.5 rounded-full transition-all duration-300`}
                      style={{ width: `${passwordStrength}%` }}
                    />
                  </div>
                </div>

                {/* Terms and Conditions */}
                <div className="flex items-center">
                  <input 
                    id="terms"
                    name="terms"
                    type="checkbox"
                    checked={agreeToTerms}
                    onChange={(e) => setAgreeToTerms(e.target.checked)}
                    className="h-4 w-4 rounded border-gray-300 dark:border-gray-600 text-primary focus:ring-primary bg-gray-100 dark:bg-gray-900"
                  />
                  <label className="ml-2 block text-sm text-gray-700 dark:text-gray-300" htmlFor="terms">
                    I agree to the{' '}
                    <a className="font-medium text-primary hover:underline" href="#">
                      Terms of Service
                    </a>{' '}
                    and{' '}
                    <a className="font-medium text-primary hover:underline" href="#">
                      Privacy Policy
                    </a>.
                  </label>
                </div>

                {/* Error Message */}
                {error && (
                  <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/50">
                    <p className="text-red-500 text-sm font-medium">{error}</p>
                  </div>
                )}

                {/* Submit Button */}
                <div>
                  <button 
                    type="submit"
                    disabled={loading}
                    className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-bold rounded-lg text-white bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary/50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? 'Creating Account...' : 'Sign Up'}
                  </button>
                </div>
              </form>

              {/* Login Link */}
              <p className="text-center text-sm text-gray-600 dark:text-gray-400">
                Already have an account?{' '}
                <button 
                  onClick={() => onNavigate?.('login')}
                  className="font-medium text-primary hover:underline cursor-pointer bg-transparent border-none"
                >
                  Log In
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUpPage;
