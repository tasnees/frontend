import React, { useState, useMemo } from 'react';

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

const FinancialDashboard: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);
  const [stats] = useState<Stats>({
    totalBalance: '$128,430.55',
    balanceChange: '+1.8%',
    pnl: '+$2,105.18',
    pnlChange: '-0.5%',
    activeAlerts: 3
  });

  const [agentActivities] = useState<AgentActivity[]>([
    {
      id: '1',
      agentName: 'Alpha',
      action: 'executed buy order for <span class="font-semibold">ETH</span>.',
      time: '3m ago',
      confidence: 98,
      type: 'success'
    },
    {
      id: '2',
      agentName: 'Beta',
      action: 'rebalanced portfolio, increasing <span class="font-semibold">BTC</span> allocation.',
      time: '15m ago',
      confidence: 95,
      type: 'success'
    },
    {
      id: '3',
      agentName: 'Gamma',
      action: 'flagged unusual market volatility for <span class="font-semibold">SOL</span>.',
      time: '45m ago',
      confidence: 82,
      type: 'warning'
    }
  ]);

  const [goals] = useState<Goal[]>([
    {
      id: '1',
      title: 'New Hardware Fund',
      current: 1500,
      target: 2000,
      percentage: 75
    },
    {
      id: '2',
      title: 'Q4 Profit Target',
      current: 4000,
      target: 10000,
      percentage: 40
    }
  ]);

  const [transactions] = useState<Transaction[]>([
    {
      id: 'TXN-12345',
      type: 'deposit',
      title: 'Deposit from Bank',
      amount: '+ $5,000.00',
      amountDetail: 'USD',
      status: 'completed',
      date: 'Apr 10, 2024',
      icon: 'call_received'
    },
    {
      id: 'TXN-12346',
      type: 'buy',
      title: 'Buy Bitcoin',
      amount: '- 0.024 BTC',
      amountDetail: '~ $1,580.12',
      status: 'completed',
      date: 'Apr 9, 2024',
      icon: 'call_made'
    },
    {
      id: 'TXN-12347',
      type: 'withdrawal',
      title: 'Withdrawal to Wallet',
      amount: '- 1.50 ETH',
      amountDetail: '~ $3,200.50',
      status: 'pending',
      date: 'Apr 8, 2024',
      icon: 'sync'
    }
  ]);

  // Filter data based on search query
  const filteredTransactions = useMemo(() => {
    if (!searchQuery.trim()) return transactions;
    const query = searchQuery.toLowerCase();
    return transactions.filter(
      (t) =>
        t.title.toLowerCase().includes(query) ||
        t.id.toLowerCase().includes(query) ||
        t.status.toLowerCase().includes(query)
    );
  }, [searchQuery, transactions]);

  const filteredAgents = useMemo(() => {
    if (!searchQuery.trim()) return agentActivities;
    const query = searchQuery.toLowerCase();
    return agentActivities.filter(
      (a) =>
        a.agentName.toLowerCase().includes(query) ||
        a.action.toLowerCase().includes(query)
    );
  }, [searchQuery, agentActivities]);

  const filteredGoals = useMemo(() => {
    if (!searchQuery.trim()) return goals;
    const query = searchQuery.toLowerCase();
    return goals.filter((g) => g.title.toLowerCase().includes(query));
  }, [searchQuery, goals]);

  const getStatusBadgeClass = (status: string): string => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-300';
      case 'pending':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/50 dark:text-yellow-300';
      case 'failed':
        return 'bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-300';
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-900/50 dark:text-gray-300';
    }
  };

  const getConfidenceBadgeClass = (confidence: number): string => {
    if (confidence >= 90) {
      return 'bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-300';
    } else if (confidence >= 80) {
      return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/50 dark:text-yellow-300';
    } else {
      return 'bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-300';
    }
  };

  const getTransactionIconClass = (type: string): string => {
    switch (type) {
      case 'deposit':
        return 'bg-green-100 dark:bg-green-900/50 text-green-500 dark:text-green-400';
      case 'withdrawal':
      case 'buy':
      case 'sell':
        return 'bg-red-100 dark:bg-red-900/50 text-red-500 dark:text-red-400';
      default:
        return 'bg-yellow-100 dark:bg-yellow-900/50 text-yellow-500 dark:text-yellow-400';
    }
  };

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <aside className="hidden md:flex w-64 flex-shrink-0 bg-white dark:bg-[#101622] border-r border-gray-200 dark:border-gray-800 flex-col">
        <div className="flex flex-col h-full p-4">
          {/* Logo */}
          <div className="flex items-center gap-3 p-2 mb-6">
            <div
              className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10"
              style={{
                backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCk5-N6VTOTFWcxJjKhMhvlmqpp8ez8H4hV9JUeZWT9D_wPj8je8KprRWVqePYTtkH7LKApln2KZJ_iUZU0C1QuVZwKN4OXMxaZOK2QJAj2k1ITkh9oLqz8RVEZvibQgbvUXP9aV0Dvy81eAirsiGLnlNJG3WUjpGU36KyT8ElDQEuiIY0Cw-TXaYX1uYv8nvfIMgAIzKnt2DeXkPmOvpbgDFzD2DP_gk1S2fiLkQ7teqom6mgggoo1gFwnlbgnycr0AYRPymkzj1Qu")'
              }}
            ></div>
            <div className="flex flex-col">
              <h1 className="text-gray-900 dark:text-white text-base font-bold leading-normal">
                Qubic Coin
              </h1>
              <p className="text-gray-500 dark:text-gray-400 text-sm font-normal leading-normal">
                AI Financial Management
              </p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex flex-col gap-2 flex-grow">
            <a
              className="flex items-center gap-3 px-3 py-2 rounded-lg bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary"
              href="#"
            >
              <span className="material-symbols-outlined">dashboard</span>
              <p className="text-sm font-semibold leading-normal">Dashboard</p>
            </a>
            <a
              className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-white/10 text-gray-600 dark:text-gray-300"
              href="#"
            >
              <span className="material-symbols-outlined">smart_toy</span>
              <p className="text-sm font-medium leading-normal">Agents</p>
            </a>
            <a
              className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-white/10 text-gray-600 dark:text-gray-300"
              href="#"
            >
              <span className="material-symbols-outlined">receipt_long</span>
              <p className="text-sm font-medium leading-normal">Transactions</p>
            </a>
            <a
              className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-white/10 text-gray-600 dark:text-gray-300"
              href="#"
            >
              <span className="material-symbols-outlined">flag</span>
              <p className="text-sm font-medium leading-normal">Goals</p>
            </a>
          </nav>

          {/* Footer Links */}
