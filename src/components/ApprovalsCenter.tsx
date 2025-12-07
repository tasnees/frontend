import React, { useState } from 'react';

interface Approval {
  id: string;
  type: 'trade' | 'withdrawal' | 'strategy';
  title: string;
  description: string;
  amount?: string;
  asset?: string;
  risk: 'low' | 'medium' | 'high';
  confidence: number;
  timestamp: string;
  status: 'pending' | 'approved' | 'rejected';
  details?: {
    estimatedValue?: string;
    fees?: string;
    impact?: string;
  };
}

interface ApprovalsCenterProps {
  onNavigate?: (page: string) => void;
}

const ApprovalsCenter: React.FC<ApprovalsCenterProps> = ({ onNavigate }) => {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('pending');
  const [selectedApproval, setSelectedApproval] = useState<Approval | null>(null);
  const [isPanelOpen, setIsPanelOpen] = useState<boolean>(false);

  const [approvals] = useState<Approval[]>([
    {
      id: '1',
      type: 'trade',
      title: 'Buy 1500 QUBIC',
      description: 'AI recommends buying QUBIC based on bullish market signals',
      amount: '1500',
      asset: 'QUBIC',
      risk: 'low',
      confidence: 92,
      timestamp: '2024-07-28 14:30',
      status: 'pending',
      details: {
        estimatedValue: '$3,450.75',
        fees: '$2.15',
        impact: 'Minimal market impact expected'
      }
    },
    {
      id: '2',
      type: 'withdrawal',
      title: 'Withdraw 0.5 BTC',
      description: 'Withdrawal request to external wallet',
      amount: '0.5',
      asset: 'BTC',
      risk: 'medium',
      confidence: 85,
      timestamp: '2024-07-28 12:15',
      status: 'pending',
      details: {
        estimatedValue: '$44,500.00',
        fees: '$15.50',
      }
    },
    {
      id: '3',
      type: 'strategy',
      title: 'Portfolio Rebalancing',
      description: 'Rebalance portfolio to maintain 60/40 crypto/stablecoin ratio',
      risk: 'low',
      confidence: 88,
      timestamp: '2024-07-28 10:00',
      status: 'pending',
      details: {
        impact: 'Low risk diversification strategy'
      }
    },
    {
      id: '4',
      type: 'trade',
      title: 'Sell 2 ETH',
      description: 'Take profit on Ethereum position',
      amount: '2',
      asset: 'ETH',
      risk: 'low',
      confidence: 95,
      timestamp: '2024-07-27 16:45',
      status: 'approved',
      details: {
        estimatedValue: '$4,800.00',
        fees: '$3.20',
      }
    },
  ]);

  const filteredApprovals = approvals.filter(approval => 
    selectedFilter === 'all' || approval.status === selectedFilter
  );

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'low':
        return 'bg-green-500/20 text-green-400 border-green-500/20';
      case 'medium':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/20';
      case 'high':
        return 'bg-red-500/20 text-red-400 border-red-500/20';
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/20';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'trade':
        return 'shopping_cart';
      case 'withdrawal':
        return 'account_balance_wallet';
      case 'strategy':
        return 'psychology';
      default:
        return 'task';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'trade':
        return 'text-blue-400';
      case 'withdrawal':
        return 'text-purple-400';
      case 'strategy':
        return 'text-accent-cyan';
      default:
        return 'text-gray-400';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-500/20 text-yellow-400';
      case 'approved':
        return 'bg-green-500/20 text-green-400';
      case 'rejected':
        return 'bg-red-500/20 text-red-400';
      default:
        return 'bg-gray-500/20 text-gray-400';
    }
  };

  return (
    <div className="flex h-screen w-full bg-gradient-to-br from-[#0a0e1a] via-[#111827] to-[#0f1419] text-white overflow-hidden">
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="relative bg-gradient-to-r from-primary/20 via-accent-cyan/10 to-primary/20 border-b border-white/10 backdrop-blur-xl">
          <div className="flex items-center justify-between px-8 py-4">
            <div className="flex items-center gap-6">
              <div>
                <h1 className="text-lg font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                  Approvals Center
                </h1>
                <div className="flex items-center gap-4 text-xs mt-1">
                  <span className="text-gray-400">{filteredApprovals.length} approvals</span>
                  <span className="text-gray-400">|</span>
                  <span className="text-yellow-400">{approvals.filter(a => a.status === 'pending').length} pending</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div
                className="bg-center bg-no-repeat aspect-square bg-cover rounded-lg size-10 ring-2 ring-primary/50 cursor-pointer hover:ring-primary transition-all duration-200"
                style={{
                  backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBx-V6zhOrDRyn_nxKSuvaiHz--YCNmdJNgL-JMuZAD7fHbBA_WBkfu3ZeZMSOdp0xckVE2-CbvZ3OZOXxkmv5rtzGZPz9_Kbfx2DtFM1AuZBgRaTTVWnr59cFSWFGJprKJI-uqU5gYoCNjqUzPQWLaKsyElScOm6sJH5eW1CPAg8mXNoHO7W0GeFvWUG8GQXZGIwWGRO6lwyeVRg1OlIWK1_D4gUGzP2CASxqH82nX3nHlirossJQ83h8pNsymE_mUJtDvivATBtUj")'
                }}
              />
            </div>
          </div>

          {/* Filter Pills */}
          <div className="px-8 pb-3 flex items-center gap-3">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider shrink-0">Filter:</span>
            {(['all', 'pending', 'approved', 'rejected'] as const).map((filter) => (
              <button
                key={filter}
                onClick={() => setSelectedFilter(filter)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 shrink-0 ${
                  selectedFilter === filter
                    ? 'bg-gradient-to-r from-accent-cyan to-primary text-white shadow-lg shadow-accent-cyan/20'
                    : 'bg-white/5 text-gray-300 hover:bg-white/10 border border-white/10'
                }`}
              >
                {filter.charAt(0).toUpperCase() + filter.slice(1)}
              </button>
            ))}
          </div>
        </header>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-8 py-6 scrollbar-hide">
          <div className="max-w-5xl mx-auto space-y-4">
            {filteredApprovals.map((approval) => (
              <div
                key={approval.id}
                onClick={() => {
                  setSelectedApproval(approval);
                  setIsPanelOpen(true);
                }}
                className="p-6 rounded-xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-accent-cyan/50 hover:bg-white/10 transition-all duration-200 cursor-pointer group"
              >
                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div className={`flex items-center justify-center size-14 rounded-xl bg-white/5 ${getTypeColor(approval.type)} shrink-0`}>
                    <span className="material-symbols-outlined text-2xl">{getTypeIcon(approval.type)}</span>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="text-base font-bold text-white group-hover:text-accent-cyan transition-colors">
                          {approval.title}
                        </h3>
                        <p className="text-sm text-gray-400 mt-1">{approval.description}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(approval.status)}`}>
                        {approval.status.charAt(0).toUpperCase() + approval.status.slice(1)}
                      </span>
                    </div>

                    {/* Details */}
                    <div className="flex items-center gap-6 mt-4">
                      {approval.amount && (
                        <div className="flex items-center gap-2">
                          <span className="material-symbols-outlined text-gray-400 text-sm">payments</span>
                          <span className="text-sm text-gray-300">{approval.amount} {approval.asset}</span>
                        </div>
                      )}
                      <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-gray-400 text-sm">schedule</span>
                        <span className="text-sm text-gray-300">{approval.timestamp}</span>
                      </div>
                      <div className={`px-3 py-1 rounded-full text-xs font-semibold border ${getRiskColor(approval.risk)}`}>
                        {approval.risk.toUpperCase()} RISK
                      </div>
                      <div className="px-3 py-1 rounded-full bg-white/10 text-xs font-semibold text-gray-300">
                        {approval.confidence}% Confidence
                      </div>
                    </div>
                  </div>

                  {/* Arrow */}
                  <span className="material-symbols-outlined text-gray-400 group-hover:text-accent-cyan transition-colors">
                    chevron_right
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Right Panel */}
      {isPanelOpen && selectedApproval && (
        <aside className="w-96 bg-white/5 backdrop-blur-xl border-l border-white/10 flex flex-col overflow-hidden animate-slideInRight">
          {/* Panel Header */}
          <div className="flex items-center justify-between p-6 border-b border-white/10">
            <h3 className="text-lg font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Approval Details
            </h3>
            <button
              onClick={() => setIsPanelOpen(false)}
              className="text-gray-400 hover:text-white transition-colors p-1 hover:bg-white/10 rounded-lg"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>

          {/* Panel Content */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide">
            {/* Approval Header */}
            <div className="p-4 rounded-xl bg-gradient-to-br from-primary/20 to-accent-cyan/10 border border-primary/30">
              <div className={`flex items-center justify-center size-16 rounded-xl bg-white/10 ${getTypeColor(selectedApproval.type)} mx-auto mb-4`}>
                <span className="material-symbols-outlined text-3xl">{getTypeIcon(selectedApproval.type)}</span>
              </div>
              <h4 className="text-base font-bold text-white text-center mb-2">{selectedApproval.title}</h4>
              <p className="text-sm text-gray-300 text-center">{selectedApproval.description}</p>
            </div>

            {/* Details */}
            <div className="space-y-4">
              <div className="p-4 rounded-lg bg-white/5">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Status</p>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(selectedApproval.status)}`}>
                  {selectedApproval.status.charAt(0).toUpperCase() + selectedApproval.status.slice(1)}
                </span>
              </div>

              <div className="p-4 rounded-lg bg-white/5">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Risk Level</p>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getRiskColor(selectedApproval.risk)}`}>
                  {selectedApproval.risk.toUpperCase()} RISK
                </span>
              </div>

              <div className="p-4 rounded-lg bg-white/5">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">AI Confidence</p>
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-accent-cyan to-primary rounded-full"
                      style={{ width: `${selectedApproval.confidence}%` }}
                    />
                  </div>
                  <span className="text-sm font-bold text-white">{selectedApproval.confidence}%</span>
                </div>
              </div>

              {selectedApproval.details && (
                <>
                  {selectedApproval.details.estimatedValue && (
                    <div className="p-4 rounded-lg bg-white/5">
                      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Estimated Value</p>
                      <p className="text-sm text-white">{selectedApproval.details.estimatedValue}</p>
                    </div>
                  )}
                  {selectedApproval.details.fees && (
                    <div className="p-4 rounded-lg bg-white/5">
                      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Fees</p>
                      <p className="text-sm text-white">{selectedApproval.details.fees}</p>
                    </div>
                  )}
                  {selectedApproval.details.impact && (
                    <div className="p-4 rounded-lg bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border border-blue-500/20">
                      <p className="text-xs font-semibold text-blue-400 uppercase tracking-wider mb-2">Impact Analysis</p>
                      <p className="text-sm text-gray-200">{selectedApproval.details.impact}</p>
                    </div>
                  )}
                </>
              )}

              <div className="p-4 rounded-lg bg-white/5">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Timestamp</p>
                <p className="text-sm text-white">{selectedApproval.timestamp}</p>
              </div>
            </div>
          </div>

          {/* Panel Footer */}
          {selectedApproval.status === 'pending' && (
            <div className="p-6 border-t border-white/10 bg-gradient-to-t from-black/20 to-transparent">
              <div className="flex gap-3">
                <button className="flex-1 text-center font-bold py-3 px-4 rounded-xl bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-400 transition-all duration-200">
                  Reject
                </button>
                <button className="flex-1 text-center font-bold py-3 px-4 rounded-xl bg-gradient-to-r from-accent-cyan to-primary text-white hover:shadow-lg hover:shadow-primary/30 transition-all duration-200">
                  Approve
                </button>
              </div>
            </div>
          )}
        </aside>
      )}
    </div>
  );
};

export default ApprovalsCenter;
