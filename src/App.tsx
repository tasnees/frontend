import { useState } from 'react'
import LoginPage from './components/LoginPage'
import SignUpPage from './components/SignUpPage'
import IntroductionPage from './components/IntroductionPage'
import FinancialDashboard from './components/FinancialDashboard'
import AgentConsole from './components/AgentConsole'
import TaskCenter from './components/TaskCenter'
import ApprovalsCenter from './components/ApprovalsCenter'
import VaultSettings from './components/VaultSettings'
import WalletPage from './components/WalletPage'
import TradingPage from './components/TradingPage'
import ChatBox from './components/ChatBox'
import VoiceAssistant from './components/VoiceAssistant'

type Page = 'login' | 'signup' | 'intro' | 'dashboard' | 'agent-console' | 'task-center' | 'approvals' | 'vault-settings' | 'wallet' | 'trading';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('login');

  return (
    <div className="min-h-screen bg-background-dark">
      {/* Navigation Tabs - Hidden on Login Page */}
      {currentPage !== 'login' && currentPage !== 'signup' && (
        <div className="bg-surface-dark/50 border-b border-white/10 px-8 py-2 flex gap-4 overflow-x-auto">
          <button
            onClick={() => setCurrentPage('intro')}
            className={`px-4 py-2 text-sm font-semibold rounded-lg transition-colors ${currentPage === 'intro'
              ? 'bg-primary text-white'
              : 'text-text-secondary hover:text-text-primary hover:bg-white/5'
              }`}
          >
            <span className="flex items-center gap-2">
              <span className="material-symbols-outlined text-base">home</span>
              Home
            </span>
          </button>
          <button
            onClick={() => setCurrentPage('dashboard')}
            className={`px-4 py-2 text-sm font-semibold rounded-lg transition-colors ${currentPage === 'dashboard'
              ? 'bg-primary text-white'
              : 'text-text-secondary hover:text-text-primary hover:bg-white/5'
              }`}
          >
            <span className="flex items-center gap-2">
              <span className="material-symbols-outlined text-base">dashboard</span>
              Financial Dashboard
            </span>
          </button>
          <button
            onClick={() => setCurrentPage('agent-console')}
            className={`px-4 py-2 text-sm font-semibold rounded-lg transition-colors ${currentPage === 'agent-console'
              ? 'bg-primary text-white'
              : 'text-text-secondary hover:text-text-primary hover:bg-white/5'
              }`}
          >
            <span className="flex items-center gap-2">
              <span className="material-symbols-outlined text-base">smart_toy</span>
              Agent Console
            </span>
          </button>
          <button
            onClick={() => setCurrentPage('task-center')}
            className={`px-4 py-2 text-sm font-semibold rounded-lg transition-colors ${currentPage === 'task-center'
              ? 'bg-primary text-white'
              : 'text-text-secondary hover:text-text-primary hover:bg-white/5'
              }`}
          >
            <span className="flex items-center gap-2">
              <span className="material-symbols-outlined text-base">list_alt</span>
              Task Center
            </span>
          </button>
          <button
            onClick={() => setCurrentPage('approvals')}
            className={`px-4 py-2 text-sm font-semibold rounded-lg transition-colors ${currentPage === 'approvals'
              ? 'bg-primary text-white'
              : 'text-text-secondary hover:text-text-primary hover:bg-white/5'
              }`}
          >
            <span className="flex items-center gap-2">
              <span className="material-symbols-outlined text-base">thumb_up</span>
              Approvals
            </span>
          </button>
          <button
            onClick={() => setCurrentPage('vault-settings')}
            className={`px-4 py-2 text-sm font-semibold rounded-lg transition-colors ${currentPage === 'vault-settings'
              ? 'bg-primary text-white'
              : 'text-text-secondary hover:text-text-primary hover:bg-white/5'
              }`}
          >
            <span className="flex items-center gap-2">
              <span className="material-symbols-outlined text-base">security</span>
              Vault Settings
            </span>
          </button>
          <button
            onClick={() => setCurrentPage('trading')}
            className={`px-4 py-2 text-sm font-semibold rounded-lg transition-colors ${currentPage === 'trading'
              ? 'bg-primary text-white'
              : 'text-text-secondary hover:text-text-primary hover:bg-white/5'
              }`}
          >
            <span className="flex items-center gap-2">
              <span className="material-symbols-outlined text-base">candlestick_chart</span>
              Trading
            </span>
          </button>
          <button
            onClick={() => setCurrentPage('wallet')}
            className={`px-4 py-2 text-sm font-semibold rounded-lg transition-colors ${currentPage === 'wallet'
              ? 'bg-primary text-white'
              : 'text-text-secondary hover:text-text-primary hover:bg-white/5'
              }`}
          >
            <span className="flex items-center gap-2">
              <span className="material-symbols-outlined text-base">account_balance_wallet</span>
              Wallet
            </span>
          </button>
          <button
            onClick={() => setCurrentPage('login')}
            className="px-4 py-2 text-sm font-semibold rounded-lg text-text-secondary hover:text-text-primary hover:bg-white/5 transition-colors ml-auto"
          >
            <span className="flex items-center gap-2">
              <span className="material-symbols-outlined text-base">logout</span>
              Logout
            </span>
          </button>
        </div>
      )}

      {/* Page Content */}
      {currentPage === 'login' && <LoginPage onNavigate={(page) => setCurrentPage(page as Page)} />}
      {currentPage === 'signup' && <SignUpPage onNavigate={(page) => setCurrentPage(page as Page)} />}
      {currentPage === 'intro' && <IntroductionPage onNavigate={(page) => setCurrentPage(page as Page)} />}
      {currentPage === 'dashboard' && <FinancialDashboard onNavigate={(page) => setCurrentPage(page as Page)} />}
      {currentPage === 'agent-console' && <AgentConsole onNavigate={(page) => setCurrentPage(page as Page)} />}
      {currentPage === 'task-center' && <TaskCenter onNavigate={(page) => setCurrentPage(page as Page)} />}
      {currentPage === 'approvals' && <ApprovalsCenter onNavigate={(page) => setCurrentPage(page as Page)} />}
      {currentPage === 'vault-settings' && <VaultSettings onNavigate={(page) => setCurrentPage(page as Page)} />}
      {currentPage === 'wallet' && <WalletPage onNavigate={(page) => setCurrentPage(page as Page)} />}
      {currentPage === 'trading' && <TradingPage onNavigate={(page) => setCurrentPage(page as Page)} />}

      {/* Chat Box and Voice Assistant - visible on all authenticated pages */}
      {currentPage !== 'login' && currentPage !== 'signup' && (
        <>
          <ChatBox />
          <VoiceAssistant />
        </>
      )}
    </div>
  );
}

export default App