<div className="flex flex-col gap-1">
            <a
              className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-white/10 text-gray-600 dark:text-gray-300"
              href="#"
            >
              <span className="material-symbols-outlined">settings</span>
              <p className="text-sm font-medium leading-normal">Settings</p>
            </a>
            <a
              className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-white/10 text-gray-600 dark:text-gray-300"
              href="#"
            >
              <span className="material-symbols-outlined">help</span>
              <p className="text-sm font-medium leading-normal">Support</p>
            </a>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="flex items-center justify-between whitespace-nowrap border-b border-gray-200 dark:border-gray-800 px-8 py-4 bg-background-light dark:bg-background-dark flex-shrink-0">
          <label className="flex flex-col w-full max-w-sm">
            <div className="flex w-full flex-1 items-stretch rounded-lg h-10">
              <div className="text-gray-400 dark:text-gray-500 flex bg-gray-100 dark:bg-gray-800 items-center justify-center pl-3 rounded-l-lg border-r-0">
                <span className="material-symbols-outlined text-xl">search</span>
              </div>
              <input
                className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-gray-800 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border-none bg-gray-100 dark:bg-gray-800 h-full placeholder:text-gray-400 dark:placeholder:text-gray-500 px-4 rounded-l-none border-l-0 pl-2 text-sm font-normal leading-normal"
                placeholder="Search transactions, agents, goals..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </label>
          <div className="flex items-center justify-end gap-4">
            <button className="flex cursor-pointer items-center justify-center rounded-lg h-10 w-10 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700">
              <span className="material-symbols-outlined text-xl">notifications</span>
            </button>
            <div
              className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10"
              style={{
                backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuC8t4IVKkzVtHYV4ylENM2IaUl93Z4yHQaxDDhCVdz7T5kFO3628SKjVrsgLexNwD0JqkcnVCg5Mm50Qc2U3CTP41S4WBi_ha1Xpf8ODuSRB2Lo2oyMlF1DWMYErb8KbpC_SQbD55ZRND1EgVh0DGhXZJZQepKaTd5QLS0UNlsy6r5MxW9wNOrzEeRmpEfjFMwde-eZfQOOB6Et_qpEF332gRb3UmZCCBL4kkdaYzdGPKfjB0vLBehnNDtzGdG6lejuPgIA6zzbK0KM")'
              }}
            ></div>
          </div>
        </header>

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-8">
            {/* Page Heading */}
            <div className="mb-8">
              <div className="flex flex-wrap justify-between gap-3">
                <div className="flex min-w-72 flex-col gap-2">
                  <p className="text-gray-900 dark:text-white text-3xl font-bold leading-tight">
                    Dashboard
                  </p>
                  <p className="text-gray-500 dark:text-gray-400 text-base font-normal leading-normal">
                    Instant overview of your financial status, agent activity, and alerts.
                  </p>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              <div className="flex flex-col gap-2 rounded-xl p-6 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-sm">
                <p className="text-gray-500 dark:text-gray-400 text-sm font-medium leading-normal">
                  Total Balance
                </p>
                <p className="text-gray-900 dark:text-white tracking-tight text-3xl font-bold leading-tight">
                  {stats.totalBalance}
                </p>
                <div className="flex items-center gap-1 text-green-500 dark:text-green-400">
                  <span className="material-symbols-outlined text-base">arrow_upward</span>
                  <p className="text-sm font-semibold leading-normal">{stats.balanceChange}</p>
                </div>
              </div>
              <div className="flex flex-col gap-2 rounded-xl p-6 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-sm">
                <p className="text-gray-500 dark:text-gray-400 text-sm font-medium leading-normal">
                  PnL Overview (24h)
                </p>
                <p className="text-gray-900 dark:text-white tracking-tight text-3xl font-bold leading-tight">
                  {stats.pnl}
                </p>
                <div className="flex items-center gap-1 text-red-500 dark:text-red-400">
                  <span className="material-symbols-outlined text-base">arrow_downward</span>
                  <p className="text-sm font-semibold leading-normal">{stats.pnlChange}</p>
                </div>
              </div>
              <div className="flex flex-col gap-2 rounded-xl p-6 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-sm">
                <p className="text-gray-500 dark:text-gray-400 text-sm font-medium leading-normal">
                  Active Alerts
                </p>
                <p className="text-gray-900 dark:text-white tracking-tight text-3xl font-bold leading-tight">
                  {stats.activeAlerts}
                </p>
                <p className="text-yellow-500 dark:text-yellow-400 text-sm font-semibold leading-normal">
                  Needs attention
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                {/* Section Header */}
                <h2 className="text-gray-900 dark:text-white text-xl font-bold leading-tight tracking-tight mb-4">
                  AI Agent Activity Feed
                </h2>
                {/* Agent Activity Feed */}
                <div className="space-y-4">
                {filteredAgents.map((activity) => (
                    <div
                      key={activity.id}
                      className="flex items-center gap-4 p-4 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-sm"
                    >
                      <div
                        className={`w-10 h-10 rounded-full ${
                          activity.type === 'warning'
                            ? 'bg-yellow-400/20 text-yellow-500'
                            : 'bg-primary/20 text-primary'
                        } flex items-center justify-center`}
                      >
                        <span className="material-symbols-outlined">
                          {activity.type === 'warning' ? 'warning' : 'smart_toy'}
                        </span>
                      </div>
                      <div className="flex-1">
                        <p className="text-gray-800 dark:text-gray-200 text-sm">
                          Agent <span className="font-bold">{activity.agentName}</span>{' '}
                          <span dangerouslySetInnerHTML={{ __html: activity.action }} />
                        </p>
                        <p className="text-gray-500 dark:text-gray-400 text-xs">{activity.time}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <p className="text-xs text-gray-500 dark:text-gray-400">Confidence:</p>
                        <span
                          className={`px-2 py-0.5 text-xs font-semibold rounded-full ${getConfidenceBadgeClass(
                            activity.confidence
                          )}`}
                        >
                          {activity.confidence}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-1">
                <h2 className="text-gray-900 dark:text-white text-xl font-bold leading-tight tracking-tight mb-4">
                  Goal Progress
                </h2>
                <div className="space-y-4">
                  {filteredGoals.map((goal) => (
                    <div
                      key={goal.id}
                      className="p-4 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-sm"
                    >
                      <div className="flex justify-between items-baseline mb-1">
                        <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                          {goal.title}
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {goal.percentage}%
                        </p>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-2">
                        <div
                          className="bg-primary h-2 rounded-full"
                          style={{ width: `${goal.percentage}%` }}
                        ></div>
                      </div>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        ${goal.current.toLocaleString()} / ${goal.target.toLocaleString()}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Recent Transactions */}
            <div className="mt-8">
              <h2 className="text-gray-900 dark:text-white text-xl font-bold leading-tight tracking-tight mb-4">
                Recent Transactions
              </h2>
              <div className="overflow-x-auto bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm">
                <table className="min-w-full text-sm text-left">
                  <thead className="border-b border-gray-200 dark:border-gray-800 text-xs text-gray-500 dark:text-gray-400 uppercase">
                    <tr>
                      <th className="px-6 py-3 font-medium" scope="col">
                        Transaction
                      </th>
                      <th className="px-6 py-3 font-medium" scope="col">
                        Amount
                      </th>
                      <th className="px-6 py-3 font-medium" scope="col">
                        Status
                      </th>
                      <th className="px-6 py-3 font-medium" scope="col">
                        Date
                      </th>
                      <th className="px-6 py-3 font-medium text-right" scope="col">
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredTransactions.map((transaction) => (
                      <tr
                        key={transaction.id}
                        className="border-b border-gray-200 dark:border-gray-800 last:border-b-0"
                      >
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-3">
                            <div
                              className={`w-8 h-8 rounded-full ${getTransactionIconClass(
                                transaction.type
                              )} flex items-center justify-center`}
                            >
                              <span className="material-symbols-outlined text-base">
                                {transaction.icon}
                              </span>
                            </div>
                            <div>
                              <p className="font-semibold text-gray-800 dark:text-gray-200">
                                {transaction.title}
                              </p>
                              <p className="text-gray-500 dark:text-gray-400 text-xs">
                                #{transaction.id}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <p className="font-semibold text-gray-800 dark:text-gray-200">
                            {transaction.amount}
                          </p>
                          <p className="text-gray-500 dark:text-gray-400 text-xs">
                            {transaction.amountDetail}
                          </p>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span
                            className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusBadgeClass(
                              transaction.status
                            )}`}
                          >
                            {transaction.status.charAt(0).toUpperCase() +
                              transaction.status.slice(1)}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-gray-500 dark:text-gray-400">
                          {transaction.date}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right">
                          <button 
                            onClick={() => setSelectedTransaction(transaction)}
                            className="text-primary hover:underline text-sm font-semibold"
                          >
                            Details
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Transaction Details Modal */}
      {selectedTransaction && (
        <div 
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedTransaction(null)}
        >
          <div 
            className="bg-white dark:bg-gray-900 rounded-xl p-6 max-w-md w-full border border-gray-200 dark:border-gray-800 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">Transaction Details</h3>
              <button 
                onClick={() => setSelectedTransaction(null)}
                className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3 pb-4 border-b border-gray-200 dark:border-gray-800">
                <div
                  className={`w-12 h-12 rounded-full ${getTransactionIconClass(
                    selectedTransaction.type
                  )} flex items-center justify-center`}
                >
                  <span className="material-symbols-outlined text-xl">
                    {selectedTransaction.icon}
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">
                    {selectedTransaction.title}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {selectedTransaction.date}
                  </p>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-500 dark:text-gray-400">Transaction ID</span>
                  <span className="font-semibold text-gray-900 dark:text-white">{selectedTransaction.id}</span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-gray-500 dark:text-gray-400">Type</span>
                  <span className="font-semibold text-gray-900 dark:text-white capitalize">{selectedTransaction.type}</span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-gray-500 dark:text-gray-400">Amount</span>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900 dark:text-white">{selectedTransaction.amount}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{selectedTransaction.amountDetail}</p>
                  </div>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-gray-500 dark:text-gray-400">Status</span>
                  <span
                    className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusBadgeClass(
                      selectedTransaction.status
                    )}`}
                  >
                    {selectedTransaction.status.charAt(0).toUpperCase() +
                      selectedTransaction.status.slice(1)}
                  </span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-gray-500 dark:text-gray-400">Date</span>
                  <span className="font-semibold text-gray-900 dark:text-white">{selectedTransaction.date}</span>
                </div>
              </div>
              
              <div className="pt-4 border-t border-gray-200 dark:border-gray-800">
                <button 
                  onClick={() => setSelectedTransaction(null)}
                  className="w-full bg-primary text-white font-semibold py-2 px-4 rounded-lg hover:bg-primary/90 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FinancialDashboard;
