import React, { useState } from 'react';
import qrCodeImage from './image.png?url';
import { api } from '../services/api';

// Types
interface FiatProvider {
  id: string;
  name: string;
  icon: string;
  method: string;
}

interface Asset {
  name: string;
  symbol: string;
  percentage: number;
  color: string;
}

type TabType = 'fund' | 'withdraw' | 'history';

const WalletPage: React.FC = () => {
  const defaultFundingInstructions =
    "transfer the amount you want to invest into this wallet adresse and we'll take it from there.";
  const [activeTab, setActiveTab] = useState<TabType>('fund');
  const [showFundModal, setShowFundModal] = useState<boolean>(false);
  const [transactionId, setTransactionId] = useState<string>('');
  const [depositAddress, setDepositAddress] = useState<string>('UXUFAQMCXZPZBCZVXVDCVLBPSZWAMLZHMAVYMYZBWGZJJKIQPDYBFUFAEPHM');
  const [addressCopied, setAddressCopied] = useState<boolean>(false);
  const [transferAmount, setTransferAmount] = useState<string>('');
  const [initializingDeposit, setInitializingDeposit] = useState<boolean>(false);
  const [depositId, setDepositId] = useState<string>('');
  const [initializeError, setInitializeError] = useState<string>('');
  const [depositInstructions, setDepositInstructions] = useState<string | null>(null);
  const [minAmount, setMinAmount] = useState<number | null>(null);
  const [estimatedConfirmations, setEstimatedConfirmations] = useState<number | null>(null);
  const [confirmingDeposit, setConfirmingDeposit] = useState<boolean>(false);
  const [confirmError, setConfirmError] = useState<string>('');
  const [confirmMessage, setConfirmMessage] = useState<string>('');
  const [showConfirmModal, setShowConfirmModal] = useState<boolean>(false);
  
  // Withdrawal state
  const [showWithdrawModal, setShowWithdrawModal] = useState<boolean>(false);
  const [withdrawAmount, setWithdrawAmount] = useState<string>('');
  const [withdrawDestination, setWithdrawDestination] = useState<string>('');
  const [withdrawAsset, setWithdrawAsset] = useState<string>('QUBIC');
  const [withdrawing, setWithdrawing] = useState<boolean>(false);
  const [withdrawError, setWithdrawError] = useState<string>('');
  const [withdrawSuccessMessage, setWithdrawSuccessMessage] = useState<string>('');
  const [showWithdrawResultModal, setShowWithdrawResultModal] = useState<boolean>(false);
  
  // Withdrawal history state
  const [withdrawalHistory, setWithdrawalHistory] = useState<any[]>([]);
  const [loadingWithdrawals, setLoadingWithdrawals] = useState<boolean>(false);

  const handleCopyDepositAddress = () => {
    navigator.clipboard.writeText(depositAddress);
    setAddressCopied(true);
    setTimeout(() => setAddressCopied(false), 2000);
  };

  const handleInitializeDeposit = async () => {
    setInitializingDeposit(true);
    setInitializeError('');
    try {
      const response = await api.wallet.initializeDeposit() as any;
      
      console.log('Full API response:', response);
      console.log('Response type:', typeof response);
      console.log('deposit_id value:', response?.deposit_id);
      console.log('deposit_id type:', typeof response?.deposit_id);
      
      // Extract deposit_id directly from response
      const deposit_id = response?.deposit_id;
      
      if (deposit_id && typeof deposit_id === 'string') {
        console.log('Setting deposit ID to:', deposit_id);
        setDepositId(deposit_id);
      } else {
        console.log('Invalid deposit_id, clearing');
        setDepositId('');
        setInitializeError('No valid deposit ID returned from server');
      }

      if (response?.agent_address) {
        setDepositAddress(response.agent_address);
      }

      setDepositInstructions(
        typeof response?.instructions === 'string' && response.instructions.trim().length > 0
          ? response.instructions
          : null
      );
      setMinAmount(typeof response?.min_amount === 'number' ? response.min_amount : null);
      setEstimatedConfirmations(
        typeof response?.estimated_confirmations === 'number' ? response.estimated_confirmations : null
      );
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to initialize deposit';
      setInitializeError(message);
    } finally {
      setInitializingDeposit(false);
    }
  };

  const handleSubmitFund = async (e: React.FormEvent) => {
    e.preventDefault();
    setConfirmingDeposit(true);
    setConfirmError('');
    try {
      console.log('Submitting deposit with:', { transactionId, amount: parseFloat(transferAmount) });
      const response = await api.wallet.confirmDeposit(transactionId, parseFloat(transferAmount));
      console.log('Confirm deposit response:', response);
      
      if (response.ok) {
        setConfirmMessage(response.message || 'Deposit confirmed successfully');
        setShowConfirmModal(true);
        setShowFundModal(false);
      } else {
        setConfirmError(response.message || 'Failed to confirm deposit');
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to confirm deposit';
      console.error('Confirm deposit error:', error);
      setConfirmError(message);
    } finally {
      setConfirmingDeposit(false);
    }
  };

  const handleWithdraw = async (e: React.FormEvent) => {
    e.preventDefault();
    setWithdrawing(true);
    setWithdrawError('');
    try {
      console.log('Submitting withdrawal with:', { 
        amount: parseFloat(withdrawAmount), 
        destination: withdrawDestination, 
        asset: withdrawAsset 
      });
      const response = await api.wallet.withdraw(withdrawDestination, parseFloat(withdrawAmount));
      console.log('Withdrawal response:', response);
      
      if (response.ok || response.message) {
        setWithdrawSuccessMessage(response.message || 'Withdrawal processed successfully');
        setShowWithdrawResultModal(true);
        setShowWithdrawModal(false);
        // Refresh withdrawal history after successful withdrawal
        fetchWithdrawalHistory();
      } else {
        setWithdrawError(response.message || 'Failed to process withdrawal');
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to process withdrawal';
      console.error('Withdrawal error:', error);
      setWithdrawError(message);
    } finally {
      setWithdrawing(false);
    }
  };

  const fetchWithdrawalHistory = async () => {
    setLoadingWithdrawals(true);
    try {
      const history = await api.wallet.getHistory(20); // Get last 20 transactions
      // Filter for withdrawal transactions only
      const withdrawals = history.filter((tx: any) => tx.type === 'withdrawal' || tx.amount < 0);
      setWithdrawalHistory(withdrawals);
    } catch (error) {
      console.error('Failed to fetch withdrawal history:', error);
      setWithdrawalHistory([]);
    } finally {
      setLoadingWithdrawals(false);
    }
  };

  // Fetch withdrawal history on component mount
  React.useEffect(() => {
    fetchWithdrawalHistory();
  }, []);

  const fiatProviders: FiatProvider[] = [
    {
      id: '1',
      name: 'MoonPay',
      icon: 'M',
      method: 'Credit/Debit Card',
    },
    {
      id: '2',
      name: 'Transak',
      icon: 'T',
      method: 'Bank Transfer',
    },
    {
      id: '3',
      name: 'Ramp',
      icon: 'R',
      method: 'Apple Pay / Google Pay',
    },
  ];

  const assets: Asset[] = [
    {
      name: 'Qubic Coin',
      symbol: 'QBC',
      percentage: 75,
      color: 'bg-accent',
    },
    {
      name: 'Ethereum',
      symbol: 'ETH',
      percentage: 15,
      color: 'bg-primary',
    },
    {
      name: 'Others',
      symbol: '',
      percentage: 10,
      color: 'bg-gray-300 dark:bg-gray-600',
    },
  ];

  const tabs = [
    { id: 'fund' as TabType, label: 'Fund' },
    { id: 'withdraw' as TabType, label: 'Withdraw' },
    { id: 'history' as TabType, label: 'History' },
  ];

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="flex flex-col w-64 bg-card-light dark:bg-card-dark border-r border-border-light dark:border-border-dark">
        <div className="flex h-full flex-col justify-between p-4">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3 px-2 py-4">
              <div className="size-10 rounded-full bg-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-white text-2xl">currency_bitcoin</span>
              </div>
              <div className="flex flex-col">
                <h1 className="text-base font-bold text-text-primary-light dark:text-white">Qubic Coin</h1>
                <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">web3 Portal</p>
              </div>
            </div>
            <nav className="flex flex-col gap-2">
              <a className="flex items-center gap-3 px-3 py-2 rounded-lg text-text-secondary-light dark:text-text-secondary-dark hover:bg-primary/10 hover:text-primary dark:hover:text-white">
                <span className="material-symbols-outlined">dashboard</span>
                <p className="text-sm font-medium">Dashboard</p>
              </a>
              <a className="flex items-center gap-3 px-3 py-2 rounded-lg bg-primary/20 text-primary dark:bg-primary dark:text-white">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                  account_balance_wallet
                </span>
                <p className="text-sm font-medium">Wallet</p>
              </a>
              <a className="flex items-center gap-3 px-3 py-2 rounded-lg text-text-secondary-light dark:text-text-secondary-dark hover:bg-primary/10 hover:text-primary dark:hover:text-white">
                <span className="material-symbols-outlined">bar_chart</span>
                <p className="text-sm font-medium">Analytics</p>
              </a>
              <a className="flex items-center gap-3 px-3 py-2 rounded-lg text-text-secondary-light dark:text-text-secondary-dark hover:bg-primary/10 hover:text-primary dark:hover:text-white">
                <span className="material-symbols-outlined">swap_horiz</span>
                <p className="text-sm font-medium">Exchange</p>
              </a>
              <a className="flex items-center gap-3 px-3 py-2 rounded-lg text-text-secondary-light dark:text-text-secondary-dark hover:bg-primary/10 hover:text-primary dark:hover:text-white">
                <span className="material-symbols-outlined">settings</span>
                <p className="text-sm font-medium">Settings</p>
              </a>
            </nav>
          </div>
          <div className="flex flex-col gap-1">
            <a className="flex items-center gap-3 px-3 py-2 rounded-lg text-text-secondary-light dark:text-text-secondary-dark hover:bg-primary/10 hover:text-primary dark:hover:text-white">
              <span className="material-symbols-outlined">help</span>
              <p className="text-sm font-medium">Help</p>
            </a>
            <a className="flex items-center gap-3 px-3 py-2 rounded-lg text-text-secondary-light dark:text-text-secondary-dark hover:bg-primary/10 hover:text-primary dark:hover:text-white">
              <span className="material-symbols-outlined">logout</span>
              <p className="text-sm font-medium">Logout</p>
            </a>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        {/* Header */}
        <header className="flex items-center justify-between whitespace-nowrap border-b border-border-light dark:border-border-dark px-10 py-4 bg-card-light dark:bg-card-dark">
          <h2 className="text-lg font-bold text-text-primary-light dark:text-white">Wallet</h2>
          <div className="flex items-center gap-4">
            <button className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg bg-background-light dark:bg-background-dark text-text-secondary-light dark:text-text-secondary-dark hover:bg-primary/10 hover:text-primary dark:hover:text-white">
              <span className="material-symbols-outlined text-xl">notifications</span>
            </button>
            <button className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg bg-background-light dark:bg-background-dark text-text-secondary-light dark:text-text-secondary-dark hover:bg-primary/10 hover:text-primary dark:hover:text-white">
              <span className="material-symbols-outlined text-xl">settings</span>
            </button>
            <div
              className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10"
              style={{
                backgroundImage:
                  'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA4F69qfMUholjuXRewjyE_fcUZXNeLmqS2cAqodbd6hNZ7XXkMNUn6vuar5e2kjM8shwEkGIaqbv_cuHeDziNKFZnFMiVoKBoipsNCmtJQLEQfikqEJ_5UvcWd9-dz8jkqr_2u3g3zptZHlVnynPCtPdyO0cPZ6J7cwinwHC35Q5rDKLxXBesx5Zg2hUuIxdV5tb0lO9fvD8KvakmHSE1rRxQmymvRWdPEPE-mvvI9eDaOr9vJUIh0HFFyJssddI4ULivgkZdtEd7w")',
              }}
            />
          </div>
        </header>

        {/* Page Content */}
        <div className="flex flex-1 p-6 lg:p-10 gap-10">
          <div className="flex-1 flex flex-col">
            {/* Page Heading */}
            <div className="mb-6">
              <p className="text-4xl font-black tracking-tighter text-text-primary-light dark:text-white">Qubic Wallet</p>
            </div>

            {/* Tabs */}
            <div className="border-b border-border-light dark:border-border-dark">
              <div className="flex gap-8">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex flex-col items-center justify-center border-b-[3px] pb-3 pt-1 ${
                      activeTab === tab.id
                        ? 'border-b-primary text-primary dark:text-white dark:border-b-white'
                        : 'border-b-transparent text-text-secondary-light dark:text-text-secondary-dark hover:text-primary dark:hover:text-white'
                    }`}
                  >
                    <p className="text-sm font-bold">{tab.label}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Fund Tab Content */}
            {activeTab === 'fund' && (
              <div className="flex-1 mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Left column: Deposit */}
                <div className="flex flex-col gap-6">
                  <h2 className="text-xl font-bold text-text-primary-light dark:text-white">Fund with Qubic Coin</h2>
                  <div className="p-6 rounded-xl bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark shadow-sm">
                    <p className="text-sm font-medium text-text-secondary-light dark:text-text-secondary-dark">
                      Scan QR code to deposit Qubic Coin to your wallet.
                    </p>
                    <div className="flex justify-center items-center my-6 p-4 bg-white rounded-lg">
                      <img
                        className="rounded-md"
                        src={qrCodeImage}
                        alt="QR code for Qubic wallet address"
                      />
                    </div>
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
                      <div className="flex-1">
                        <input
                          className="w-full rounded-lg bg-background-light dark:bg-background-dark border-border-light dark:border-border-dark h-12 px-4"
                          readOnly
                          type="text"
                          value={depositAddress}
                        />
                      </div>
                      <button
                        onClick={handleCopyDepositAddress}
                        className="flex items-center gap-2 h-12 px-4 rounded-md bg-primary text-white text-sm font-semibold hover:opacity-90 transition-opacity"
                      >
                        <span className="material-symbols-outlined text-base">
                          {addressCopied ? 'check' : 'content_copy'}
                        </span>
                        {addressCopied ? 'Copied!' : 'Copy'}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Right column: On-ramp */}
                <div className="flex flex-col gap-6">
                  <h2 className="text-xl font-bold text-text-primary-light dark:text-white">Buy Qubic with Fiat</h2>
                  <div className="p-6 rounded-xl bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark shadow-sm">
                    <p className="text-sm font-medium text-text-secondary-light dark:text-text-secondary-dark mb-4">
                      Use our trusted partners to buy Qubic Coin with your credit card or bank account.
                    </p>
                    <div className="space-y-4">
                      {fiatProviders.map((provider) => (
                        <a
                          key={provider.id}
                          className="flex items-center justify-between p-4 rounded-lg bg-background-light dark:bg-background-dark hover:bg-primary/10 cursor-pointer transition-colors"
                          href="#"
                        >
                          <div className="flex items-center gap-4">
                            <div className="size-10 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center font-bold text-lg">
                              {provider.icon}
                            </div>
                            <div>
                              <p className="font-semibold text-text-primary-light dark:text-white">{provider.name}</p>
                              <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">
                                {provider.method}
                              </p>
                            </div>
                          </div>
                          <span className="material-symbols-outlined text-text-secondary-light dark:text-text-secondary-dark">
                            arrow_forward_ios
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Withdraw Tab Content */}
            {activeTab === 'withdraw' && (
              <div className="flex-1 mt-8">
                <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
                  <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Withdrawal History</h3>
                  </div>
                  
                  {loadingWithdrawals ? (
                    <div className="p-8 text-center">
                      <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                      <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">Loading withdrawal history...</p>
                    </div>
                  ) : withdrawalHistory.length === 0 ? (
                    <div className="p-8 text-center">
                      <span className="material-symbols-outlined text-4xl text-gray-300 dark:text-gray-600 mb-2">receipt_long</span>
                      <p className="text-gray-500 dark:text-gray-400">No withdrawal history found</p>
                      <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">Your withdrawals will appear here once you make them</p>
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead className="bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
                          <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Date</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Amount</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Destination</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                          </tr>
                        </thead>
                        <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                          {withdrawalHistory.map((withdrawal, index) => (
                            <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-900">
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                                {new Date(withdrawal.timestamp || withdrawal.date).toLocaleDateString()}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                                <span className="font-medium">
                                  {Math.abs(withdrawal.amount || 0).toFixed(4)} QBC
                                </span>
                              </td>
                              <td className="px-6 py-4 text-sm text-gray-900 dark:text-white">
                                <div className="max-w-xs truncate font-mono text-xs">
                                  {withdrawal.destination || withdrawal.address || 'N/A'}
                                </div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                  withdrawal.status === 'completed' 
                                    ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                                    : withdrawal.status === 'pending'
                                    ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                                    : 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
                                }`}>
                                  {withdrawal.status || 'pending'}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* History Tab Content (Placeholder) */}
            {activeTab === 'history' && (
              <div className="flex-1 mt-8 flex items-center justify-center">
                <p className="text-text-secondary-light dark:text-text-secondary-dark">
                  Transaction history coming soon...
                </p>
              </div>
            )}
          </div>

          {/* Right Sidebar */}
          <aside className="hidden xl:flex flex-col w-80 bg-card-light dark:bg-card-dark rounded-xl border border-border-light dark:border-border-dark p-6 space-y-8 shadow-lg">
            {/* Total Balance */}
            <div className="text-center">
              <p className="text-sm font-medium text-text-secondary-light dark:text-text-secondary-dark">
                Total Balance
              </p>
              <p className="text-4xl font-bold mt-1 text-text-primary-light dark:text-white">$12,345.67</p>
              <p className="text-lg text-green-500 font-semibold">+2.5%</p>
            </div>

            {/* Asset Breakdown */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-text-primary-light dark:text-white">Asset Breakdown</h3>
              <div className="relative flex justify-center items-center h-48">
                <svg className="transform -rotate-90" height="180" viewBox="0 0 36 36" width="180">
                  <circle
                    cx="18"
                    cy="18"
                    fill="transparent"
                    r="15.9155"
                    stroke="#E6E6E6"
                    strokeWidth="3"
                  />
                  <circle
                    className="stroke-accent"
                    cx="18"
                    cy="18"
                    fill="transparent"
                    r="15.9155"
                    strokeDasharray="75 25"
                    strokeDashoffset="0"
                    strokeWidth="4"
                  />
                  <circle
                    className="stroke-primary"
                    cx="18"
                    cy="18"
                    fill="transparent"
                    r="15.9155"
                    strokeDasharray="15 85"
                    strokeDashoffset="-75"
                    strokeWidth="4"
                  />
                </svg>
                <div className="absolute flex flex-col items-center">
                  <span className="text-2xl font-bold text-text-primary-light dark:text-white">1,500</span>
                  <span className="text-sm text-text-secondary-light dark:text-text-secondary-dark">QBC</span>
                </div>
              </div>
              <ul className="space-y-3">
                {assets.map((asset, index) => (
                  <li key={index} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className={`h-3 w-3 rounded-full ${asset.color}`} />
                      <span className="font-medium text-text-primary-light dark:text-white">
                        {asset.name} {asset.symbol && `(${asset.symbol})`}
                      </span>
                    </div>
                    <span className="font-bold text-text-primary-light dark:text-white">{asset.percentage}%</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Actions */}
            <div className="space-y-3 pt-4 border-t border-border-light dark:border-border-dark">
              <h3 className="text-lg font-bold text-text-primary-light dark:text-white">Quick Actions</h3>
              <button 
                onClick={() => setShowFundModal(true)}
                className="w-full flex items-center justify-center gap-2 h-12 px-6 rounded-lg bg-primary text-white font-bold text-sm hover:opacity-90 transition-opacity"
              >
                <span className="material-symbols-outlined">add</span>
                <span>Fund Wallet</span>
              </button>
              <button 
                onClick={() => setShowWithdrawModal(true)}
                className="w-full flex items-center justify-center gap-2 h-12 px-6 rounded-lg bg-primary/20 dark:bg-primary/30 text-primary dark:text-white font-bold text-sm hover:bg-primary/30 dark:hover:bg-primary/40 transition-colors"
              >
                <span className="material-symbols-outlined">arrow_upward</span>
                <span>Withdraw</span>
              </button>
            </div>
          </aside>
        </div>
      </main>

      {/* Fund Wallet Modal */}
      {showFundModal && (
        <div 
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          onClick={() => setShowFundModal(false)}
        >
          <div 
            className="bg-white dark:bg-gray-900 rounded-xl p-5 max-w-md w-full max-h-[90vh] overflow-y-auto border border-gray-200 dark:border-gray-800 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Fund Your Wallet</h3>
              <button 
                onClick={() => setShowFundModal(false)}
                className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            
            <div className="space-y-4">
              {/* Deposit Address Section */}
              <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 space-y-3">
                <div>
                  <label className="block text-sm font-semibold text-blue-900 dark:text-blue-300 mb-2">
                    Funding instructions
                  </label>
                  <textarea
                    readOnly
                    value={depositInstructions ?? defaultFundingInstructions}
                    className="w-full rounded-lg bg-white dark:bg-gray-800 border border-blue-300 dark:border-blue-700 px-3 py-2 text-sm text-gray-900 dark:text-white focus:outline-none"
                    rows={2}
                  />
                  {(minAmount !== null || estimatedConfirmations !== null) && (
                    <div className="mt-3 space-y-1 text-xs text-blue-900 dark:text-blue-300">
                      {minAmount !== null && (
                        <p>Minimum amount: <span className="font-semibold">{minAmount} QBC</span></p>
                      )}
                      {estimatedConfirmations !== null && (
                        <p>Estimated confirmations: <span className="font-semibold">{estimatedConfirmations}</span></p>
                      )}
                    </div>
                  )}
                </div>
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
                  <div className="flex-1">
                    <input
                      readOnly
                      type="text"
                      value={depositAddress}
                      className="w-full rounded-lg bg-white dark:bg-gray-800 border border-blue-300 dark:border-blue-700 h-10 px-3 text-sm font-mono text-gray-900 dark:text-white"
                    />
                  </div>
                  <button
                    onClick={handleCopyDepositAddress}
                    className="flex items-center gap-2 h-10 px-3 rounded-md bg-primary text-white text-sm font-semibold hover:opacity-90 transition-opacity"
                  >
                    <span className="material-symbols-outlined text-base">
                      {addressCopied ? 'check' : 'content_copy'}
                    </span>
                    {addressCopied ? 'Copied!' : 'Copy'}
                  </button>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <button
                    type="button"
                    onClick={handleInitializeDeposit}
                    className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-lg bg-primary/10 text-primary font-semibold text-sm hover:bg-primary/15 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                    disabled={initializingDeposit}
                  >
                    <span className="material-symbols-outlined text-base">
                      {initializingDeposit ? 'hourglass_top' : 'play_arrow'}
                    </span>
                    {initializingDeposit ? 'Initializing...' : 'Initialize Deposit'}
                  </button>
                  {depositId && (
                    <div className="text-sm font-medium text-blue-900 dark:text-blue-300">
                      Deposit ID: <span className="font-mono">{depositId}</span>
                    </div>
                  )}
                </div>
                {initializeError && (
                  <p className="text-sm text-red-500">
                    {initializeError}
                  </p>
                )}
              </div>

              {/* Transaction ID Form */}
              <form onSubmit={handleSubmitFund} className="space-y-3">
                <div>
                  <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                    Perform the transaction here
                  </label>
                  <a
                    href="https://wallet.qubic.org/payment"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-primary/10 text-primary font-semibold text-sm px-4 py-2 hover:bg-primary/15 transition-colors"
                  >
                    <span className="material-symbols-outlined text-base">open_in_new</span>
                    https://wallet.qubic.org/payment
                  </a>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                      Transaction ID <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={transactionId}
                      onChange={(e) => setTransactionId(e.target.value)}
                      required
                      placeholder="Enter your transaction ID"
                      className="w-full rounded-lg bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 h-10 px-3 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-primary/50"
                    />
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      After sending funds to the address above, paste the transaction ID here to confirm your deposit.
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                      Amount (QBC) <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      min="0"
                      step="0.0001"
                      value={transferAmount}
                      onChange={(e) => setTransferAmount(e.target.value)}
                      required
                      placeholder="Enter amount"
                      className="w-full rounded-lg bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 h-10 px-3 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-primary/50"
                    />
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      Specify the exact number of Qubic Coins you are transferring.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setShowFundModal(false);
                      setTransactionId('');
                      setTransferAmount('');
                      setConfirmError('');
                    }}
                    className="flex-1 h-10 px-6 rounded-lg border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 font-semibold hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={confirmingDeposit || !transactionId.trim() || !transferAmount.trim()}
                    className="flex-1 h-10 px-6 rounded-lg bg-primary text-white font-bold text-sm hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {confirmingDeposit ? 'Confirming...' : 'Confirm Deposit'}
                  </button>
                </div>
                {confirmError && (
                  <p className="text-sm text-red-500 mt-3">
                    {confirmError}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Withdrawal Modal */}
      {showWithdrawModal && (
        <div 
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          onClick={() => setShowWithdrawModal(false)}
        >
          <div 
            className="bg-white dark:bg-gray-900 rounded-xl p-5 max-w-md w-full max-h-[90vh] overflow-y-auto border border-gray-200 dark:border-gray-800 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Withdraw Funds</h3>
              <button 
                onClick={() => setShowWithdrawModal(false)}
                className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            
            <form onSubmit={handleWithdraw} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                  Amount (QBC) <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.0001"
                  value={withdrawAmount}
                  onChange={(e) => setWithdrawAmount(e.target.value)}
                  required
                  placeholder="Enter amount to withdraw"
                  className="w-full rounded-lg bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 h-10 px-3 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  Enter the amount of Qubic Coins to withdraw.
                </p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                  Destination Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={withdrawDestination}
                  onChange={(e) => setWithdrawDestination(e.target.value)}
                  required
                  placeholder="Enter destination wallet address"
                  className="w-full rounded-lg bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 h-10 px-3 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  Enter the recipient's Qubic wallet address.
                </p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                  Asset <span className="text-red-500">*</span>
                </label>
                <select
                  value={withdrawAsset}
                  onChange={(e) => setWithdrawAsset(e.target.value)}
                  required
                  className="w-full rounded-lg bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 h-10 px-3 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50"
                >
                  <option value="QUBIC">QUBIC</option>
                </select>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  Select the asset to withdraw.
                </p>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setShowWithdrawModal(false);
                    setWithdrawAmount('');
                    setWithdrawDestination('');
                    setWithdrawAsset('QUBIC');
                    setWithdrawError('');
                  }}
                  className="flex-1 h-10 px-6 rounded-lg border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 font-semibold hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={withdrawing || !withdrawAmount.trim() || !withdrawDestination.trim()}
                  className="flex-1 h-10 px-6 rounded-lg bg-primary text-white font-bold text-sm hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {withdrawing ? 'Processing...' : 'Withdraw'}
                </button>
              </div>
              {withdrawError && (
                <p className="text-sm text-red-500 mt-3">
                  {withdrawError}
                </p>
              )}
            </form>
          </div>
        </div>
      )}

      {/* Confirmation Result Modal */}
      {showConfirmModal && (
        <div 
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          onClick={() => setShowConfirmModal(false)}
        >
          <div 
            className="bg-white dark:bg-gray-900 rounded-xl p-6 max-w-sm w-full border border-gray-200 dark:border-gray-800 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-center space-y-4">
              <div className="mx-auto w-12 h-12 rounded-full bg-green-100 dark:bg-green-900/20 flex items-center justify-center">
                <span className="material-symbols-outlined text-green-600 dark:text-green-400 text-2xl">check_circle</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">Deposit Confirmed</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {confirmMessage}
              </p>
              <button
                onClick={() => {
                  setShowConfirmModal(false);
                  setConfirmMessage('');
                  setTransactionId('');
                  setTransferAmount('');
                }}
                className="w-full h-12 px-6 rounded-lg bg-primary text-white font-bold text-sm hover:bg-primary/90 transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Withdrawal Result Modal */}
      {showWithdrawResultModal && (
        <div 
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          onClick={() => setShowWithdrawResultModal(false)}
        >
          <div 
            className="bg-white dark:bg-gray-900 rounded-xl p-6 max-w-sm w-full border border-gray-200 dark:border-gray-800 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-center space-y-4">
              <div className="mx-auto w-12 h-12 rounded-full bg-green-100 dark:bg-green-900/20 flex items-center justify-center">
                <span className="material-symbols-outlined text-green-600 dark:text-green-400 text-2xl">check_circle</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">Withdrawal Processed</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {withdrawSuccessMessage}
              </p>
              <button
                onClick={() => {
                  setShowWithdrawResultModal(false);
                  setWithdrawSuccessMessage('');
                  setWithdrawAmount('');
                  setWithdrawDestination('');
                  setWithdrawAsset('QUBIC');
                }}
                className="w-full h-12 px-6 rounded-lg bg-primary text-white font-bold text-sm hover:bg-primary/90 transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WalletPage;
