import React, { useState } from 'react';

// Types
interface Asset {
  id: string;
  name: string;
  symbol: string;
  logo: string;
  isEnabled: boolean;
}

interface SpendingLimit {
  label: string;
  current: number;
  max: number;
  percentage: number;
}

type TabType = 'rules' | 'access' | 'automation' | 'security';

const VaultSettings: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('rules');
  const [autoRebalancing, setAutoRebalancing] = useState<boolean>(true);
  const [rebalanceThreshold, setRebalanceThreshold] = useState<number>(5);
  const [isPanelOpen, setIsPanelOpen] = useState<boolean>(false);

  const [spendingLimits] = useState<SpendingLimit[]>([
    { label: 'Daily Limit', current: 1250, max: 5000, percentage: 25 },
    { label: 'Weekly Limit', current: 8750, max: 20000, percentage: 43.75 },
    { label: 'Monthly Limit', current: 42000, max: 100000, percentage: 42 },
  ]);

  const [assets, setAssets] = useState<Asset[]>([
    {
      id: '1',
      name: 'Bitcoin',
      symbol: 'BTC',
      logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDxwPQ3tv5n671FXEy4tEWAh9t1c-gFhUSv1mlBngKVnUcE7amueln5bcerKb4GcjiPyvK0CxyMtqWQ2O6O9LfwwfZTZCq4HEtk8tfrh81dsk90IVNDAQlH0BAkHg8bdTlbIT2lJjbd9W5IpwbT9OHv16oM-iCxysmub2JnTe30g37x3rhCpymgP80M35hGSpwiaQvPWcZGELZBoEznd-RqO0npmBXBDbUYDqzdiLGajyUUKGe48SX2PV57dKEgfOs-G9PzeCLy0HgC',
      isEnabled: true,
    },
    {
      id: '2',
      name: 'Ethereum',
      symbol: 'ETH',
      logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBJHEG2AgRc6Ovb7YQWttrGxmuwHJtoVWwQ9wNPY958Zc7iU05vMn_f5bqPIYS8i4_yyAGGhPN6Uv9K1zO_IrxyLSqc0PHt8Ef3jHU9vby2g-eJu8nfutneMn5oilPvdCcRMacX6h0jJoz8Juz3PyHOZuUFLzRrBSnc5L9QB5IgAE43oQOUkK2LF14Xdz2NyapXCAYEuh41mNCgRjHV1Qng4JcKr_DWqfI-6Xx8sr4g0MxAXtFDaoRrSQ7O6chypqceNK137eZf5SGy',
      isEnabled: false,
    },
    {
      id: '3',
      name: 'Qubic',
      symbol: 'QBC',
      logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAJISZy7W8qGaSrXsaPXCGM4YlWbAjoOnyi7DsBxdS-wzf7-n3eKJuKLDlTdRRHAOp6wnJguz_AjY_KSu04KNTk417IUB9-4IC0mi8cQ84X4Kbdlo959rcX9GsJgaFyQnDbL-99we0_2EtwaycYjFjMfQDO9FYckbqPH1bY54eM5EVVrrB2LQTxL7xqv2JZ74yy5rn-Zz7yBCccN4-BRg9T6x8e6rEwRRXnVof5byLi_yku0lRLNWR3WnNgWwGiODOSSFuvthREe9oe',
      isEnabled: true,
    },
    {
      id: '4',
      name: 'Tether',
      symbol: 'USDT',
      logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDQwJIpNErS435RpuK1Zg9TTeea7gBliqJlQHJW9p9DmwTzYvtQs9HlBqbRJ1lE-p8pYFIjQT2xy6bcUwAnypSrGm6rEpFQl7Wk2_x5jAdp1Mp6gOC0l4WU5ZKvUI9Al1JFlLV9Z5bZ71V8kJ9R9xtJko4yzVATdJoldb4bZKetWJixypx03eoMX9kKxJV8gZG_ntqpYib5ZWP1i4NVNQaXYPvNjDLi3dW1ZF5wQRfxzssyzSzPB1zmRSm1w8-cimkG9ZHZ_PjHJK5y',
      isEnabled: false,
    },
  ]);

  const toggleAsset = (id: string) => {
    setAssets(assets.map((asset) => (asset.id === id ? { ...asset, isEnabled: !asset.isEnabled } : asset)));
  };

  const tabs = [
    { id: 'rules' as TabType, label: 'Rules' },
    { id: 'access' as TabType, label: 'Access' },
    { id: 'automation' as TabType, label: 'Automation' },
    { id: 'security' as TabType, label: 'Security' },
  ];

  return (
    <div className="flex min-h-screen w-full">
      {/* Sidebar */}
      <aside className="flex flex-col w-64 bg-surface-light dark:bg-surface-dark border-r border-border-light dark:border-border-dark flex-shrink-0">
        <div className="flex h-full flex-col justify-between p-4">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3 p-2">
              <div
                className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10"
                style={{
                  backgroundImage:
                    'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCEaZyxezAyZh1_ioPnec9mjQNG14EbAwu9LTm_FylE8UMYhmmVnepiRD6Ai3dW36PB9-1rvhaDsaR95o-Dd26SNhI3fg3ub0Gb-eqMkq6Al_gFybr3i0SW-1EoN5yxUJVd4mhgtui2rQajPKwrupULDAvaTe-Ml7sB92GoBX60uLv_urz3crYKfQlwcwPgt7nNANJ9ImlAGXPNAzNdOWNXXZFaFVIPmCOKXoiw95O2yCnIf_52f9RuB-HWiJEYC3cb_2gxfhXjX1oD")',
                }}
              />
              <div className="flex flex-col">
                <h1 className="text-gray-900 dark:text-white text-base font-medium leading-normal">Qubic Coin</h1>
                <p className="text-text-muted-light dark:text-text-muted-dark text-sm font-normal leading-normal">
                  Quantum Finance
                </p>
              </div>
            </div>
            <nav className="flex flex-col gap-2 mt-4">
              <a className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-border-dark transition-colors">
                <span className="material-symbols-outlined">dashboard</span>
                <p className="text-sm font-medium leading-normal">Dashboard</p>
              </a>
              <a className="flex items-center gap-3 px-3 py-2 rounded-lg bg-primary/20 text-accent-green">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                  security
                </span>
                <p className="text-sm font-medium leading-normal">Vaults</p>
              </a>
              <a className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-border-dark transition-colors">
                <span className="material-symbols-outlined">swap_horiz</span>
                <p className="text-sm font-medium leading-normal">Transactions</p>
              </a>
              <a className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-border-dark transition-colors">
                <span className="material-symbols-outlined">monitoring</span>
                <p className="text-sm font-medium leading-normal">Analytics</p>
              </a>
              <a className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-border-dark transition-colors">
                <span className="material-symbols-outlined">settings</span>
                <p className="text-sm font-medium leading-normal">Settings</p>
              </a>
            </nav>
          </div>
          <div className="flex flex-col gap-1">
            <a className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-border-dark transition-colors">
              <span className="material-symbols-outlined">help</span>
              <p className="text-sm font-medium leading-normal">Help</p>
            </a>
            <a className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-border-dark transition-colors">
              <span className="material-symbols-outlined">logout</span>
              <p className="text-sm font-medium leading-normal">Logout</p>
            </a>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        {/* Header */}
        <header className="flex items-center justify-between whitespace-nowrap border-b border-border-light dark:border-border-dark px-10 py-4 flex-shrink-0 bg-surface-light dark:bg-surface-dark">
          <div className="flex items-center gap-4 text-gray-900 dark:text-white">
            <span className="material-symbols-outlined text-accent-green">verified_user</span>
            <h2 className="text-gray-900 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em]">
              Vault Settings: Quantum Guard
            </h2>
          </div>
          <div className="flex flex-1 justify-end items-center gap-4">
            <button className="flex cursor-pointer items-center justify-center rounded-lg h-10 w-10 bg-gray-200 dark:bg-border-dark text-gray-900 dark:text-white hover:bg-gray-300 dark:hover:bg-opacity-50 transition-colors">
              <span className="material-symbols-outlined">notifications</span>
            </button>
            <button className="flex cursor-pointer items-center justify-center rounded-lg h-10 w-10 bg-gray-200 dark:bg-border-dark text-gray-900 dark:text-white hover:bg-gray-300 dark:hover:bg-opacity-50 transition-colors">
              <span className="material-symbols-outlined">help</span>
            </button>
            <div
              className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10"
              style={{
                backgroundImage:
                  'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAUvtC7pXoC2OoGWD0iQlzGHPKhcm3qGp7I2XjMXsGECX234knJZzh5JYiStKeHvlCs8Bxlz3o3gvTHT4-bA2nGoWvxL65mTnYGClbvx_YKkcL4BHONVutIx10DPtOiFz6HSu7NunUdJp_Lw9IT7wr572Ric1Z9OWOFrYXdCeDN1n2LGGM_IXy4Kk_OUW6gwFS0juVIwXfUwjOQQQbcc-XSnks3VsEnmL8OAABuJH13F2tO08dV7tqLuuHo9Fd-bHL5o88oDmh7EBbw")',
              }}
            />
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 p-10 overflow-y-auto">
          <div className="max-w-7xl mx-auto">
            {/* Tabs */}
            <div className="border-b border-border-light dark:border-border-dark">
              <div className="flex gap-8">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex flex-col items-center justify-center border-b-[3px] pb-[13px] pt-4 ${
                      activeTab === tab.id
                        ? 'border-b-accent-green text-accent-green shadow-glow-green'
                        : 'border-b-transparent text-text-muted-light dark:text-text-muted-dark hover:text-white transition-colors'
                    }`}
                  >
                    <p className="text-sm font-bold leading-normal tracking-[0.015em]">{tab.label}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Content Grid */}
            <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left Column */}
              <div className="lg:col-span-2 flex flex-col gap-8">
                {/* Spending Limits Card */}
                <div className="p-6 rounded-xl bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-gray-900 dark:text-white text-lg font-bold leading-tight">
                        Spending Limits
                      </h3>
                      <p className="text-text-muted-light dark:text-text-muted-dark text-base mt-1">
                        Configure transaction limits to secure your assets.
                      </p>
                    </div>
                    <button
                      onClick={() => setIsPanelOpen(true)}
                      className="flex items-center justify-center rounded-lg h-9 px-4 bg-accent-blue text-white text-sm font-medium leading-normal hover:opacity-90 transition-opacity"
                    >
                      <span className="truncate">Edit Limits</span>
                    </button>
                  </div>
                  <div className="mt-6 space-y-4">
                    {spendingLimits.map((limit, index) => (
                      <div key={index}>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-gray-900 dark:text-white font-medium">{limit.label}</span>
                          <span className="text-text-muted-light dark:text-text-muted-dark">
                            {limit.current.toLocaleString()} / {limit.max.toLocaleString()} QBC
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-border-dark rounded-full h-2.5">
                          <div
                            className="bg-accent-green h-2.5 rounded-full"
                            style={{ width: `${limit.percentage}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Allowed Assets Card */}
                <div className="p-6 rounded-xl bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-gray-900 dark:text-white text-lg font-bold leading-tight">
                        Allowed Qubic Assets
                      </h3>
                      <p className="text-text-muted-light dark:text-text-muted-dark text-base mt-1">
                        Enable specific asset types for this vault.
                      </p>
                    </div>
                    <button className="flex items-center justify-center rounded-lg h-9 px-4 bg-accent-blue text-white text-sm font-medium leading-normal hover:opacity-90 transition-opacity">
                      <span className="truncate">Manage Assets</span>
                    </button>
                  </div>
                  <div className="mt-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {assets.map((asset) => (
                      <div
                        key={asset.id}
                        onClick={() => toggleAsset(asset.id)}
                        className={`flex flex-col items-center gap-2 p-4 rounded-lg border cursor-pointer transition-colors ${
                          asset.isEnabled
                            ? 'border-accent-green bg-primary/20'
                            : 'border-border-light dark:border-border-dark hover:border-accent-green hover:bg-primary/10'
                        } ${!asset.isEnabled ? 'opacity-50' : ''}`}
                      >
                        <img className={`h-8 w-8 ${!asset.isEnabled ? 'grayscale' : ''}`} src={asset.logo} alt={asset.name} />
                        <span
                          className={`text-sm font-medium ${
                            asset.isEnabled ? 'text-white' : 'text-gray-900 dark:text-white'
                          }`}
                        >
                          {asset.name} ({asset.symbol})
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column */}
              <div className="lg:col-span-1 flex flex-col gap-8">
                {/* Auto-rebalancing Card */}
                <div className="p-6 rounded-xl bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark">
                  <div className="flex justify-between items-center">
                    <h3 className="text-gray-900 dark:text-white text-lg font-bold leading-tight">
                      Auto-Rebalancing
                    </h3>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={autoRebalancing}
                        onChange={(e) => setAutoRebalancing(e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 dark:bg-border-dark rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent-green" />
                    </label>
                  </div>
                  <p className="text-text-muted-light dark:text-text-muted-dark text-base mt-2">
                    Maintain a target allocation for your assets automatically.
                  </p>
                  <div className="mt-6 space-y-4">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-900 dark:text-white font-medium">Threshold</span>
                      <span className="text-accent-green font-bold text-base">{rebalanceThreshold}%</span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="20"
                      value={rebalanceThreshold}
                      onChange={(e) => setRebalanceThreshold(Number(e.target.value))}
                      className="w-full h-2 bg-gray-200 dark:bg-border-dark rounded-lg appearance-none cursor-pointer accent-accent-green"
                    />
                  </div>
                  <div className="mt-4">
                    <p className="text-xs text-text-muted-light dark:text-text-muted-dark">
                      Rebalance when any asset deviates by more than {rebalanceThreshold}% from its target weight.
                    </p>
                  </div>
                </div>

                {/* Quick Actions Card */}
                <div className="p-6 rounded-xl bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark">
                  <h3 className="text-gray-900 dark:text-white text-lg font-bold leading-tight">Quick Actions</h3>
                  <div className="mt-4 space-y-3">
                    <button className="w-full flex items-center justify-center gap-2 rounded-lg h-10 px-4 bg-accent-blue text-white text-sm font-medium hover:opacity-90 transition-opacity">
                      <span className="material-symbols-outlined text-base">add_circle</span>
                      <span>Create New Rule</span>
                    </button>
                    <button className="w-full flex items-center justify-center gap-2 rounded-lg h-10 px-4 bg-gray-200 dark:bg-border-dark text-gray-900 dark:text-white text-sm font-medium hover:bg-gray-300 dark:hover:bg-opacity-50 transition-colors">
                      <span className="material-symbols-outlined text-base">person_add</span>
                      <span>Invite Member</span>
                    </button>
                    <button className="w-full flex items-center justify-center gap-2 rounded-lg h-10 px-4 border border-accent-blue text-accent-blue text-sm font-medium hover:bg-accent-blue/10 transition-colors">
                      <span className="material-symbols-outlined text-base">history</span>
                      <span>View Activity Log</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Slide-Out Panel */}
      {isPanelOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/50 z-40"
            onClick={() => setIsPanelOpen(false)}
          />
          <div className="fixed inset-y-0 right-0 w-96 bg-surface-light dark:bg-surface-dark border-l border-border-light dark:border-border-dark shadow-2xl z-50 transform transition-transform duration-300 ease-in-out">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Edit Spending Limits</h3>
                <button
                  onClick={() => setIsPanelOpen(false)}
                  className="text-gray-900 dark:text-white hover:opacity-70"
                >
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>
              <p className="text-sm text-text-muted-light dark:text-text-muted-dark mt-1 mb-6">
                Update the limits for your vault.
              </p>
              {/* Form fields for editing would be placed here */}
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-900 dark:text-white block mb-2">
                    Daily Limit (QBC)
                  </label>
                  <input
                    type="number"
                    placeholder="5000"
                    className="w-full px-4 py-2 rounded-lg border border-border-light dark:border-border-dark bg-white dark:bg-background-dark text-gray-900 dark:text-white focus:ring-2 focus:ring-accent-green"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-900 dark:text-white block mb-2">
                    Weekly Limit (QBC)
                  </label>
                  <input
                    type="number"
                    placeholder="20000"
                    className="w-full px-4 py-2 rounded-lg border border-border-light dark:border-border-dark bg-white dark:bg-background-dark text-gray-900 dark:text-white focus:ring-2 focus:ring-accent-green"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-900 dark:text-white block mb-2">
                    Monthly Limit (QBC)
                  </label>
                  <input
                    type="number"
                    placeholder="100000"
                    className="w-full px-4 py-2 rounded-lg border border-border-light dark:border-border-dark bg-white dark:bg-background-dark text-gray-900 dark:text-white focus:ring-2 focus:ring-accent-green"
                  />
                </div>
                <button className="w-full mt-6 bg-accent-green text-white font-semibold py-3 rounded-lg hover:opacity-90 transition-opacity">
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default VaultSettings;
