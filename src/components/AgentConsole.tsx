import React, { useState } from 'react';
import { advisorAPI } from '../services/api';

// Types
interface Message {
  id: string;
  type: 'user' | 'agent';
  content: string;
  timestamp: Date;
  data?: MessageData;
}

interface MessageData {
  sentimentScore?: number;
  chartImage?: string;
  tasks?: Task[];
}

interface Task {
  id: string;
  title: string;
  status: 'completed' | 'pending' | 'scheduled';
  icon: string;
}

interface Goal {
  id: string;
  title: string;
  subtitle: string;
  status: 'active' | 'paused';
  progress: number;
  icon: string;
}

interface TaskDetail {
  orderSize: string;
  targetPrice: string;
  estimatedValue: string;
  estimatedFees: string;
  maxSlippage: string;
}

const AgentConsole: React.FC = () => {
  const [inputValue, setInputValue] = useState<string>('');
  const [rightPanelOpen, setRightPanelOpen] = useState<boolean>(true);
  const [marketOverviewLoading, setMarketOverviewLoading] = useState<boolean>(false);
  const [diagnosticsLoading, setDiagnosticsLoading] = useState<boolean>(false);
  const [portfolioLoading, setPortfolioLoading] = useState<boolean>(false);
  const [loadingSuggestions, setLoadingSuggestions] = useState<boolean>(false);

  const [goals] = useState<Goal[]>([
    {
      id: '1',
      title: 'Maximize Qubic yield',
      subtitle: 'Active',
      status: 'active',
      progress: 75,
      icon: 'trending_up'
    },
    {
      id: '2',
      title: 'Achieve 5% weekly growth',
      subtitle: 'Active',
      status: 'active',
      progress: 40,
      icon: 'query_stats'
    },
    {
      id: '3',
      title: 'Diversify holdings',
      subtitle: 'Paused',
      status: 'paused',
      progress: 90,
      icon: 'account_balance'
    }
  ]);

  const [messages, setMessages] = useState<Message[]>(() => {
    // Initial welcome message
    const welcomeMessage: Message = {
      id: Date.now().toString(),
      type: 'agent',
      content: "Welcome! I'm your Qubic AI assistant. How can I help you today?\n\nHere are some things you can ask me:\n\n• Check current QUBIC price\n• Analyze market trends\n• Monitor your portfolio\n• Execute trades",
      timestamp: new Date()
    };
    return [welcomeMessage];
  });

  // Fetch initial suggestions on component mount
  React.useEffect(() => {
    const fetchSuggestions = async () => {
      try {
        setLoadingSuggestions(true);
        const response = await advisorAPI.getSuggestions();
        console.log('Suggestions response:', response);
        
        if (response) {
          // Add suggestions as a new message
          let content = response.suggestions || response.message || response.response || "";
          
          if (typeof content === 'string') {
            content = content
              .replace(/\*\*/g, '')
              .replace(/\*/g, '')
              .replace(/###/g, '')
              .replace(/\n\n+/g, '\n\n')
              .replace(/\n- /g, '\n• ')
              .replace(/\[/g, '')
              .replace(/\]/g, '')
              .trim();
              
            if (content) {
              const suggestionMessage: Message = {
                id: (Date.now() + 1).toString(),
                type: 'agent',
                content: "Here are some suggestions for you:\n\n" + content,
                timestamp: new Date()
              };
              
              setMessages(prev => [...prev, suggestionMessage]);
            }
          }
        }
      } catch (error) {
        console.error('Failed to fetch suggestions:', error);
      } finally {
        setLoadingSuggestions(false);
      }
    };

    fetchSuggestions();
  }, []);

  const [taskDetails] = useState<TaskDetail>({
    orderSize: '1500 QBC',
    targetPrice: 'Market',
    estimatedValue: '~ $3,450.75',
    estimatedFees: '~ $2.15',
    maxSlippage: '0.5%'
  });

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputValue,
      timestamp: new Date()
    };

    setMessages([...messages, newMessage]);
    setInputValue('');

    // Simulate agent response after a short delay
    setTimeout(() => {
      const agentResponse: Message = {
        id: (Date.now() + 1).toString(),
        type: 'agent',
        content: 'Processing your request...',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, agentResponse]);
    }, 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleMarketOverview = async () => {
    setMarketOverviewLoading(true);
    try {
      const response = await advisorAPI.askQuestion("explain me the overall market overview?") as any;
      console.log('Market overview response:', response);
      
      // Extract and format the advice content
      let content = response.answer || response.response || response.message || JSON.stringify(response);
      
      // Clean up the response by removing special characters and formatting
      if (typeof content === 'string') {
        content = content
          .replace(/\*\*/g, '') // Remove bold markdown
          .replace(/\*/g, '')   // Remove italic markdown
          .replace(/###/g, '')  // Remove header markdown
          .replace(/\n\n+/g, '\n\n') // Normalize multiple newlines
          .replace(/\n- /g, '\n• ') // Replace dashes with bullets
          .trim();
      }
      
      // Add the response as a message in the console
      const agentMessage: Message = {
        id: Date.now().toString(),
        type: 'agent',
        content: content,
        timestamp: new Date()
      };
      
      setMessages(prevMessages => [...prevMessages, agentMessage]);
    } catch (error) {
      console.error('Market overview error:', error);
      const errorMessage: Message = {
        id: Date.now().toString(),
        type: 'agent',
        content: 'Failed to fetch market overview. Please try again.',
        timestamp: new Date()
      };
      setMessages(prevMessages => [...prevMessages, errorMessage]);
    } finally {
      setMarketOverviewLoading(false);
    }
  };

  const handleDiagnostics = async () => {
    setDiagnosticsLoading(true);
    try {
      const response = await advisorAPI.quick('strategy');
      console.log('Diagnostics response:', response);
      
      // Extract and format the advice content
      let content = response.advice || response.response || response.message || JSON.stringify(response);
      
      // Clean up the response by removing special characters and formatting
      if (typeof content === 'string') {
        content = content
          .replace(/\*\*/g, '') // Remove bold markdown
          .replace(/\*/g, '')   // Remove italic markdown
          .replace(/###/g, '')  // Remove header markdown
          .replace(/\n\n+/g, '\n\n') // Normalize multiple newlines
          .replace(/\n- /g, '\n• ') // Replace dashes with bullets
          .trim();
      }
      
      // Add the response as a message in the console
      const agentMessage: Message = {
        id: Date.now().toString(),
        type: 'agent',
        content: content,
        timestamp: new Date()
      };
      
      setMessages(prevMessages => [...prevMessages, agentMessage]);
    } catch (error) {
      console.error('Diagnostics error:', error);
      const errorMessage: Message = {
        id: Date.now().toString(),
        type: 'agent',
        content: 'Failed to run diagnostics. Please try again.',
        timestamp: new Date()
      };
      setMessages(prevMessages => [...prevMessages, errorMessage]);
    } finally {
      setDiagnosticsLoading(false);
    }
  };

  const handlePortfolioActivity = async () => {
    setPortfolioLoading(true);
    try {
      const response = await advisorAPI.quick('weekly_summary');
      console.log('Portfolio activity response:', response);
      
      // Extract and format the advice content
      let content = response.advice || response.response || response.message || JSON.stringify(response);
      
      // Clean up the response by removing special characters and formatting
      if (typeof content === 'string') {
        content = content
          .replace(/\*\*/g, '') // Remove bold markdown
          .replace(/\*/g, '')   // Remove italic markdown
          .replace(/###/g, '')  // Remove header markdown
          .replace(/\n\n+/g, '\n\n') // Normalize multiple newlines
          .replace(/\n- /g, '\n• ') // Replace dashes with bullets
          .trim();
      }
      
      // Add the response as a message in the console
      const agentMessage: Message = {
        id: Date.now().toString(),
        type: 'agent',
        content: content,
        timestamp: new Date()
      };
      
      setMessages(prevMessages => [...prevMessages, agentMessage]);
    } catch (error) {
      console.error('Portfolio activity error:', error);
      const errorMessage: Message = {
        id: Date.now().toString(),
        type: 'agent',
        content: 'Failed to fetch portfolio activity. Please try again.',
        timestamp: new Date()
      };
      setMessages(prevMessages => [...prevMessages, errorMessage]);
    } finally {
      setPortfolioLoading(false);
    }
  };

  const getTaskStatusIcon = (status: string): string => {
    switch (status) {
      case 'completed':
        return 'check_circle';
      case 'pending':
        return 'pending';
      case 'scheduled':
        return 'schedule';
      default:
        return 'circle';
    }
  };

  const getTaskStatusColor = (status: string): string => {
    switch (status) {
      case 'completed':
        return 'text-accent-cyan';
      case 'pending':
        return 'text-accent-cyan';
      case 'scheduled':
        return 'text-text-secondary';
      default:
        return 'text-text-secondary';
    }
  };

  return (
    <div className="flex h-screen w-full bg-surface-dark text-white">
      {/* Left Sidebar */}
      <aside className="flex flex-col w-72 bg-surface-dark/50 border-r border-white/10 p-4 shrink-0">
        <div className="flex flex-col gap-4 h-full">
          {/* Logo */}
          <div className="flex items-center gap-3 px-2">
            <div
              className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10"
              style={{
                backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuC4QuBR9EviTQ28JixKrIvB56MdC0fd--hSmWm9sH26xgM7Amq9ILzSpQfZImIeKHedd09krC_mwOWr2-HEq7JHhwzVgwocJsZt4h9JYN5Xwtd6IoW-1vs6h6UYg9UWEf3DfRIHAQ3Vo40UTHciAAj53N2YxBgjVtPBTqYwDKJ4zondvZ7TZQlGhvLqSN6WTaesgn5AJZY0-cQMNBQbHzDKDc-mWgiobML4GgLqpdiaPoRrCRiYjvnjJ-4VytKK46XuqGYb0huPdyTV")'
              }}
            />
            <div className="flex flex-col">
              <h1 className="text-text-primary text-base font-bold leading-normal">Qubic Coin AI</h1>
              <p className="text-text-secondary text-sm font-normal leading-normal">Agent Console</p>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex-1 overflow-y-auto pb-6">
            <div className="flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer hover:bg-white/5">
              <span className="material-symbols-outlined text-text-secondary">dashboard</span>
              <p className="text-text-secondary text-sm font-medium leading-normal">Dashboard</p>
            </div>
            <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-primary/20 text-accent-cyan">
              <span className="material-symbols-outlined">track_changes</span>
              <p className="text-sm font-bold leading-normal">Goals</p>
            </div>
            <div className="flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer hover:bg-white/5">
              <span className="material-symbols-outlined text-text-secondary">bar_chart</span>
              <p className="text-text-secondary text-sm font-medium leading-normal">Reports</p>
            </div>
            <div className="flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer hover:bg-white/5">
              <span className="material-symbols-outlined text-text-secondary">settings</span>
              <p className="text-text-secondary text-sm font-medium leading-normal">Settings</p>
            </div>
          </div>

          {/* Active Goals */}
          <div className="mt-4 flex flex-col gap-2 flex-grow">
            <h3 className="text-text-secondary text-xs font-bold uppercase tracking-wider px-3 py-2">
              Active Goals
            </h3>
            {goals.map((goal) => (
              <div
                key={goal.id}
                className="flex items-center gap-4 px-3 py-2 justify-between cursor-pointer rounded-lg hover:bg-white/5"
              >
                <div className="flex items-center gap-3">
                  <div className="text-text-primary flex items-center justify-center rounded-lg bg-primary/30 shrink-0 size-10">
                    <span className="material-symbols-outlined">{goal.icon}</span>
                  </div>
                  <div className="flex flex-col justify-center">
                    <p className="text-text-primary text-sm font-medium leading-normal line-clamp-1">
                      {goal.title}
                    </p>
                    <p className={`text-xs font-normal leading-normal line-clamp-2 ${goal.status === 'active' ? 'text-accent-cyan' : 'text-text-secondary'}`}>
                      {goal.subtitle}
                    </p>
                  </div>
                </div>
                <div className="w-16">
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className={`h-full rounded-full ${goal.status === 'active' ? 'bg-accent-cyan' : 'bg-white/50'}`}
                      style={{ width: `${goal.progress}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col p-6 overflow-hidden">
        {/* Header */}
        <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-white/10 px-8 py-3 shrink-0">
          <div className="flex items-center gap-4 text-text-primary">
            <div className="flex items-center gap-2">
              <div className="size-2 rounded-full bg-green-400 animate-pulse" />
              <p className="text-sm font-medium">Agent Online</p>
            </div>
          </div>
          <div className="flex flex-1 justify-end gap-2">
            <button className="flex cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 bg-surface-dark/60 text-text-secondary gap-2 text-sm font-bold leading-normal tracking-[0.015em] min-w-0 px-2.5 hover:bg-surface-dark transition-colors">
              <span className="material-symbols-outlined">search</span>
            </button>
            <button className="flex cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 bg-surface-dark/60 text-text-secondary gap-2 text-sm font-bold leading-normal tracking-[0.015em] min-w-0 px-2.5 hover:bg-surface-dark transition-colors">
              <span className="material-symbols-outlined">notifications</span>
            </button>
            <div
              className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 ml-2 border-2 border-primary cursor-pointer"
              style={{
                backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBx-V6zhOrDRyn_nxKSuvaiHz--YCNmdJNgL-JMuZAD7fHbBA_WBkfu3ZeZMSOdp0xckVE2-CbvZ3OZOXxkmv5rtzGZPz9_Kbfx2DtFM1AuZBgRaTTVWnr59cFSWFGJprKJI-uqU5gYoCNjqUzPQWLaKsyElScOm6sJH5eW1CPAg8mXNoHO7W0GeFvWUG8GQXZGIwWGRO6lwyeVRg1OlIWK1_D4gUGzP2CASxqH82nX3nHlirossJQ83h8pNsymE_mUJtDvivATBtUj")'
              }}
            />
          </div>
        </header>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col overflow-y-auto p-8 relative">
          {loadingSuggestions ? (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary mb-2"></div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Loading suggestions...</p>
              </div>
            </div>
          ) : (
            <div className="flex-grow space-y-8">
              {messages.map((message) => (
              <div key={message.id} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                {message.type === 'user' ? (
                  <div className="bg-primary/90 text-white rounded-xl rounded-br-none max-w-2xl p-4">
                    <p className="text-base">{message.content}</p>
                  </div>
                ) : (
                  <div className="bg-surface-dark/80 backdrop-blur-sm border border-white/10 rounded-xl rounded-bl-none max-w-2xl p-4 space-y-4">
                    <p className="text-text-secondary">{message.content}</p>

                    {/* Sentiment Data */}
                    {message.data?.sentimentScore && (
                      <div className="bg-background-dark p-4 rounded-lg border border-white/10">
                        <p className="text-sm font-bold text-text-primary mb-2">
                          Sentiment Score: <span className="text-accent-cyan">{message.data.sentimentScore} (Bullish)</span>
                        </p>
                        {message.data.chartImage && (
                          <div
                            className="h-32 bg-cover bg-center rounded-md"
                            style={{ backgroundImage: `url('${message.data.chartImage}')` }}
                          />
                        )}
                        <p className="text-xs text-text-secondary mt-2">
                          Key drivers include positive developer updates and increased social media mentions.
                        </p>
                      </div>
                    )}

                    {/* Action Buttons for Sentiment */}
                    {message.data?.sentimentScore && (
                      <div className="flex gap-2">
                        <button className="flex-1 text-center text-sm font-semibold py-2 px-4 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                          View Detailed Report
                        </button>
                        <button className="flex-1 text-center text-sm font-semibold py-2 px-4 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                          Refresh Data
                        </button>
                      </div>
                    )}

                    {/* Tasks */}
                    {message.data?.tasks && (
                      <>
                        <ul className="space-y-2">
                          {message.data.tasks.map((task) => (
                            <li
                              key={task.id}
                              onClick={() => setRightPanelOpen(true)}
                              className="flex items-center gap-3 p-3 bg-background-dark rounded-lg border border-white/10 cursor-pointer hover:border-accent-cyan/50 transition-colors"
                            >
                              <span className={`material-symbols-outlined ${getTaskStatusColor(task.status)}`}>
                                {getTaskStatusIcon(task.status)}
                              </span>
                              <span className="flex-grow text-text-primary font-medium">{task.title}</span>
                              <span className="material-symbols-outlined text-text-secondary">chevron_right</span>
                            </li>
                          ))}
                        </ul>
                        <button className="w-full text-center text-sm font-bold py-2.5 px-4 rounded-lg bg-accent-cyan/80 text-background-dark hover:bg-accent-cyan transition-colors">
                          Approve & Execute Strategy
                        </button>
                      </>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
            )}
          </div>

          {/* Input Area */}
          <div className="sticky bottom-0 mt-8">
            {/* Quick Actions */}
            <div className="flex justify-center mb-2">
              <div className="flex items-center gap-2 bg-surface-dark/80 backdrop-blur-sm border border-white/10 rounded-full p-1.5">
                <button 
                  onClick={handleMarketOverview}
                  disabled={marketOverviewLoading}
                  className="flex items-center gap-2 text-text-secondary hover:text-text-primary text-xs font-semibold px-3 py-1.5 rounded-full hover:bg-white/10 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span className="material-symbols-outlined text-base">
                    {marketOverviewLoading ? 'hourglass_top' : 'insights'}
                  </span>
                  {marketOverviewLoading ? 'Loading...' : 'Market Overview'}
                </button>
                <div className="h-4 w-px bg-white/10" />
                <button 
                  onClick={handleDiagnostics}
                  disabled={diagnosticsLoading}
                  className="flex items-center gap-2 text-text-secondary hover:text-text-primary text-xs font-semibold px-3 py-1.5 rounded-full hover:bg-white/10 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span className="material-symbols-outlined text-base">
                    {diagnosticsLoading ? 'hourglass_top' : 'build_circle'}
                  </span>
                  {diagnosticsLoading ? 'Loading...' : 'Run Diagnostics'}
                </button>
                <div className="h-4 w-px bg-white/10" />
                <button 
                  onClick={handlePortfolioActivity}
                  disabled={portfolioLoading}
                  className="flex items-center gap-2 text-text-secondary hover:text-text-primary text-xs font-semibold px-3 py-1.5 rounded-full hover:bg-white/10 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span className="material-symbols-outlined text-base">
                    {portfolioLoading ? 'hourglass_top' : 'donut_large'}
                  </span>
                  {portfolioLoading ? 'Loading...' : 'Portfolio Activity'}
                </button>
              </div>
            </div>

            {/* Text Input */}
            <div className="relative">
              <input
                className="w-full bg-surface-dark border border-white/10 rounded-xl py-4 pl-5 pr-14 text-text-primary placeholder-text-secondary focus:ring-2 focus:ring-primary focus:border-primary transition-shadow"
                placeholder="Enter a goal or command..."
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
              />
              <button
                onClick={handleSendMessage}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-lg bg-primary hover:bg-blue-600 transition-colors"
              >
                <span className="material-symbols-outlined text-white">send</span>
              </button>
            </div>
        </div>
      </main>

      {/* Right Panel */}
      {rightPanelOpen && (
        <aside className="flex flex-col w-96 bg-surface-dark/50 border-l border-white/10 p-6 shrink-0 transform translate-x-0 transition-transform duration-300 ease-in-out">
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <h3 className="text-lg font-bold text-text-primary">Task Details</h3>
            <button
              onClick={() => setRightPanelOpen(false)}
              className="text-text-secondary hover:text-text-primary"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>

          <div className="flex items-center gap-3 mt-4">
            <div className="text-accent-cyan flex items-center justify-center rounded-lg bg-primary/30 shrink-0 size-12">
              <span className="material-symbols-outlined">shopping_cart</span>
            </div>
            <div>
              <p className="text-base font-bold text-text-primary">Place buy order for 1500 QBC</p>
              <p className="text-sm text-accent-cyan">Status: Pending Approval</p>
            </div>
          </div>

          <div className="mt-6">
            <div className="flex border-b border-white/10">
              <button className="flex-1 py-2 text-sm font-semibold text-accent-cyan border-b-2 border-accent-cyan">
                Details
              </button>
              <button className="flex-1 py-2 text-sm font-semibold text-text-secondary hover:text-text-primary">
                Action Preview
              </button>
              <button className="flex-1 py-2 text-sm font-semibold text-text-secondary hover:text-text-primary">
                Risk Analysis
              </button>
            </div>
          </div>

          <div className="mt-6 flex-grow space-y-4 text-sm">
            <div className="flex justify-between">
              <span className="text-text-secondary">Order Size:</span>
              <span className="font-semibold text-text-primary">{taskDetails.orderSize}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-secondary">Target Price:</span>
              <span className="font-semibold text-text-primary">{taskDetails.targetPrice}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-secondary">Estimated Value:</span>
              <span className="font-semibold text-text-primary">{taskDetails.estimatedValue}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-secondary">Estimated Fees:</span>
              <span className="font-semibold text-text-primary">{taskDetails.estimatedFees}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-text-secondary">Max Slippage:</span>
              <span className="font-semibold text-text-primary">{taskDetails.maxSlippage}</span>
            </div>

            <div className="pt-4 mt-4 border-t border-white/10">
              <p className="text-base font-bold text-text-primary mb-2">Projected Impact</p>
              <div
                className="h-40 bg-cover bg-center rounded-lg"
                style={{
                  backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAmVbnx1WhWvYmCLxYxOIa1AY9rIHXb9_MxFlwZXKy3dc7MKILHYNwgI_2e6X8p_2dBetAsEV0iBFbXxWVZz5YuMe2nCU5d9U7qcyoaFu7AkXE4gdE5bd2h0Wje1nruQnnt_xTrRGqiMOa5G20NtRLQQoshu44uL9DG0kBPb00cB8zJCwByMTJ_EEi6qviJ7xhcU4Rv_mfQReQvhM3v-zKysfI66bBJ1FKY8__BnMyQWcHKqfc5rSvfTtZJJ_v6aJ5R6vfNDz_T-d-N")'
                }}
              />
            </div>
          </div>

          <div className="mt-auto flex gap-3">
            <button className="flex-1 text-center font-bold py-2.5 px-4 rounded-lg bg-white/5 text-text-primary hover:bg-white/10 transition-colors">
              Decline
            </button>
            <button className="flex-1 text-center font-bold py-2.5 px-4 rounded-lg bg-primary text-white hover:bg-blue-600 transition-colors">
              Approve Task
            </button>
          </div>
        </aside>
      )}
    </div>
  );
};

export default AgentConsole;
