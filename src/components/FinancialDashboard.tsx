import React, { useState } from 'react';

// Types
interface Transaction {
  id: string;
  kind: 'DEPOSIT' | 'WITHDRAWAL';
  amount: number;
  asset: string;
  description: string;
  tx_id: string;
  created_at: string;
  meta: any;
}

interface AgentActivity {
  id: string;
  agentName: string;
  action: string;
  time: string;
  confidence: number;
  type: 'success' | 'warning' | 'info';
}

interface FinancialDashboardProps {
  onNavigate?: (page: string) => void;
}

const FinancialDashboard: React.FC<FinancialDashboardProps> = ({ onNavigate }) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [balance, setBalance] = useState<number>(0);
  const [balanceLoading, setBalanceLoading] = useState<boolean>(false);

  // Fetch wallet balance
  const fetchBalance = async () => {
    setBalanceLoading(true);
    try {
      const token = localStorage.getItem('access_token');
      const response = await fetch('http://172.105.43.228:8001/wallet/balance', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { 'Authorization': `Bearer ${token}` } : {})
        }
      });

      if (response.ok) {
        const data = await response.json();
        // Assuming the response has a balance field
        setBalance(data.balance || data.QUBIC || 0);
      }
    } catch (err) {
      console.error('Failed to fetch balance:', err);
    } finally {
      setBalanceLoading(false);
    }
  };

  // Fetch transactions on component mount
  React.useEffect(() => {
    fetchBalance();
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
    setIsLoading(true);
    setError('');

    try {
      const token = localStorage.getItem('access_token');
      const response = await fetch('http://172.105.43.228:8001/wallet/history?limit=50&offset=0', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { 'Authorization': `Bearer ${token}` } : {})
        }
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.detail || `HTTP ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();
      setTransactions(Array.isArray(data) ? data : []);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch transactions');
      setTransactions([]);
    } finally {
      setIsLoading(false);
    }
  };

  // Weekly analytics state
  const [weeklyAnalytics, setWeeklyAnalytics] = useState<any>(null);
  const [analyticsLoading, setAnalyticsLoading] = useState<boolean>(false);

  // Fetch weekly analytics
  const fetchWeeklyAnalytics = async () => {
    setAnalyticsLoading(true);
    try {
      const token = localStorage.getItem('access_token');
      const response = await fetch('http://172.105.43.228:8001/advisor/quick', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { 'Authorization': `Bearer ${token}` } : {})
        },
        body: JSON.stringify({
          scenario: 'weekly transactions summary using numbers and statistics'
        })
      });

      if (response.ok) {
        const data = await response.json();
        // Parse the advice text to extract statistics
        const advice = data.advice || '';
        
        // Extract key metrics from the advice text
        const tasksMatch = advice.match(/\*\*Total Tasks Executed:\*\*\s*(\d+)/);
        const stakedMatch = advice.match(/\*\*Total Staked Amount:\*\*\s*([\d.]+)\s*QUBIC/);
        const btcPriceMatch = advice.match(/\*\*BTC Price:\*\*\s*\$([\d,]+\.\d+)/);
        const changeMatch = advice.match(/\*\*24h Change:\*\*\s*([+-]?[\d.]+)%/);
        const sentimentMatch = advice.match(/\*\*Market Sentiment:\*\*\s*(\w+)/);
        
        setWeeklyAnalytics({
          totalTasks: tasksMatch ? parseInt(tasksMatch[1]) : 0,
          stakedAmount: stakedMatch ? parseFloat(stakedMatch[1]) : 0,
          btcPrice: btcPriceMatch ? parseFloat(btcPriceMatch[1].replace(/,/g, '')) : 0,
          priceChange: changeMatch ? parseFloat(changeMatch[1]) : 0,
          sentiment: sentimentMatch ? sentimentMatch[1] : 'Neutral',
          rawAdvice: advice
        });
      }
    } catch (err: any) {
      // Silently handle CORS and network errors - don't break the UI
      if (err.message?.includes('CORS') || err.message?.includes('Failed to fetch')) {
        console.warn('Weekly analytics unavailable due to CORS policy. This is a backend configuration issue.');
      } else {
        console.error('Failed to fetch weekly analytics:', err);
      }
      // Leave weeklyAnalytics as null - the UI will show "No analytics available"
    } finally {
      setAnalyticsLoading(false);
    }
  };

  // Fetch analytics on component mount
  React.useEffect(() => {
    fetchBalance();
    fetchTransactions();
    fetchWeeklyAnalytics();
  }, []);

  // Calculate stats from transactions
  const stats = React.useMemo(() => {
    const totalDeposits = transactions
      .filter(t => t.kind === 'DEPOSIT')
      .reduce((sum, t) => sum + t.amount, 0);
    
    const totalWithdrawals = transactions
      .filter(t => t.kind === 'WITHDRAWAL')
      .reduce((sum, t) => sum + t.amount, 0);
    
    const netChange = totalDeposits - totalWithdrawals;
    const changePercentage = balance > 0 ? ((netChange / balance) * 100).toFixed(1) : '0.0';

    return {
      totalBalance: `${balance.toFixed(2)} QUBIC`,
      balanceChange: `${netChange >= 0 ? '+' : ''}${changePercentage}%`,
      pnl: `${netChange >= 0 ? '+' : ''}${netChange.toFixed(2)} QUBIC`,
      pnlChange: `${netChange >= 0 ? '+' : ''}${changePercentage}%`,
      activeAlerts: 0
    };
  }, [transactions, balance]);

  const [agentActivities] = useState<AgentActivity[]>([
    {
      id: '1',
      agentName: 'Market Analyzer',
      action: 'Identified bullish trend in QUBIC',
      time: '5 min ago',
      confidence: 92,
      type: 'success'
    },
    {
      id: '2',
      agentName: 'Risk Manager',
      action: 'Portfolio rebalancing recommended',
      time: '15 min ago',
      confidence: 78,
      type: 'warning'
    },
    {
      id: '3',
      agentName: 'Trading Bot',
      action: 'Executed buy order for 1500 QBC',
      time: '1 hour ago',
      confidence: 95,
      type: 'success'
    },
    {
      id: '4',
      agentName: 'Alert System',
      action: 'Price target reached for BTC',
      time: '2 hours ago',
      confidence: 100,
      type: 'info'
    },
  ]);



  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-500/20 text-green-400';
      case 'pending':
        return 'bg-yellow-500/20 text-yellow-400';
      case 'failed':
        return 'bg-red-500/20 text-red-400';
      default:
        return 'bg-gray-500/20 text-gray-400';
    }
  };

  const getActivityTypeColor = (type: string) => {
    switch (type) {
      case 'success':
        return 'from-green-500/10 to-emerald-500/10 border-green-500/20';
      case 'warning':
        return 'from-yellow-500/10 to-orange-500/10 border-yellow-500/20';
      case 'info':
        return 'from-blue-500/10 to-cyan-500/10 border-blue-500/20';
      default:
        return 'from-gray-500/10 to-slate-500/10 border-gray-500/20';
    }
  };

  const getTransactionIcon = (kind: string) => {
    switch (kind) {
      case 'DEPOSIT':
        return 'text-green-400';
      case 'WITHDRAWAL':
        return 'text-red-400';
      default:
        return 'text-gray-400';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="flex h-screen w-full bg-gradient-to-br from-[#0a0e1a] via-[#111827] to-[#0f1419] text-white overflow-hidden">
      {/* Main Content - Full Width */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Enhanced Header with Gradient */}
        <header className="relative bg-gradient-to-r from-primary/20 via-accent-cyan/10 to-primary/20 border-b border-white/10 backdrop-blur-xl">
          <div className="flex items-center justify-between px-8 py-4">
            {/* Left: Title & Welcome */}
            <div className="flex items-center gap-6">
              <div>
                <h1 className="text-lg font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                  Financial Dashboard
                </h1>
                <p className="text-xs text-gray-400 mt-1">Welcome back! Here's your portfolio overview</p>
              </div>
            </div>

            {/* Right: Search & Actions */}
            <div className="flex items-center gap-3">
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg">search</span>
                <input
                  className="w-80 bg-white/5 backdrop-blur-xl border border-white/10 rounded-lg py-2.5 pl-10 pr-4 text-white placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all duration-200"
                  placeholder="Search transactions..."
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <button className="flex items-center justify-center h-10 w-10 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white transition-all duration-200 backdrop-blur-sm relative">
                <span className="material-symbols-outlined text-xl">notifications</span>
                {stats.activeAlerts > 0 && (
                  <span className="absolute top-2 right-2 size-2 rounded-full bg-accent-cyan animate-pulse"></span>
                )}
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

          {/* Stats Bar */}
          <div className="px-8 pb-4 grid grid-cols-4 gap-4">
            {/* Total Balance */}
            <div className="p-4 rounded-xl bg-gradient-to-br from-primary/20 to-blue-500/10 border border-primary/30">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Total Balance</span>
                <span className="material-symbols-outlined text-primary text-xl">account_balance_wallet</span>
              </div>
              <p className="text-2xl font-bold text-white">{stats.totalBalance}</p>
              <p className="text-xs text-green-400 mt-1">{stats.balanceChange} this month</p>
            </div>

            {/* P&L */}
            <div className="p-4 rounded-xl bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-500/20">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Profit & Loss</span>
                <span className="material-symbols-outlined text-green-400 text-xl">trending_up</span>
              </div>
              <p className="text-2xl font-bold text-white">{stats.pnl}</p>
              <p className="text-xs text-green-400 mt-1">{stats.pnlChange} ROI</p>
            </div>

            {/* Active Alerts */}
            <div className="p-4 rounded-xl bg-gradient-to-br from-yellow-500/10 to-orange-500/10 border border-yellow-500/20">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Active Alerts</span>
                <span className="material-symbols-outlined text-yellow-400 text-xl">notifications_active</span>
              </div>
              <p className="text-2xl font-bold text-white">{stats.activeAlerts}</p>
              <p className="text-xs text-yellow-400 mt-1">Requires attention</p>
            </div>

            {/* Quick Action */}
            <div className="p-4 rounded-xl bg-gradient-to-br from-accent-cyan/10 to-primary/10 border border-accent-cyan/20 flex items-center justify-center cursor-pointer hover:from-accent-cyan/20 hover:to-primary/20 transition-all duration-200">
              <div className="text-center">
                <span className="material-symbols-outlined text-accent-cyan text-3xl mb-2">add_circle</span>
                <p className="text-sm font-semibold text-white">New Transaction</p>
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto px-8 py-6 scrollbar-hide">
          <div className="grid grid-cols-3 gap-6">
            {/* Left Column - Transactions & Goals */}
            <div className="col-span-2 space-y-6">
              {/* Recent Transactions */}
              <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-bold text-white">Recent Transactions</h2>
                  <button className="text-xs text-accent-cyan hover:text-white transition-colors">View All</button>
                </div>
                <div className="space-y-3">
                  {isLoading && (
                    <div className="flex items-center justify-center py-8">
                      <div className="flex items-center gap-3">
                        <div className="size-6 border-4 border-accent-cyan/30 border-t-accent-cyan rounded-full animate-spin"></div>
                        <p className="text-gray-400 text-sm">Loading transactions...</p>
                      </div>
                    </div>
                  )}

                  {error && (
                    <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20">
                      <p className="text-sm text-red-400">{error}</p>
                    </div>
                  )}

                  {!isLoading && !error && transactions.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-8">
                      <span className="material-symbols-outlined text-gray-600 text-4xl mb-2">receipt_long</span>
                      <p className="text-gray-400 text-sm">No transactions found</p>
                    </div>
                  )}

                  {!isLoading && transactions.map((transaction) => (
                    <div
                      key={transaction.id}
                      onClick={() => setSelectedTransaction(transaction)}
                      className="flex items-center gap-4 p-4 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 hover:border-accent-cyan/50 transition-all duration-200 cursor-pointer group"
                    >
                      <div className={`flex items-center justify-center size-12 rounded-xl bg-white/5 ${getTransactionIcon(transaction.kind)}`}>
                        <span className="material-symbols-outlined text-2xl">
                          {transaction.kind === 'DEPOSIT' ? 'arrow_downward' : 'arrow_upward'}
                        </span>
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-white group-hover:text-accent-cyan transition-colors">{transaction.description}</p>
                        <p className="text-xs text-gray-400">{formatDate(transaction.created_at)}</p>
                      </div>
                      <div className="text-right">
                        <p className={`text-sm font-bold ${transaction.kind === 'DEPOSIT' ? 'text-green-400' : 'text-red-400'}`}>
                          {transaction.kind === 'DEPOSIT' ? '+' : '-'}{transaction.amount} {transaction.asset}
                        </p>
                        <p className="text-xs text-gray-400 truncate max-w-32" title={transaction.tx_id}>
                          {transaction.tx_id.substring(0, 12)}...
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Personal Growth */}
              <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-bold text-white">Personal Growth</h2>
                  <span className="text-xs text-gray-400">Weekly Analytics</span>
                </div>

                {analyticsLoading && (
                  <div className="flex items-center justify-center py-8">
                    <div className="flex items-center gap-3">
                      <div className="size-6 border-4 border-accent-cyan/30 border-t-accent-cyan rounded-full animate-spin"></div>
                      <p className="text-gray-400 text-sm">Loading analytics...</p>
                    </div>
                  </div>
                )}

                {!analyticsLoading && weeklyAnalytics && (
                  <div className="space-y-4">
                    {/* Task Completion */}
                    <div className="p-4 rounded-lg bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border border-blue-500/20">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className="material-symbols-outlined text-blue-400">task_alt</span>
                          <p className="text-sm font-semibold text-white">Tasks Completed</p>
                        </div>
                        <p className="text-2xl font-bold text-blue-400">{weeklyAnalytics.totalTasks}</p>
                      </div>
                      <p className="text-xs text-gray-400">This week</p>
                    </div>

                    {/* Staked Amount */}
                    {weeklyAnalytics.stakedAmount > 0 && (
                      <div className="p-4 rounded-lg bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/20">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-purple-400">savings</span>
                            <p className="text-sm font-semibold text-white">Total Staked</p>
                          </div>
                          <p className="text-2xl font-bold text-purple-400">{weeklyAnalytics.stakedAmount}</p>
                        </div>
                        <p className="text-xs text-gray-400">QUBIC staked</p>
                      </div>
                    )}

                    {/* Market Overview */}
                    <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Market Overview</p>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-300">BTC Price</span>
                          <span className="text-sm font-semibold text-white">${weeklyAnalytics.btcPrice.toLocaleString()}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-300">24h Change</span>
                          <span className={`text-sm font-semibold ${weeklyAnalytics.priceChange >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                            {weeklyAnalytics.priceChange >= 0 ? '+' : ''}{weeklyAnalytics.priceChange}%
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-300">Sentiment</span>
                          <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                            weeklyAnalytics.sentiment === 'Bullish' ? 'bg-green-500/20 text-green-400' :
                            weeklyAnalytics.sentiment === 'Bearish' ? 'bg-red-500/20 text-red-400' :
                            'bg-gray-500/20 text-gray-400'
                          }`}>
                            {weeklyAnalytics.sentiment}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Activity Chart Placeholder */}
                    <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Weekly Activity</p>
                      <div className="h-32 flex items-end justify-between gap-2">
                        {[40, 65, 45, 80, 55, 70, 90].map((height, index) => (
                          <div key={index} className="flex-1 flex flex-col items-center gap-1">
                            <div 
                              className="w-full bg-gradient-to-t from-accent-cyan to-primary rounded-t-lg transition-all duration-300 hover:opacity-80"
                              style={{ height: `${height}%` }}
                            ></div>
                            <span className="text-xs text-gray-500">
                              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][index]}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {!analyticsLoading && !weeklyAnalytics && (
                  <div className="flex flex-col items-center justify-center py-8">
                    <span className="material-symbols-outlined text-gray-600 text-4xl mb-2">analytics</span>
                    <p className="text-gray-400 text-sm">No analytics available</p>
                  </div>
                )}
              </div>

            </div>

            {/* Right Column - Agent Activity */}
            <div className="space-y-6">
              <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-bold text-white">AI Agent Activity</h2>
                  <span className="size-2 rounded-full bg-green-400 animate-pulse"></span>
                </div>
                <div className="space-y-3">
                  {agentActivities.map((activity) => (
                    <div
                      key={activity.id}
                      className={`p-4 rounded-xl bg-gradient-to-br ${getActivityTypeColor(activity.type)} border`}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <p className="text-xs font-semibold text-white">{activity.agentName}</p>
                        <span className="px-2 py-0.5 rounded-full bg-white/10 text-xs font-semibold text-gray-300">
                          {activity.confidence}%
                        </span>
                      </div>
                      <p className="text-sm text-gray-200 mb-2">{activity.action}</p>
                      <p className="text-xs text-gray-400">{activity.time}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Transaction Detail Panel */}
      {selectedTransaction && (
        <aside className="w-96 bg-white/5 backdrop-blur-xl border-l border-white/10 flex flex-col overflow-hidden animate-slideInRight">
          {/* Panel Header */}
          <div className="flex items-center justify-between p-6 border-b border-white/10">
            <h3 className="text-lg font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Transaction Details
            </h3>
            <button
              onClick={() => setSelectedTransaction(null)}
              className="text-gray-400 hover:text-white transition-colors p-1 hover:bg-white/10 rounded-lg"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>

          {/* Panel Content */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide">
            {/* Transaction Header */}
            <div className="p-4 rounded-xl bg-gradient-to-br from-primary/20 to-accent-cyan/10 border border-primary/30">
              <div className={`flex items-center justify-center size-16 rounded-xl bg-white/10 ${getTransactionIcon(selectedTransaction.kind)} mx-auto mb-4`}>
                <span className="material-symbols-outlined text-3xl">
                  {selectedTransaction.kind === 'DEPOSIT' ? 'arrow_downward' : 'arrow_upward'}
                </span>
              </div>
              <h4 className="text-base font-bold text-white text-center mb-2">{selectedTransaction.description}</h4>
              <p className={`text-2xl font-bold text-center ${selectedTransaction.kind === 'DEPOSIT' ? 'text-green-400' : 'text-red-400'}`}>
                {selectedTransaction.kind === 'DEPOSIT' ? '+' : '-'}{selectedTransaction.amount} {selectedTransaction.asset}
              </p>
            </div>

            {/* Details */}
            <div className="space-y-4">
              <div className="p-4 rounded-lg bg-white/5">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Type</p>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${selectedTransaction.kind === 'DEPOSIT' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                  {selectedTransaction.kind}
                </span>
              </div>
              <div className="p-4 rounded-lg bg-white/5">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Date & Time</p>
                <p className="text-sm text-white">{formatDate(selectedTransaction.created_at)}</p>
              </div>
              <div className="p-4 rounded-lg bg-white/5">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Transaction ID</p>
                <p className="text-sm text-white font-mono break-all">{selectedTransaction.tx_id}</p>
              </div>
            </div>
          </div>

          {/* Panel Footer */}
          <div className="p-6 border-t border-white/10 bg-gradient-to-t from-black/20 to-transparent">
            <button className="w-full text-center font-bold py-3 px-4 rounded-xl bg-gradient-to-r from-accent-cyan to-primary text-white hover:shadow-lg hover:shadow-primary/30 transition-all duration-200">
              View Full Details
            </button>
          </div>
        </aside>
      )}
    </div>
  );
};

export default FinancialDashboard;
