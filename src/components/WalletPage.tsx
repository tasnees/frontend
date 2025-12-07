import React, { useState } from 'react';
import { walletAPI } from '../services/api';

interface Asset {
  id: string;
  symbol: string;
  name: string;
  balance: string;
  value: string;
  change: string;
  icon: string;
}

interface Transaction {
  id: string;
  type: 'deposit' | 'withdrawal';
  asset: string;
  amount: string;
  status: 'completed' | 'pending' | 'failed';
  date: string;
  txHash?: string;
}

interface WalletPageProps {
  onNavigate?: (page: string) => void;
}

const WalletPage: React.FC<WalletPageProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState<'deposit' | 'withdraw'>('deposit');
  const [amount, setAmount] = useState<string>('');
  const [destination, setDestination] = useState<string>('');
  const [depositAddress] = useState<string>('UXUFAQMCXZPZBCZVXVDCVLBPSZWAMLZHMAVYMYZBWGZJJKIQPDYBFUFAEPHM');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [success, setSuccess] = useState<string>('');
  
  // Deposit modal states
  const [showDepositModal, setShowDepositModal] = useState<boolean>(false);
  const [transactionId, setTransactionId] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [depositId, setDepositId] = useState<string>('');
  const [depositInstructions, setDepositInstructions] = useState<string>('');
  const [isInitializing, setIsInitializing] = useState<boolean>(false);
  const [depositAmount, setDepositAmount] = useState<string>('');
  const [isConfirming, setIsConfirming] = useState<boolean>(false);

  const handleWithdraw = async () => {
    if (!destination || !amount) {
      setError('Please fill in all fields');
      return;
    }

    setIsLoading(true);
    setError('');
    setSuccess('');

    try {
      const amountNum = parseFloat(amount);
      await walletAPI.withdraw(destination, amountNum);
      setSuccess('Withdrawal request submitted successfully!');
      setAmount('');
      setDestination('');
    } catch (err: any) {
      setError(err.message || 'Withdrawal failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleInitializeDeposit = async () => {
    setIsInitializing(true);
    setError('');
    setSuccess('');

    try {
      const token = localStorage.getItem('access_token');
      const response = await fetch('http://172.105.43.228:8001/wallet/deposit/init', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { 'Authorization': `Bearer ${token}` } : {})
        }
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();
      setDepositId(data.deposit_id);
      setDepositInstructions(data.instructions);
      setSuccess('Deposit initialized successfully!');
    } catch (err: any) {
      setError(err.message || 'Failed to initialize deposit. Please try again.');
    } finally {
      setIsInitializing(false);
    }
  };

  const handleConfirmTransaction = async () => {
    if (!transactionId || !depositAmount) {
      setError('Please enter both transaction ID and amount');
      return;
    }

    setIsConfirming(true);
    setError('');
    setSuccess('');

    try {
      const token = localStorage.getItem('access_token');
      const response = await fetch('http://172.105.43.228:8001/wallet/deposit/confirm', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { 'Authorization': `Bearer ${token}` } : {})
        },
        body: JSON.stringify({
          tx_hash: transactionId,
          amount: parseFloat(depositAmount)
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();
      setSuccess(data.message || 'Deposit confirmed successfully!');
      
      // Clear form fields after successful confirmation
      setTimeout(() => {
        setTransactionId('');
        setDepositAmount('');
      }, 2000);
    } catch (err: any) {
      setError(err.message || 'Failed to confirm deposit. Please try again.');
    } finally {
      setIsConfirming(false);
    }
  };

  const [assets] = useState<Asset[]>([
    {
      id: '1',
      symbol: 'QUBIC',
      name: 'Qubic',
      balance: '125,430.50',
      value: '$28,750.00',
      change: '+12.5%',
      icon: 'currency_bitcoin'
    },
    {
      id: '2',
      symbol: 'BTC',
      name: 'Bitcoin',
      balance: '0.5432',
      value: '$48,650.00',
      change: '+3.2%',
      icon: 'currency_bitcoin'
    },
    {
      id: '3',
      symbol: 'ETH',
      name: 'Ethereum',
      balance: '12.8',
      value: '$24,320.00',
      change: '-1.8%',
      icon: 'currency_exchange'
    },
  ]);

  const totalValue = assets.reduce((sum, asset) => {
    const value = parseFloat(asset.value.replace(/[$,]/g, ''));
    return sum + value;
  }, 0);

  return (
    <div className="flex h-screen w-full bg-gradient-to-br from-[#0a0e1a] via-[#111827] to-[#0f1419] text-white overflow-hidden">
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="relative bg-gradient-to-r from-primary/20 via-accent-cyan/10 to-primary/20 border-b border-white/10 backdrop-blur-xl">
          <div className="flex items-center justify-between px-8 py-4">
            <div>
              <h1 className="text-lg font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                Wallet Management
              </h1>
              <p className="text-xs text-gray-400 mt-1">Manage your cryptocurrency assets</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="px-4 py-2 rounded-lg bg-white/5 border border-white/10">
                <p className="text-xs text-gray-400">Total Portfolio Value</p>
                <p className="text-xl font-bold text-white">${totalValue.toLocaleString()}</p>
              </div>
              <button 
                onClick={() => setShowDepositModal(true)}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-accent-cyan to-primary text-white font-semibold hover:shadow-lg hover:shadow-primary/30 transition-all duration-200"
              >
                <span className="material-symbols-outlined text-lg">add_circle</span>
                <span className="text-sm">Add Money</span>
              </button>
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
            {(['deposit', 'withdraw'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => {
                  setActiveTab(tab);
                  setError('');
                  setSuccess('');
                }}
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
          <div className="max-w-4xl mx-auto">
            {/* Error/Success Messages */}
            {error && (
              <div className="mb-6 p-4 rounded-lg bg-red-500/10 border border-red-500/20">
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-red-400 text-xl">error</span>
                  <p className="text-sm text-red-400">{error}</p>
                </div>
              </div>
            )}

            {success && (
              <div className="mb-6 p-4 rounded-lg bg-green-500/10 border border-green-500/20">
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-green-400 text-xl">check_circle</span>
                  <p className="text-sm text-green-400">{success}</p>
                </div>
              </div>
            )}

            {activeTab === 'deposit' && (
              <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-6">
                <h2 className="text-lg font-bold text-white mb-6">Deposit QUBIC</h2>
                
                <div className="space-y-4">
                  <div className="p-4 rounded-lg bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border border-blue-500/20">
                    <p className="text-xs font-semibold text-blue-400 uppercase tracking-wider mb-2">Deposit Address</p>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-mono text-white flex-1 break-all">
                        {depositAddress || 'Loading...'}
                      </p>
                      <button 
                        onClick={() => {
                          navigator.clipboard.writeText(depositAddress);
                          setSuccess('Address copied to clipboard!');
                          setTimeout(() => setSuccess(''), 3000);
                        }}
                        className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
                      >
                        <span className="material-symbols-outlined text-accent-cyan text-lg">content_copy</span>
                      </button>
                    </div>
                  </div>

                  <div className="p-6 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
                    <img 
                      src="/src/components/image.png" 
                      alt="Deposit Address QR Code" 
                      className="size-48 rounded-lg"
                    />
                  </div>

                  <div className="p-4 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
                    <div className="flex items-start gap-3">
                      <span className="material-symbols-outlined text-yellow-400 text-xl">warning</span>
                      <div>
                        <p className="text-sm font-semibold text-yellow-400 mb-1">Important</p>
                        <p className="text-xs text-gray-300">Only send QUBIC to this address. Sending other assets may result in permanent loss.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'withdraw' && (
              <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-6">
                <h2 className="text-lg font-bold text-white mb-6">Withdraw QUBIC</h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-semibold text-gray-400 mb-2 block">Destination Address</label>
                    <input
                      type="text"
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      placeholder="Enter QUBIC wallet address"
                      className="w-full bg-white/5 border border-white/10 rounded-lg py-3 px-4 text-white placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all duration-200"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-gray-400 mb-2 block">Amount</label>
                    <div className="relative">
                      <input
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="0.00"
                        className="w-full bg-white/5 border border-white/10 rounded-lg py-3 px-4 pr-20 text-white placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all duration-200"
                      />
                      <button 
                        onClick={() => setAmount('125430.50')}
                        className="absolute right-2 top-1/2 -translate-y-1/2 px-3 py-1 rounded-md bg-white/10 hover:bg-white/20 text-xs font-semibold text-accent-cyan transition-colors"
                      >
                        MAX
                      </button>
                    </div>
                    <p className="text-xs text-gray-400 mt-1">Available: 125,430.50 QUBIC</p>
                  </div>

                  <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="text-gray-400">Network Fee</span>
                      <span className="text-white font-semibold">~0.001 QUBIC</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-400">You'll Receive</span>
                      <span className="text-white font-semibold">{amount || '0.00'} QUBIC</span>
                    </div>
                  </div>

                  <button 
                    onClick={handleWithdraw}
                    disabled={isLoading || !destination || !amount}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-accent-cyan to-primary text-white font-bold hover:shadow-lg hover:shadow-primary/30 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isLoading ? 'Processing...' : 'Withdraw QUBIC'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Deposit Modal */}
      {showDepositModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-gradient-to-br from-[#1a1f2e] to-[#0f1419] border border-white/10 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto scrollbar-hide shadow-2xl">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/10">
              <h2 className="text-xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                Initialize Deposit
              </h2>
              <button
                onClick={() => {
                  setShowDepositModal(false);
                  setDepositId('');
                  setDepositInstructions('');
                  setTransactionId('');
                  setDescription('');
                  setError('');
                  setSuccess('');
                }}
                className="text-gray-400 hover:text-white transition-colors p-1 hover:bg-white/10 rounded-lg"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-6">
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

              {/* Form Fields */}
              <div className="space-y-4">
                {/* Instructions */}
                <div className="p-4 rounded-lg bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border border-blue-500/20">
                  <div className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-blue-400 text-xl">info</span>
                    <div>
                      <p className="text-sm font-semibold text-blue-400 mb-2">How to Add Money</p>
                      <p className="text-sm text-gray-200 leading-relaxed">
                        Send the amount you want to invest to the wallet address below. After sending, click "Initialize Deposit" to track your transaction.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Deposit Address */}
                <div>
                  <label className="text-sm font-semibold text-gray-400 mb-2 block">Deposit Address</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={depositAddress}
                      readOnly
                      className="flex-1 bg-white/5 border border-white/10 rounded-lg py-3 px-4 text-white text-sm font-mono focus:outline-none"
                    />
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(depositAddress);
                        setSuccess('Address copied to clipboard!');
                        setTimeout(() => setSuccess(''), 3000);
                      }}
                      className="p-3 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
                    >
                      <span className="material-symbols-outlined text-accent-cyan text-lg">content_copy</span>
                    </button>
                  </div>
                </div>

                <button
                  onClick={handleInitializeDeposit}
                  disabled={isInitializing}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-accent-cyan to-primary text-white font-bold hover:shadow-lg hover:shadow-primary/30 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isInitializing ? 'Initializing...' : 'Initialize Deposit'}
                </button>

                {/* Payment Link Message */}
                <div className="p-4 rounded-lg bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/20">
                  <div className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-purple-400 text-xl">link</span>
                    <div>
                      <p className="text-sm text-gray-200 leading-relaxed">
                        Perform transaction at{' '}
                        <a 
                          href="https://wallet.qubic.org/payment" 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-accent-cyan hover:text-white underline transition-colors"
                        >
                          https://wallet.qubic.org/payment
                        </a>
                      </p>
                    </div>
                  </div>
                </div>

                {/* Transaction ID */}
                <div>
                  <label className="text-sm font-semibold text-gray-400 mb-2 block">
                    Transaction ID <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    value={transactionId}
                    onChange={(e) => setTransactionId(e.target.value)}
                    placeholder="Enter transaction hash"
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-lg py-3 px-4 text-white placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all duration-200"
                  />
                </div>

                {/* Amount */}
                <div>
                  <label className="text-sm font-semibold text-gray-400 mb-2 block">
                    Amount (QUBIC) <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="number"
                    value={depositAmount}
                    onChange={(e) => setDepositAmount(e.target.value)}
                    placeholder="Enter amount in QUBIC"
                    step="0.01"
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-lg py-3 px-4 text-white placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all duration-200"
                  />
                </div>

                {/* Confirm Transaction Button */}
                <button
                  onClick={handleConfirmTransaction}
                  disabled={isConfirming || !transactionId || !depositAmount}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold hover:shadow-lg hover:shadow-green-500/30 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isConfirming ? 'Confirming...' : 'Confirm Transaction'}
                </button>
              </div>

              {/* Deposit ID Display */}
              {depositId && (
                <div className="space-y-4 pt-4 border-t border-white/10">
                  <div className="p-4 rounded-lg bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-500/20">
                    <p className="text-xs font-semibold text-green-400 uppercase tracking-wider mb-2">Deposit ID</p>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-mono text-white flex-1 break-all">{depositId}</p>
                      <button
                        onClick={() => {
                          navigator.clipboard.writeText(depositId);
                          setSuccess('Deposit ID copied to clipboard!');
                          setTimeout(() => setSuccess(''), 3000);
                        }}
                        className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
                      >
                        <span className="material-symbols-outlined text-accent-cyan text-lg">content_copy</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WalletPage;
