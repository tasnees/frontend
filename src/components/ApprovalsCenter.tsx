import React, { useState } from 'react';

// Types
interface Approval {
  id: string;
  type: 'withdrawal' | 'transfer' | 'strategy-change';
  title: string;
  description: string;
  riskLevel: 'low' | 'medium' | 'high';
  riskPercentage: number;
  reason: string;
  isExpanded?: boolean;
  details?: ApprovalDetails;
}

interface ApprovalDetails {
  signatures: Signature[];
  signaturesRequired: string;
  blockchain: {
    from: string;
    to: string;
  };
  rationale: string;
  gasFee: {
    eth: string;
    usd: string;
  };
  portfolioImpact: {
    decrease: { asset: string; percentage: number };
    increase: { asset: string; percentage: number };
  };
}

interface Signature {
  name: string;
  avatar: string;
  status: 'approved' | 'pending';
}

type FilterType = 'all' | 'withdrawal' | 'transfer' | 'strategy-change' | 'high-risk';

const ApprovalsCenter: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedFilter, setSelectedFilter] = useState<FilterType>('all');
  const [approvals, setApprovals] = useState<Approval[]>([
    {
      id: '1',
      type: 'withdrawal',
      title: 'Withdrawal',
      description: 'Withdraw 15.75 QBC to 0x123...abc',
      riskLevel: 'high',
      riskPercentage: 90,
      reason: 'AI recommends for portfolio rebalancing.',
      isExpanded: true,
      details: {
        signatures: [
          { name: 'You', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDsKO5vlN0c4Q27rr8gHMwyyRaWn5PLsj4KqzKmwEArIdDXW7lpjtrmLUlCUm8ymelsaqm3lSEAEAMMx9RLetgsf_-JUG15oH0Z_Ag2ZaTThYAAg3XTZ0RuxBlEbnJDKqhY2berSVCH45h4Mdy6yXy0vW2PforvUQuidK1Dm0NQnGDelC6QlbEVKyE2ZmgdNRVZwQkd47C9i8kKaDv_Amfz193nD2QnH5QhCtAl3Hz4rkSaIp7t9LexWlpcLAw-AAdvVIY-vJzRIiLd', status: 'approved' },
          { name: 'Agent B', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBNIqQt5S0lClGFMU84b5cMTx0GXQcRz5L2-9BUXcY_zHc80TWQ-rcuTn-xJ4h94eB2PDZKpBBCiQvKKaG6vfNoeiWN3KfnoPrGpwZh6156quKRBL-HybKCgzc2oGMP7Qc6UDnLcA8KdBflQ-E0jOqMAcloUqeBTSMRRJusWW-wre60_fukMPjdMO0o31HjzDZDsAysFT6RkfoTecjnbF1BBwJ4Do8nsiLse7pnlyetXR5HgZNDqvpSFqZA-FJWF9lQ8AtHzxAtuWwf', status: 'approved' },
          { name: 'Agent C', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBRBMP0mnPT7E8qQY7YelBy4tnt0gj9cEwCADrsaIynDn_3lIhUGXxPLykdjjc80H18hqgvQIw-z7OIhkhgBH4Dw8wACDfX0xS1CMV8X6dL1QQ-uPbwUD-kLLu5NcDiXB-0VpM9cfEMs840qHTRxCL0UPDVBuGuVRkTjT3wIxmBqtBWCA4_R3T9h3kUVjuTpvfRqYWz5jD4v4KLfx7d6F43Ozv0rEtLbuIuItSY5HJoeustUS5q2EzkbM2MVAoSlhr5j34C89OyMgoX', status: 'pending' },
        ],
        signaturesRequired: '2 of 3',
        blockchain: {
          from: 'Your Wallet',
          to: '0x123...abc',
        },
        rationale: "This withdrawal is part of a strategic rebalancing to reduce exposure to QBC volatility and increase stablecoin holdings. The target address is a verified cold storage wallet, minimizing risk. Proceeding will align the portfolio with the 'Capital Preservation' strategy objective.",
        gasFee: {
          eth: '0.005',
          usd: '$9.50',
        },
        portfolioImpact: {
          decrease: { asset: 'QBC', percentage: 2 },
          increase: { asset: 'USDC', percentage: 1.5 },
        },
      },
    },
    {
      id: '2',
      type: 'strategy-change',
      title: 'Strategy Change',
      description: 'Shift 5% from QBC to ETH',
      riskLevel: 'medium',
      riskPercentage: 60,
      reason: 'AI suggests diversifying to capture market upside.',
      isExpanded: false,
    },
    {
      id: '3',
      type: 'transfer',
      title: 'Transfer',
      description: 'Transfer 100 QBC to Treasury',
      riskLevel: 'low',
      riskPercentage: 25,
      reason: 'Routine internal treasury management.',
      isExpanded: false,
    },
  ]);

  const getRiskColor = (level: string): string => {
    switch (level) {
      case 'high':
        return 'bg-danger';
      case 'medium':
        return 'bg-warning';
      case 'low':
        return 'bg-success';
      default:
        return 'bg-slate-700';
    }
  };

  const getTypeIcon = (type: string): { icon: string; color: string } => {
    switch (type) {
      case 'withdrawal':
        return { icon: 'north_east', color: 'text-primary' };
      case 'strategy-change':
        return { icon: 'swap_horiz', color: 'text-warning' };
      case 'transfer':
        return { icon: 'sync_alt', color: 'text-success' };
      default:
        return { icon: 'north_east', color: 'text-primary' };
    }
  };

  const toggleExpand = (id: string) => {
    setApprovals(
      approvals.map((approval) =>
        approval.id === id ? { ...approval, isExpanded: !approval.isExpanded } : approval
      )
    );
  };

  const handleApprove = (id: string) => {
    console.log('Approving:', id);
    // Implement approval logic
  };

  const handleReject = (id: string) => {
    console.log('Rejecting:', id);
    // Implement rejection logic
  };

  const handleModify = (id: string) => {
    console.log('Requesting modification:', id);
    // Implement modify request logic
  };

  const getFilteredApprovals = (): Approval[] => {
    let filtered = approvals;

    if (selectedFilter === 'high-risk') {
      filtered = filtered.filter((a) => a.riskLevel === 'high');
    } else if (selectedFilter !== 'all') {
      filtered = filtered.filter((a) => a.type === selectedFilter);
    }

    if (searchQuery) {
      filtered = filtered.filter(
        (a) =>
          a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          a.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filtered;
  };

  return (
    <div className="relative flex min-h-screen w-full">
      {/* Sidebar */}
      <aside className="flex flex-col w-64 bg-[#111318] border-r border-slate-800 p-4 shrink-0">
        <div className="flex flex-col gap-4 mb-8">
          <div className="flex items-center gap-3">
            <div
              className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10"
              style={{
                backgroundImage:
                  'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAbKKS6CAM2zedYeRdW79OHxPDhZsyGBgmz8pmsl40vvP9c1bg0xWGa6KSCLZ3onx5oKKiabCSUaYtFDUNfnHCcOit2PXeQQcRTLZNsBLYp0Yga_AydlRWjebpJHZxyaJsLJ4LiLsItnLbAPlQKIEFa2VTU_g9Z5XJNgFlZRScib8d132o1fUcLQxS1Fn9w_2Y6-C0UaWvlRNqnwCEJ1nZgSeV5CXj9icHp0PD9iJLzG1H_p0V87M4bpQaDf6RBC7CHF2w0wvbCrVLs")',
              }}
            />
            <div className="flex flex-col">
              <h1 className="text-white text-base font-medium leading-normal">Qubic Coin</h1>
              <p className="text-slate-400 text-sm font-normal leading-normal">AI Finance</p>
            </div>
          </div>
        </div>
        <nav className="flex flex-col gap-2 flex-grow">
          <a className="flex items-center gap-3 px-3 py-2 text-slate-300 hover:bg-slate-800 hover:text-white rounded-lg">
            <span className="material-symbols-outlined">dashboard</span>
            <p className="text-sm font-medium leading-normal">Dashboard</p>
          </a>
          <a className="flex items-center gap-3 px-3 py-2 text-slate-300 hover:bg-slate-800 hover:text-white rounded-lg">
            <span className="material-symbols-outlined">account_balance_wallet</span>
            <p className="text-sm font-medium leading-normal">Portfolio</p>
          </a>
          <a className="flex items-center gap-3 px-3 py-2 rounded-lg bg-primary text-white">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
              thumb_up
            </span>
            <p className="text-sm font-medium leading-normal">Approvals</p>
          </a>
          <a className="flex items-center gap-3 px-3 py-2 text-slate-300 hover:bg-slate-800 hover:text-white rounded-lg">
            <span className="material-symbols-outlined">groups</span>
            <p className="text-sm font-medium leading-normal">Agents</p>
          </a>
          <a className="flex items-center gap-3 px-3 py-2 text-slate-300 hover:bg-slate-800 hover:text-white rounded-lg">
            <span className="material-symbols-outlined">settings</span>
            <p className="text-sm font-medium leading-normal">Settings</p>
          </a>
        </nav>
        <div className="flex flex-col gap-1">
          <a className="flex items-center gap-3 px-3 py-2 text-slate-300 hover:bg-slate-800 hover:text-white rounded-lg">
            <span className="material-symbols-outlined">help</span>
            <p className="text-sm font-medium leading-normal">Help</p>
          </a>
          <a className="flex items-center gap-3 px-3 py-2 text-slate-300 hover:bg-slate-800 hover:text-white rounded-lg">
            <span className="material-symbols-outlined">logout</span>
            <p className="text-sm font-medium leading-normal">Logout</p>
          </a>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        {/* Header */}
        <header className="flex items-center justify-between whitespace-nowrap border-b border-slate-800 px-10 py-3 bg-[#111318]/80 backdrop-blur-sm sticky top-0 z-10">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-4 text-white">
              <div className="size-4 text-primary">
                <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M44 11.2727C44 14.0109 39.8386 16.3957 33.69 17.6364C39.8386 18.877 44 21.2618 44 24C44 26.7382 39.8386 29.123 33.69 30.3636C39.8386 31.6043 44 33.9891 44 36.7273C44 40.7439 35.0457 44 24 44C12.9543 44 4 40.7439 4 36.7273C4 33.9891 8.16144 31.6043 14.31 30.3636C8.16144 29.123 4 26.7382 4 24C4 21.2618 8.16144 18.877 14.31 17.6364C8.16144 16.3957 4 14.0109 4 11.2727C4 7.25611 12.9543 4 24 4C35.0457 4 44 7.25611 44 11.2727Z"
                    fill="currentColor"
                  />
                </svg>
              </div>
              <h2 className="text-white text-lg font-bold leading-tight tracking-[-0.015em]">
                Approvals Center
              </h2>
            </div>
            <label className="hidden lg:flex flex-col min-w-40 !h-10 max-w-64">
              <div className="flex w-full flex-1 items-stretch rounded-lg h-full">
                <div className="text-slate-400 flex border-none bg-slate-800 items-center justify-center pl-4 rounded-l-lg border-r-0">
                  <span className="material-symbols-outlined text-base">search</span>
                </div>
                <input
                  className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-0 border-none bg-slate-800 focus:border-none h-full placeholder:text-slate-400 px-4 rounded-l-none border-l-0 pl-2 text-sm font-normal leading-normal"
                  placeholder="Search approvals..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </label>
          </div>
          <div className="flex flex-1 justify-end gap-4 items-center">
            <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-primary/90">
              <span className="truncate">Bulk Actions</span>
            </button>
            <button className="flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 bg-slate-800 text-white gap-2 text-sm font-bold leading-normal tracking-[0.015em] min-w-0 px-2.5 hover:bg-slate-700">
              <span className="material-symbols-outlined text-xl">notifications</span>
            </button>
            <div
              className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10"
              style={{
                backgroundImage:
                  'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCHERKa13YJ8xsKfmF6bSZbPQdEOPIeeHO_7RIx6l21m9yMt_muZDN1Wiit_aw8yyPIbLLp_va3hS_fAoRjh8DbIoZnkww-51a69mVEMB-P2-mORB5fL3nenmpAbtazROuqEk3rOCQtnMYMypTXmcv4nEvz4FCaIwVD9_CVYsJuQXyhH3xCOgUFgBIsexTLMIEKPMeJHabbcRoCeCh5OQAfiHWZcyGxRYUO95XTfp0qJIYTDBQxtJtiDporMNNh06ehXy6F22BiN54L")',
              }}
            />
          </div>
        </header>

        <div className="flex-1 p-6 lg:p-10">
          {/* Page Heading */}
          <div className="flex flex-wrap justify-between gap-3 mb-6">
            <div className="flex min-w-72 flex-col gap-2">
              <p className="text-white text-4xl font-black leading-tight tracking-[-0.033em]">
                Approvals Center
              </p>
              <p className="text-slate-400 text-base font-normal leading-normal">
                Review and manage sensitive operations triggered by your AI agents.
              </p>
            </div>
          </div>

          {/* Filters */}
          <div className="flex gap-3 mb-6 overflow-x-auto pb-2">
            <button
              onClick={() => setSelectedFilter('all')}
              className={`flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-lg px-3 ${
                selectedFilter === 'all'
                  ? 'bg-slate-800 text-white ring-2 ring-primary pl-3 pr-2'
                  : 'bg-slate-800 hover:bg-slate-700 text-white'
              }`}
            >
              <p className="text-sm font-medium leading-normal">All</p>
              {selectedFilter === 'all' && (
                <span className="text-sm font-bold bg-primary rounded-full px-1.5 py-0.5">
                  {approvals.length}
                </span>
              )}
            </button>
            <button
              onClick={() => setSelectedFilter('withdrawal')}
              className={`flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-slate-800 px-3 hover:bg-slate-700 text-white ${
                selectedFilter === 'withdrawal' ? 'ring-2 ring-primary' : ''
              }`}
            >
              <p className="text-sm font-medium leading-normal">Withdrawal</p>
            </button>
            <button
              onClick={() => setSelectedFilter('transfer')}
              className={`flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-slate-800 px-3 hover:bg-slate-700 text-white ${
                selectedFilter === 'transfer' ? 'ring-2 ring-primary' : ''
              }`}
            >
              <p className="text-sm font-medium leading-normal">Transfer</p>
            </button>
            <button
              onClick={() => setSelectedFilter('strategy-change')}
              className={`flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-slate-800 px-3 hover:bg-slate-700 text-white ${
                selectedFilter === 'strategy-change' ? 'ring-2 ring-primary' : ''
              }`}
            >
              <p className="text-sm font-medium leading-normal">Strategy Change</p>
            </button>
            <button
              onClick={() => setSelectedFilter('high-risk')}
              className={`flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-lg px-3 ${
                selectedFilter === 'high-risk'
                  ? 'bg-danger/30 text-danger ring-2 ring-danger'
                  : 'bg-danger/20 hover:bg-danger/30 text-danger'
              }`}
            >
              <p className="text-sm font-medium leading-normal">High Risk</p>
            </button>
          </div>

          {/* Approvals List */}
          <div className="flex flex-col gap-4">
            {getFilteredApprovals().map((approval) => {
              const typeInfo = getTypeIcon(approval.type);
              return (
                <div
                  key={approval.id}
                  className="flex flex-col bg-[#1c1f27] border border-slate-800 rounded-xl overflow-hidden"
                >
                  {/* Approval Row */}
                  <div className="grid grid-cols-12 items-center gap-4 px-6 py-4">
                    <div className="col-span-12 md:col-span-3 flex items-center gap-3">
                      <span className={`material-symbols-outlined ${typeInfo.color} text-2xl`}>
                        {typeInfo.icon}
                      </span>
                      <div>
                        <p className="text-white font-semibold">{approval.title}</p>
                        <p className="text-slate-400 text-sm">{approval.description}</p>
                      </div>
                    </div>
                    <div className="col-span-6 md:col-span-3">
                      <div className="flex items-center gap-2">
                        <div className="w-full h-2 rounded-full bg-slate-700">
                          <div
                            className={`h-2 rounded-full ${getRiskColor(approval.riskLevel)}`}
                            style={{ width: `${approval.riskPercentage}%` }}
                          />
                        </div>
                        <p className="text-white font-bold text-sm capitalize">
                          {approval.riskLevel} Risk
                        </p>
                      </div>
                    </div>
                    <p className="col-span-6 md:col-span-4 text-slate-400 text-sm">
                      {approval.reason}
                    </p>
                    <div className="col-span-12 md:col-span-2 flex justify-end items-center gap-2">
                      <button
                        onClick={() => handleApprove(approval.id)}
                        className="flex-1 bg-success/20 text-success h-9 px-4 rounded-lg text-sm font-bold hover:bg-success/30"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => handleReject(approval.id)}
                        className="flex-1 bg-slate-700 text-white h-9 px-4 rounded-lg text-sm font-bold hover:bg-slate-600"
                      >
                        Reject
                      </button>
                      <button
                        onClick={() => toggleExpand(approval.id)}
                        className="p-2 rounded-lg hover:bg-slate-700 text-slate-400"
                      >
                        <span className="material-symbols-outlined">
                          {approval.isExpanded ? 'expand_less' : 'expand_more'}
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* Expanded Details */}
                  {approval.isExpanded && approval.details && (
                    <div className="bg-black/20 p-6 border-t border-slate-800">
                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Left Column */}
                        <div className="lg:col-span-2 flex flex-col gap-6">
                          {/* Signatures */}
                          <div>
                            <p className="text-white font-semibold mb-3">
                              Signatures Required: {approval.details.signaturesRequired}
                            </p>
                            <div className="flex items-center gap-4">
                              {approval.details.signatures.map((sig, idx) => (
                                <div
                                  key={idx}
                                  className={`flex items-center gap-2 ${
                                    sig.status === 'pending' ? 'opacity-50' : ''
                                  }`}
                                >
                                  <div className="relative">
                                    <div
                                      className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10"
                                      style={{ backgroundImage: `url("${sig.avatar}")` }}
                                    />
                                    <div className="absolute -bottom-1 -right-1 bg-slate-800 rounded-full p-0.5">
                                      <span
                                        className={`material-symbols-outlined text-base ${
                                          sig.status === 'approved' ? 'text-success' : 'text-warning'
                                        }`}
                                        style={sig.status === 'approved' ? { fontVariationSettings: "'FILL' 1" } : {}}
                                      >
                                        {sig.status === 'approved' ? 'check_circle' : 'hourglass_top'}
                                      </span>
                                    </div>
                                  </div>
                                  <p className={sig.status === 'approved' ? 'text-slate-300 text-sm' : 'text-slate-400 text-sm'}>
                                    {sig.name}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Blockchain Preview */}
                          <div>
                            <p className="text-white font-semibold mb-3">Blockchain Preview</p>
                            <div className="flex items-center justify-between bg-slate-900/50 p-4 rounded-lg">
                              <div className="flex items-center gap-2">
                                <span className="material-symbols-outlined text-primary">wallet</span>
                                <span className="text-slate-300 font-mono text-sm">
                                  {approval.details.blockchain.from}
                                </span>
                              </div>
                              <div className="flex-1 h-px bg-slate-700 mx-4 border-b-2 border-dotted border-slate-600" />
                              <div className="flex items-center gap-2">
                                <span className="material-symbols-outlined text-slate-400">
                                  arrow_forward
                                </span>
                                <span className="text-slate-300 font-mono text-sm">
                                  {approval.details.blockchain.to}
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* Agent's Rationale */}
                          <div>
                            <p className="text-white font-semibold mb-2">Agent's Rationale</p>
                            <p className="text-slate-400 text-sm leading-relaxed">
                              {approval.details.rationale}
                            </p>
                          </div>
                        </div>

                        {/* Right Column */}
                        <div className="flex flex-col gap-6">
                          {/* Gas Fee */}
                          <div className="bg-slate-900/50 p-4 rounded-lg">
                            <p className="text-slate-400 text-sm mb-1">Estimated Gas Fee</p>
                            <p className="text-white text-2xl font-bold">
                              {approval.details.gasFee.eth} ETH{' '}
                              <span className="text-slate-400 text-lg font-medium">
                                ({approval.details.gasFee.usd})
                              </span>
                            </p>
                          </div>

                          {/* Portfolio Impact */}
                          <div className="bg-slate-900/50 p-4 rounded-lg">
                            <p className="text-slate-400 text-sm mb-2">Potential Portfolio Impact</p>
                            <div className="flex items-center justify-center gap-4">
                              <div className="w-16 h-16 relative">
                                <svg className="w-full h-full" viewBox="0 0 36 36">
                                  <path
                                    className="stroke-slate-700"
                                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                    fill="none"
                                    strokeWidth="3"
                                  />
                                  <path
                                    className="stroke-danger"
                                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831"
                                    fill="none"
                                    strokeDasharray="2, 100"
                                    strokeLinecap="round"
                                    strokeWidth="3"
                                  />
                                  <path
                                    className="stroke-success"
                                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831"
                                    fill="none"
                                    strokeDasharray="1.5, 100"
                                    strokeDashoffset="-2"
                                    strokeLinecap="round"
                                    strokeWidth="3"
                                  />
                                </svg>
                              </div>
                              <div className="flex flex-col text-sm">
                                <p className="text-danger flex items-center gap-1">
                                  <span className="w-2 h-2 rounded-full bg-danger" />-
                                  {approval.details.portfolioImpact.decrease.percentage}% in{' '}
                                  {approval.details.portfolioImpact.decrease.asset}
                                </p>
                                <p className="text-success flex items-center gap-1">
                                  <span className="w-2 h-2 rounded-full bg-success" />+
                                  {approval.details.portfolioImpact.increase.percentage}% in{' '}
                                  {approval.details.portfolioImpact.increase.asset}
                                </p>
                              </div>
                            </div>
                          </div>

                          {/* Action Buttons */}
                          <div className="flex flex-col gap-2 mt-auto">
                            <div className="flex gap-2">
                              <button
                                onClick={() => handleReject(approval.id)}
                                className="flex-1 bg-danger hover:bg-danger/90 text-white h-10 px-4 rounded-lg text-sm font-bold flex items-center justify-center gap-2"
                              >
                                <span className="material-symbols-outlined text-xl">thumb_down</span>
                                Reject
                              </button>
                              <button
                                onClick={() => handleApprove(approval.id)}
                                className="flex-1 bg-success hover:bg-success/90 text-white h-10 px-4 rounded-lg text-sm font-bold flex items-center justify-center gap-2"
                              >
                                <span className="material-symbols-outlined text-xl">thumb_up</span>
                                Approve
                              </button>
                            </div>
                            <button
                              onClick={() => handleModify(approval.id)}
                              className="w-full bg-warning/20 hover:bg-warning/30 text-warning h-10 px-4 rounded-lg text-sm font-bold"
                            >
                              Ask agent to modify
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
};

export default ApprovalsCenter;
