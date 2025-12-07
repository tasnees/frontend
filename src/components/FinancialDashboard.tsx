import React, { useState } from 'react';

// Types
interface Transaction {
  id: string;
  type: 'deposit' | 'withdrawal' | 'buy' | 'sell';
  title: string;
  amount: string;
  amountDetail: string;
  status: 'completed' | 'pending' | 'failed';
  date: string;
  icon: string;
}

interface AgentActivity {
  id: string;
  agentName: string;
  action: string;
  time: string;
  confidence: number;
  type: 'success' | 'warning' | 'info';
}

interface Goal {
  id: string;
  title: string;
  current: number;
  target: number;
  percentage: number;
}

interface Stats {
  totalBalance: string;
  balanceChange: string;
  pnl: string;
  pnlChange: string;
  activeAlerts: number;
}

interface FinancialDashboardProps {
  onNavigate?: (page: string) => void;
}

const FinancialDashboard: React.FC<FinancialDashboardProps> = ({ onNavigate }) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);

  const [stats] = useState<Stats>({
    totalBalance: '$125,430.50',
    balanceChange: '+12.5%',
    pnl: '+$15,234.80',
    pnlChange: '+8.2%',
    activeAlerts: 3
  });

  const [transactions] = useState<Transaction[]>([
    {
      id: '1',
      type: 'deposit',
      title: 'Deposit from Bank',
      amount: '+$5,000.00',
      amountDetail: 'USD',
      status: 'completed',
      date: '2024-07-28 14:30',
      icon: 'account_balance'
    },
    {
      id: '2',
      type: 'buy',
      title: 'Buy QUBIC',
      amount: '-$2,500.00',
      amountDetail: '10,000 QBC',
      status: 'completed',
      date: '2024-07-27 09:15',
      icon: 'shopping_cart'
    },
    {
      id: '3',
      type: 'sell',
      title: 'Sell BTC',
      amount: '+$8,750.00',
      amountDetail: '0.125 BTC',
      status: 'completed',
      date: '2024-07-26 16:45',
      icon: 'sell'
    },
    {
      id: '4',
      type: 'withdrawal',
      title: 'Withdrawal to Wallet',
      amount: '-$3,200.00',
      amountDetail: 'USD',
      status: 'pending',
      date: '2024-07-25 11:20',
      icon: 'account_balance_wallet'
    },
  ]);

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

  const [goals] = useState<Goal[]>([
    {
      id: '1',
      title: 'Q3 Growth Target',
      current: 85000,
      target: 100000,
      percentage: 85
    },
    {
      id: '2',
      title: 'Portfolio Diversification',
      current: 7,
      target: 10,
      percentage: 70
    },
    {
      id: '3',
      title: 'Monthly Savings',
      current: 4500,
      target: 5000,
      percentage: 90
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

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case 'deposit':
        return 'text-green-400';
      case 'withdrawal':
        return 'text-red-400';
      case 'buy':
        return 'text-blue-400';
      case 'sell':
        return 'text-purple-400';
      default:
        return 'text-gray-400';
    }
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
                  {transactions.map((transaction) => (
                    <div
                      key={transaction.id}
                      onClick={() => setSelectedTransaction(transaction)}
                      className="flex items-center gap-4 p-4 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 hover:border-accent-cyan/50 transition-all duration-200 cursor-pointer group"
                    >
                      <div className={`flex items-center justify-center size-12 rounded-xl bg-white/5 ${getTransactionIcon(transaction.type)}`}>
                        <span className="material-symbols-outlined text-2xl">{transaction.icon}</span>
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-white group-hover:text-accent-cyan transition-colors">{transaction.title}</p>
                        <p className="text-xs text-gray-400">{transaction.date}</p>
                      </div>
                      <div className="text-right">
                        <p className={`text-sm font-bold ${transaction.amount.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
                          {transaction.amount}
                        </p>
                        <p className="text-xs text-gray-400">{transaction.amountDetail}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(transaction.status)}`}>
                        {transaction.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Goals */}
              <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-bold text-white">Financial Goals</h2>
                  <button className="text-xs text-accent-cyan hover:text-white transition-colors">Manage</button>
                </div>
                <div className="space-y-4">
                  {goals.map((goal) => (
                    <div key={goal.id} className="p-4 rounded-lg bg-white/5">
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-sm font-semibold text-white">{goal.title}</p>
                        <p className="text-xs text-gray-400">{goal.percentage}%</p>
                      </div>
                      <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden mb-2">
                        <div
                          className="h-full bg-gradient-to-r from-accent-cyan to-primary rounded-full transition-all duration-500"
                          style={{ width: `${goal.percentage}%` }}
                        />
                      </div>
                      <p className="text-xs text-gray-400">
                        ${goal.current.toLocaleString()} / ${goal.target.toLocaleString()}
                      </p>
                    </div>
                  ))}
                </div>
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
              <div className={`flex items-center justify-center size-16 rounded-xl bg-white/10 ${getTransactionIcon(selectedTransaction.type)} mx-auto mb-4`}>
                <span className="material-symbols-outlined text-3xl">{selectedTransaction.icon}</span>
              </div>
              <h4 className="text-base font-bold text-white text-center mb-2">{selectedTransaction.title}</h4>
              <p className={`text-2xl font-bold text-center ${selectedTransaction.amount.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
                {selectedTransaction.amount}
              </p>
              <p className="text-sm text-gray-300 text-center mt-1">{selectedTransaction.amountDetail}</p>
            </div>

            {/* Details */}
            <div className="space-y-4">
              <div className="p-4 rounded-lg bg-white/5">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Status</p>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(selectedTransaction.status)}`}>
                  {selectedTransaction.status.charAt(0).toUpperCase() + selectedTransaction.status.slice(1)}
                </span>
              </div>
              <div className="p-4 rounded-lg bg-white/5">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Date & Time</p>
                <p className="text-sm text-white">{selectedTransaction.date}</p>
              </div>
              <div className="p-4 rounded-lg bg-white/5">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Transaction ID</p>
                <p className="text-sm text-white font-mono">{selectedTransaction.id}</p>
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
