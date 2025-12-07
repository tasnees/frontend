import React from 'react';
import { clearAuthToken } from '../services/api';

interface Feature {
  icon: string;
  iconColor: string;
  title: string;
  description: string;
  link: string;
}

interface IntroductionPageProps {
  onNavigate?: (page: string) => void;
}

const IntroductionPage: React.FC<IntroductionPageProps> = ({ onNavigate }) => {
  const features: Feature[] = [
    {
      icon: 'dashboard',
      iconColor: 'text-blue-400',
      title: 'Financial Dashboard',
      description: 'Monitor your portfolio performance, track transactions, and view AI-driven insights in real-time.',
      link: 'dashboard'
    },
    {
      icon: 'smart_toy',
      iconColor: 'text-accent-cyan',
      title: 'AI Agent Console',
      description: 'Interact with your AI financial advisor, get market insights, and execute automated strategies.',
      link: 'agent-console'
    },
    {
      icon: 'task_alt',
      iconColor: 'text-green-400',
      title: 'Task Center',
      description: 'Manage and track all AI-generated tasks, from market analysis to trade execution.',
      link: 'task-center'
    },
    {
      icon: 'approval',
      iconColor: 'text-yellow-400',
      title: 'Approvals Center',
      description: 'Review and approve AI-recommended actions before execution for full control.',
      link: 'approvals'
    },
    {
      icon: 'account_balance_wallet',
      iconColor: 'text-purple-400',
      title: 'Wallet Management',
      description: 'Deposit, withdraw, and manage your cryptocurrency assets with ease.',
      link: 'wallet'
    },
    {
      icon: 'settings',
      iconColor: 'text-gray-400',
      title: 'Vault Settings',
      description: 'Configure spending limits, asset preferences, and security settings for your vault.',
      link: 'vault-settings'
    }
  ];

  const handleLogout = () => {
    clearAuthToken();
    if (onNavigate) {
      onNavigate('login');
    }
  };

  return (
    <div className="flex h-screen w-full bg-gradient-to-br from-[#0a0e1a] via-[#111827] to-[#0f1419] text-white overflow-hidden">
      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="relative bg-gradient-to-r from-primary/20 via-accent-cyan/10 to-primary/20 border-b border-white/10 backdrop-blur-xl">
          <div className="flex items-center justify-between px-8 py-4">
            {/* Left: Logo & Title */}
            <div className="flex items-center gap-4">
              <div className="flex items-center justify-center size-12 rounded-xl bg-gradient-to-br from-accent-cyan to-primary shadow-lg shadow-primary/30">
                <span className="material-symbols-outlined text-white text-2xl">account_balance</span>
              </div>
              <div>
                <h1 className="text-lg font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                  Qubic Financial AI
                </h1>
                <p className="text-xs text-gray-400">Your Intelligent Financial Assistant</p>
              </div>
            </div>

            {/* Right: User & Logout */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => onNavigate && onNavigate('vault')}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 hover:text-white transition-all duration-200"
              >
                <span className="material-symbols-outlined text-lg">settings</span>
                <span className="text-sm font-medium">Settings</span>
              </button>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-400 hover:text-red-300 transition-all duration-200"
              >
                <span className="material-symbols-outlined text-lg">logout</span>
                <span className="text-sm font-medium">Logout</span>
              </button>
              <div className="h-8 w-px bg-white/10 mx-2"></div>
              <div
                className="bg-center bg-no-repeat aspect-square bg-cover rounded-lg size-10 ring-2 ring-primary/50 cursor-pointer hover:ring-primary transition-all duration-200"
                style={{
                  backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBx-V6zhOrDRyn_nxKSuvaiHz--YCNmdJNgL-JMuZAD7fHbBA_WBkfu3ZeZMSOdp0xckVE2-CbvZ3OZOXxkmv5rtzGZPz9_Kbfx2DtFM1AuZBgRaTTVWnr59cFSWFGJprKJI-uqU5gYoCNjqUzPQWLaKsyElScOm6sJH5eW1CPAg8mXNoHO7W0GeFvWUG8GQXZGIwWGRO6lwyeVRg1OlIWK1_D4gUGzP2CASxqH82nX3nHlirossJQ83h8pNsymE_mUJtDvivATBtUj")'
                }}
              />
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <div className="flex-1 overflow-y-auto scrollbar-hide">
          <div className="max-w-7xl mx-auto px-8 py-12">
            {/* Welcome Banner */}
            <div className="relative mb-12 p-8 rounded-2xl bg-gradient-to-br from-primary/20 via-accent-cyan/10 to-primary/20 border border-white/10 backdrop-blur-xl overflow-hidden">
              {/* Animated Background Elements */}
              <div className="absolute top-0 right-0 size-64 bg-accent-cyan/10 rounded-full blur-3xl animate-pulse"></div>
              <div className="absolute bottom-0 left-0 size-64 bg-primary/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
              
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-4">
                  <span className="material-symbols-outlined text-accent-cyan text-4xl">waving_hand</span>
                  <h2 className="text-3xl font-bold bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
                    Welcome to Your Financial Command Center
                  </h2>
                </div>
                <p className="text-lg text-gray-300 mb-6 max-w-3xl">
                  Harness the power of AI to manage your cryptocurrency portfolio, automate trading strategies, 
                  and make data-driven financial decisions with confidence.
                </p>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => onNavigate && onNavigate('agent-console')}
                    className="px-6 py-3 rounded-xl bg-gradient-to-r from-accent-cyan to-primary text-white font-semibold hover:shadow-lg hover:shadow-primary/30 transition-all duration-200"
                  >
                    <span className="flex items-center gap-2">
                      <span className="material-symbols-outlined">rocket_launch</span>
                      Get Started with AI Agent
                    </span>
                  </button>
                  <button
                    onClick={() => onNavigate && onNavigate('dashboard')}
                    className="px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold transition-all duration-200"
                  >
                    <span className="flex items-center gap-2">
                      <span className="material-symbols-outlined">dashboard</span>
                      View Dashboard
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* Features Grid */}
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-white mb-2">Explore Features</h3>
              <p className="text-gray-400 mb-6">Choose a feature to get started</p>
            </div>

            <div className="grid grid-cols-3 gap-6">
              {features.map((feature, index) => (
                <div
                  key={index}
                  onClick={() => onNavigate && onNavigate(feature.link)}
                  className="group relative p-6 rounded-xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-accent-cyan/50 hover:bg-white/10 transition-all duration-300 cursor-pointer overflow-hidden"
                >
                  {/* Hover Glow Effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-accent-cyan/0 to-primary/0 group-hover:from-accent-cyan/10 group-hover:to-primary/10 transition-all duration-300"></div>
                  
                  <div className="relative z-10">
                    {/* Icon */}
                    <div className={`flex items-center justify-center size-14 rounded-xl bg-white/5 ${feature.iconColor} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <span className="material-symbols-outlined text-3xl">{feature.icon}</span>
                    </div>

                    {/* Content */}
                    <h4 className="text-lg font-bold text-white mb-2 group-hover:text-accent-cyan transition-colors">
                      {feature.title}
                    </h4>
                    <p className="text-sm text-gray-400 leading-relaxed mb-4">
                      {feature.description}
                    </p>

                    {/* Arrow */}
                    <div className="flex items-center gap-2 text-accent-cyan opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="text-sm font-semibold">Explore</span>
                      <span className="material-symbols-outlined text-lg">arrow_forward</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Stats */}
            <div className="mt-12 grid grid-cols-4 gap-6">
              <div className="p-6 rounded-xl bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border border-blue-500/20">
                <div className="flex items-center gap-3 mb-2">
                  <span className="material-symbols-outlined text-blue-400 text-2xl">speed</span>
                  <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Performance</span>
                </div>
                <p className="text-2xl font-bold text-white">99.9%</p>
                <p className="text-xs text-gray-400 mt-1">Uptime</p>
              </div>

              <div className="p-6 rounded-xl bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-500/20">
                <div className="flex items-center gap-3 mb-2">
                  <span className="material-symbols-outlined text-green-400 text-2xl">security</span>
                  <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Security</span>
                </div>
                <p className="text-2xl font-bold text-white">Bank-Grade</p>
                <p className="text-xs text-gray-400 mt-1">Encryption</p>
              </div>

              <div className="p-6 rounded-xl bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/20">
                <div className="flex items-center gap-3 mb-2">
                  <span className="material-symbols-outlined text-purple-400 text-2xl">psychology</span>
                  <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">AI Powered</span>
                </div>
                <p className="text-2xl font-bold text-white">24/7</p>
                <p className="text-xs text-gray-400 mt-1">Active Monitoring</p>
              </div>

              <div className="p-6 rounded-xl bg-gradient-to-br from-yellow-500/10 to-orange-500/10 border border-yellow-500/20">
                <div className="flex items-center gap-3 mb-2">
                  <span className="material-symbols-outlined text-yellow-400 text-2xl">support_agent</span>
                  <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Support</span>
                </div>
                <p className="text-2xl font-bold text-white">Instant</p>
                <p className="text-xs text-gray-400 mt-1">AI Assistance</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default IntroductionPage;
