import React, { useState } from 'react';

interface SpendingLimit {
  id: string;
  type: string;
  limit: string;
  used: string;
  percentage: number;
}

interface Asset {
  symbol: string;
  name: string;
  enabled: boolean;
}

interface VaultSettingsProps {
  onNavigate?: (page: string) => void;
}

const VaultSettings: React.FC<VaultSettingsProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState<'limits' | 'security'>('limits');
  
  const [spendingLimits, setSpendingLimits] = useState<SpendingLimit[]>([
    { id: '1', type: 'Daily', limit: '$5,000', used: '$2,350', percentage: 47 },
    { id: '2', type: 'Weekly', limit: '$25,000', used: '$12,800', percentage: 51 },
    { id: '3', type: 'Monthly', limit: '$100,000', used: '$45,200', percentage: 45 },
  ]);

  const [minBalanceReserve, setMinBalanceReserve] = useState<string>('1000');
  const [riskTolerance, setRiskTolerance] = useState<string>('low');
  const [feeSensitivity, setFeeSensitivity] = useState<string>('very_sensitive');
  const [investmentGoals, setInvestmentGoals] = useState<string[]>(['growth', 'income']);
  const [isUpdating, setIsUpdating] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [success, setSuccess] = useState<string>('');
  
  // Edit limit state
  const [editingLimit, setEditingLimit] = useState<SpendingLimit | null>(null);
  const [editLimitValue, setEditLimitValue] = useState<string>('');

  const handleUpdatePreferences = async () => {
    setIsUpdating(true);
    setError('');
    setSuccess('');

    try {
      const token = localStorage.getItem('access_token');
      const response = await fetch('http://172.105.43.228:8001/auth/preferences', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { 'Authorization': `Bearer ${token}` } : {})
        },
        body: JSON.stringify({
          risk_tolerance: riskTolerance,
          fee_sensitivity: feeSensitivity,
          investment_goals: investmentGoals,
          min_balance_reserve: parseFloat(minBalanceReserve)
        })
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.detail || `HTTP ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();
      setSuccess('Preferences updated successfully!');
    } catch (err: any) {
      setError(err.message || 'Failed to update preferences');
    } finally {
      setIsUpdating(false);
    }
  };

  const handleEditLimit = (limit: SpendingLimit) => {
    setEditingLimit(limit);
    setEditLimitValue(limit.limit.replace('$', '').replace(',', ''));
  };

  const handleSaveLimit = () => {
    if (editingLimit) {
      setSpendingLimits(spendingLimits.map(limit => 
        limit.id === editingLimit.id 
          ? { ...limit, limit: `$${parseFloat(editLimitValue).toLocaleString()}` }
          : limit
      ));
      setEditingLimit(null);
      setEditLimitValue('');
      setSuccess('Spending limit updated successfully!');
      setTimeout(() => setSuccess(''), 3000);
    }
  };

  return (
    <div className="flex h-screen w-full bg-gradient-to-br from-[#0a0e1a] via-[#111827] to-[#0f1419] text-white overflow-hidden">
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="relative bg-gradient-to-r from-primary/20 via-accent-cyan/10 to-primary/20 border-b border-white/10 backdrop-blur-xl">
          <div className="flex items-center justify-between px-8 py-4">
            <div>
              <h1 className="text-lg font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                Vault Settings
              </h1>
              <p className="text-xs text-gray-400 mt-1">Configure your vault preferences and security</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="px-4 py-2 rounded-lg bg-green-500/10 border border-green-500/20">
                <div className="flex items-center gap-2">
                  <span className="size-2 rounded-full bg-green-400 animate-pulse"></span>
                  <span className="text-xs font-semibold text-green-400">Vault Active</span>
                </div>
              </div>
              <div
                className="bg-center bg-no-repeat aspect-square bg-cover rounded-lg size-10 ring-2 ring-primary/50 cursor-pointer hover:ring-primary transition-all duration-200"
                style={{
                  backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBx-V6zhOrDRyn_nxKSuvaiHz--YCNmdJNgL-JMuZAD7fHbBA_WBkfu3ZeZMSOdp0xckVE2-CbvZ3OZOXxkmv5rtzGZPz9_Kbfx2DtFM1AuZBgRaTTVWnr59cFSWFGJprKJI-uqU5gYoCNjqUzPQWLaKsyElScOm6sJH5eW1CPAg8mXNoHO7W0GeFvWUG8GQXZGIwWGRO6lwyeVRg1OlIWK1_D4gUGzP2CASxqH82nX3nHlirossJQ83h8pNsymE_mUJtDvivATBtUj")'
                }}
              />
            </div>
          </div>

          {/* Tabs */}
          <div className="px-8 pb-3 flex items-center gap-3">
            {(['limits', 'security'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  activeTab === tab
                    ? 'bg-gradient-to-r from-accent-cyan to-primary text-white shadow-lg shadow-accent-cyan/20'
                    : 'bg-white/5 text-gray-300 hover:bg-white/10 border border-white/10'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </header>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-8 py-6 scrollbar-hide">
          <div className="max-w-4xl mx-auto space-y-6">
            {activeTab === 'limits' && (
              <>
                {/* Error/Success Messages */}
                {error && (
                  <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20">
                    <div className="flex items-start gap-3">
                      <span className="material-symbols-outlined text-red-400 text-xl">error</span>
                      <p className="text-sm text-red-400">{error}</p>
                    </div>
                  </div>
                )}

                {success && (
                  <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20">
                    <div className="flex items-start gap-3">
                      <span className="material-symbols-outlined text-green-400 text-xl">check_circle</span>
                      <p className="text-sm text-green-400">{success}</p>
                    </div>
                  </div>
                )}
                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-6">
                  <h2 className="text-lg font-bold text-white mb-6">Spending Limits</h2>
                  
                  <div className="space-y-6">
                    {spendingLimits.map((limit) => (
                      <div key={limit.id} className="p-4 rounded-lg bg-white/5 border border-white/10">
                        <div className="flex items-center justify-between mb-3">
                          <div>
                            <p className="text-sm font-semibold text-white">{limit.type} Limit</p>
                            <p className="text-xs text-gray-400">{limit.used} of {limit.limit} used</p>
                          </div>
                          <button 
                            onClick={() => handleEditLimit(limit)}
                            className="text-xs text-accent-cyan hover:text-white transition-colors"
                          >
                            Edit
                          </button>
                        </div>
                        <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden mb-2">
                          <div
                            className={`h-full rounded-full transition-all duration-500 ${
                              limit.percentage > 80 ? 'bg-gradient-to-r from-red-500 to-orange-500' :
                              limit.percentage > 50 ? 'bg-gradient-to-r from-yellow-500 to-orange-500' :
                              'bg-gradient-to-r from-accent-cyan to-primary'
                            }`}
                            style={{ width: `${limit.percentage}%` }}
                          />
                        </div>
                        <p className="text-xs text-gray-400 text-right">{limit.percentage}% utilized</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-6">
                  <h2 className="text-lg font-bold text-white mb-6">Minimum Balance Reserve</h2>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-semibold text-gray-400 mb-2 block">Reserve Amount</label>
                      <div className="relative">
                        <input
                          type="number"
                          value={minBalanceReserve}
                          onChange={(e) => setMinBalanceReserve(e.target.value)}
                          className="w-full bg-white/5 border border-white/10 rounded-lg py-3 px-4 pr-16 text-white placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all duration-200"
                        />
                        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-gray-400">QUBIC</span>
                      </div>
                      <p className="text-xs text-gray-400 mt-1">Minimum balance to maintain in your vault</p>
                    </div>

                    <div>
                      <label className="text-sm font-semibold text-gray-400 mb-2 block">Risk Tolerance</label>
                      <select
                        value={riskTolerance}
                        onChange={(e) => setRiskTolerance(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-lg py-3 px-4 text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all duration-200"
                      >
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-sm font-semibold text-gray-400 mb-2 block">Fee Sensitivity</label>
                      <select
                        value={feeSensitivity}
                        onChange={(e) => setFeeSensitivity(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-lg py-3 px-4 text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all duration-200"
                      >
                        <option value="very_sensitive">Very Sensitive</option>
                        <option value="sensitive">Sensitive</option>
                        <option value="moderate">Moderate</option>
                        <option value="not_sensitive">Not Sensitive</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-sm font-semibold text-gray-400 mb-2 block">Investment Goals</label>
                      <div className="space-y-2">
                        {['growth', 'income', 'preservation', 'speculation'].map((goal) => (
                          <label key={goal} className="flex items-center gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 cursor-pointer transition-all duration-200">
                            <input
                              type="checkbox"
                              checked={investmentGoals.includes(goal)}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setInvestmentGoals([...investmentGoals, goal]);
                                } else {
                                  setInvestmentGoals(investmentGoals.filter(g => g !== goal));
                                }
                              }}
                              className="size-4 rounded border-white/20 bg-white/5 text-accent-cyan focus:ring-2 focus:ring-primary/50"
                            />
                            <span className="text-sm text-white capitalize">{goal}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <button 
                      onClick={handleUpdatePreferences}
                      disabled={isUpdating}
                      className="w-full py-3 rounded-xl bg-gradient-to-r from-accent-cyan to-primary text-white font-bold hover:shadow-lg hover:shadow-primary/30 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isUpdating ? 'Updating...' : 'Update Reserve'}
                    </button>
                  </div>
                </div>
              </>
            )}

            {activeTab === 'security' && (
              <>
                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-6">
                  <h2 className="text-lg font-bold text-white mb-6">Two-Factor Authentication</h2>
                  
                  <div className="flex items-center justify-between p-4 rounded-lg bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-500/20">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center justify-center size-12 rounded-lg bg-green-500/20">
                        <span className="material-symbols-outlined text-green-400 text-2xl">verified_user</span>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white">2FA Enabled</p>
                        <p className="text-xs text-gray-400">Your account is protected</p>
                      </div>
                    </div>
                    <button className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-sm font-semibold text-white transition-colors">
                      Manage
                    </button>
                  </div>
                </div>

                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-6">
                  <h2 className="text-lg font-bold text-white mb-6">Approval Settings</h2>
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 rounded-lg bg-white/5 border border-white/10">
                      <div>
                        <p className="text-sm font-semibold text-white">Require approval for trades</p>
                        <p className="text-xs text-gray-400">Manual approval needed for all trades</p>
                      </div>
                      <button className="relative w-14 h-7 rounded-full bg-gradient-to-r from-accent-cyan to-primary">
                        <div className="absolute top-1 right-1 size-5 rounded-full bg-white" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between p-4 rounded-lg bg-white/5 border border-white/10">
                      <div>
                        <p className="text-sm font-semibold text-white">Require approval for withdrawals</p>
                        <p className="text-xs text-gray-400">Manual approval needed for withdrawals</p>
                      </div>
                      <button className="relative w-14 h-7 rounded-full bg-gradient-to-r from-accent-cyan to-primary">
                        <div className="absolute top-1 right-1 size-5 rounded-full bg-white" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between p-4 rounded-lg bg-white/5 border border-white/10">
                      <div>
                        <p className="text-sm font-semibold text-white">Auto-approve small transactions</p>
                        <p className="text-xs text-gray-400">Transactions under $100</p>
                      </div>
                      <button className="relative w-14 h-7 rounded-full bg-white/10">
                        <div className="absolute top-1 left-1 size-5 rounded-full bg-white" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-6">
                  <h2 className="text-lg font-bold text-white mb-6">Session Management</h2>
                  
                  <div className="space-y-3">
                    <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-semibold text-white">Current Session</p>
                          <p className="text-xs text-gray-400">Chrome on Windows • Active now</p>
                        </div>
                        <span className="px-3 py-1 rounded-full bg-green-500/20 text-green-400 text-xs font-semibold">Active</span>
                      </div>
                    </div>

                    <button className="w-full py-3 rounded-xl bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-400 font-bold transition-all duration-200">
                      Logout All Other Sessions
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </main>

      {/* Edit Limit Modal */}
      {editingLimit && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-gradient-to-br from-[#1a1f2e] to-[#0f1419] border border-white/10 rounded-xl p-6 w-full max-w-md mx-4">
            <h3 className="text-lg font-bold text-white mb-4">Edit {editingLimit.type} Limit</h3>
            
            <div className="space-y-4">
              <div>
                <label className="text-sm font-semibold text-gray-400 mb-2 block">New Limit Amount</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">$</span>
                  <input
                    type="number"
                    value={editLimitValue}
                    onChange={(e) => setEditLimitValue(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-lg py-3 pl-8 pr-4 text-white placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all duration-200"
                    placeholder="Enter amount"
                  />
                </div>
                <p className="text-xs text-gray-400 mt-1">Current: {editingLimit.limit}</p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setEditingLimit(null);
                    setEditLimitValue('');
                  }}
                  className="flex-1 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold transition-all duration-200"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveLimit}
                  className="flex-1 py-3 rounded-xl bg-gradient-to-r from-accent-cyan to-primary text-white font-bold hover:shadow-lg hover:shadow-primary/30 transition-all duration-200"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VaultSettings;
