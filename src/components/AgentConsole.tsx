import React, { useState } from 'react';
import { advisorAPI } from '../services/api';

// Types
interface Message {
  id: string;
  type: 'user' | 'agent';
  content: string;
  timestamp: Date;
  data?: MessageData;
  suggestedGoals?: string[];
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

interface AgentConsoleProps {
  onNavigate?: (page: string) => void;
}

const AgentConsole: React.FC<AgentConsoleProps> = ({ onNavigate }) => {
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
        
        // Check if response is an array of suggestions
        let suggestedGoals: string[] = [];
        
        if (Array.isArray(response)) {
          // Response is directly an array of suggestions
          suggestedGoals = response;
        } else if (response && Array.isArray(response.suggestions)) {
          // Response has a suggestions property that's an array
          suggestedGoals = response.suggestions;
        } else if (response && Array.isArray(response.suggested_goals)) {
          // Response has a suggested_goals property
          suggestedGoals = response.suggested_goals;
        }
        
        if (suggestedGoals.length > 0) {
          const suggestionMessage: Message = {
            id: (Date.now() + 1).toString(),
            type: 'agent',
            content: "Welcome! I've analyzed your portfolio and prepared some personalized suggestions to help you get started.",
            timestamp: new Date(),
            suggestedGoals: suggestedGoals
          };
          
          setMessages(prev => [...prev, suggestionMessage]);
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

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userQuestion = inputValue;
    const newMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: userQuestion,
      timestamp: new Date()
    };

    setMessages([...messages, newMessage]);
    setInputValue('');

    // Call the advisor API
    try {
      const response = await advisorAPI.askQuestion(userQuestion) as any;
      console.log('Advisor response:', response);
      
      // Extract advice content
      let content = response.advice || response.answer || response.response || response.message || '';
      
      // Smart detection for suggested goals
      let suggestedGoals: string[] = [];
      if (Array.isArray(response.suggested_goals)) {
        suggestedGoals = response.suggested_goals;
      } else if (Array.isArray(response.suggestions)) {
        suggestedGoals = response.suggestions;
      }
      
      // Clean up the response by removing markdown formatting
      if (typeof content === 'string') {
        content = content
          .replace(/\*\*/g, '') // Remove bold markdown
          .replace(/\*/g, '')   // Remove italic markdown
          .replace(/###/g, '')  // Remove header markdown
          .replace(/\n\n+/g, '\n\n') // Normalize multiple newlines
          .replace(/\n- /g, '\n• ') // Replace dashes with bullets
          .trim();
      }
      
      const agentResponse: Message = {
        id: (Date.now() + 1).toString(),
        type: 'agent',
        content: content || 'I received your question and am processing it.',
        timestamp: new Date(),
        suggestedGoals: suggestedGoals.length > 0 ? suggestedGoals : undefined
      };
      
      setMessages(prev => [...prev, agentResponse]);
    } catch (error) {
      console.error('Error sending message:', error);
      const errorResponse: Message = {
        id: (Date.now() + 1).toString(),
        type: 'agent',
        content: 'Sorry, I encountered an error processing your request. Please try again.',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorResponse]);
    }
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
      
      // Extract advice content
      let content = response.advice || response.answer || response.response || response.message || '';
      
      // Smart detection for suggested goals
      let suggestedGoals: string[] = [];
      if (Array.isArray(response.suggested_goals)) {
        suggestedGoals = response.suggested_goals;
      } else if (Array.isArray(response.suggestions)) {
        suggestedGoals = response.suggestions;
      }
      
      // Clean up the response by removing markdown formatting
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
        content: content || 'Market overview retrieved successfully.',
        timestamp: new Date(),
        suggestedGoals: suggestedGoals.length > 0 ? suggestedGoals : undefined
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
      
      // Extract advice content
      let content = response.advice || response.response || response.message || '';
      
      // Smart detection for suggested goals
      let suggestedGoals: string[] = [];
      if (Array.isArray(response.suggested_goals)) {
        suggestedGoals = response.suggested_goals;
      } else if (Array.isArray(response.suggestions)) {
        suggestedGoals = response.suggestions;
      }
      
      // Clean up the response by removing markdown formatting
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
        content: content || 'Strategy diagnostics completed.',
        timestamp: new Date(),
        suggestedGoals: suggestedGoals.length > 0 ? suggestedGoals : undefined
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
      
      // Extract advice content
      let content = response.advice || response.response || response.message || '';
      
      // Smart detection for suggested goals
      let suggestedGoals: string[] = [];
      if (Array.isArray(response.suggested_goals)) {
        suggestedGoals = response.suggested_goals;
      } else if (Array.isArray(response.suggestions)) {
        suggestedGoals = response.suggestions;
      }
      
      // Clean up the response by removing markdown formatting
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
        content: content || 'Portfolio activity summary retrieved.',
        timestamp: new Date(),
        suggestedGoals: suggestedGoals.length > 0 ? suggestedGoals : undefined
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

  const handleGoalClick = async (goal: string) => {
    // Add the goal as a user message
    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: goal,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);

    // Create a placeholder message for streaming updates
    const streamMessageId = (Date.now() + 1).toString();
    const initialMessage: Message = {
      id: streamMessageId,
      type: 'agent',
      content: '🚀 Starting goal execution...',
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, initialMessage]);

    // Call the stream API using fetch with SSE
    try {
      const token = localStorage.getItem('access_token');
      const API_BASE_URL = import.meta.env?.VITE_API_URL || 'http://172.105.43.228:8001';
      
      const response = await fetch(`${API_BASE_URL}/agent/run/stream`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { 'Authorization': `Bearer ${token}` } : {})
        },
        body: JSON.stringify({ goal })
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let displayContent = '🚀 Starting goal execution...\n\n';

      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          
          if (done) break;
          
          buffer += decoder.decode(value, { stream: true });
          
          // Process complete SSE events
          const lines = buffer.split('\n');
          buffer = lines.pop() || ''; // Keep incomplete line in buffer
          
          for (const line of lines) {
            if (line.startsWith('event:')) {
              const eventType = line.substring(6).trim();
              continue;
            }
            
            if (line.startsWith('data:')) {
              try {
                const data = JSON.parse(line.substring(5).trim());
                
                // Format different event types
                if (data.goal && data.task_id) {
                  displayContent += `📋 **Task Started**\nGoal: ${data.goal}\nTask ID: ${data.task_id}\n\n`;
                } else if (data.message && data.message.includes('planning started')) {
                  displayContent += `🧠 **Planning Phase**\nCoordinating ${data.agents?.length || 0} AI agents...\nAgents: ${data.agents?.join(', ') || 'N/A'}\n\n`;
                } else if (data.message && data.message.includes('Planning completed')) {
                  displayContent += `✅ **Planning Complete**\n${data.total_steps} steps identified\n\n`;
                } else if (data.step && data.description && data.type) {
                  const stepNum = data.step;
                  const total = data.total;
                  const stepType = data.type.replace('StepType.', '').replace('_', ' ').toLowerCase();
                  displayContent += `⚙️ **Step ${stepNum}/${total}** - ${stepType}\n`;
                  if (data.description) {
                    displayContent += `${data.description}\n`;
                  }
                  displayContent += '\n';
                } else if (data.step && data.status === 'StepStatus.COMPLETED') {
                  displayContent += `✓ Step ${data.step} completed\n`;
                  
                  // Try to parse and display the result details
                  if (data.result) {
                    try {
                      const result = typeof data.result === 'string' ? JSON.parse(data.result) : data.result;
                      
                      // Display tool information
                      if (result.tool) {
                        displayContent += `  Tool: ${result.tool}\n`;
                      }
                      
                      // Display automation details
                      if (result.result) {
                        const innerResult = result.result;
                        if (innerResult.automation_id) {
                          displayContent += `  Automation ID: ${innerResult.automation_id}\n`;
                        }
                        if (innerResult.trigger) {
                          displayContent += `  Trigger: ${innerResult.trigger.type || 'N/A'}\n`;
                        }
                        if (innerResult.action) {
                          displayContent += `  Action: ${innerResult.action}\n`;
                        }
                      }
                      
                      // Display summary if available
                      if (result.summary) {
                        displayContent += `\n📝 ${result.summary}\n`;
                      }
                    } catch (e) {
                      // Ignore parsing errors
                    }
                  }
                  displayContent += '\n';
                } else if (data.status === 'TaskStatus.COMPLETED') {
                  displayContent += `\n🎉 **Task Completed Successfully!**\n`;
                }
              } catch (e) {
                // Ignore JSON parsing errors for keepalive messages
              }
            }
          }
          
          // Update the message with formatted content
          setMessages(prev => prev.map(msg => 
            msg.id === streamMessageId 
              ? { ...msg, content: displayContent }
              : msg
          ));
        }
        
        // Final cleanup - ensure we have content
        if (!displayContent || displayContent === '🚀 Starting goal execution...\n\n') {
          displayContent = '✅ Goal execution completed.';
        }
        
        setMessages(prev => prev.map(msg => 
          msg.id === streamMessageId 
            ? { ...msg, content: displayContent }
            : msg
        ));
      }
    } catch (error) {
      console.error('Goal execution error:', error);
      setMessages(prev => prev.map(msg => 
        msg.id === streamMessageId 
          ? { 
              ...msg, 
              content: `❌ Failed to execute goal: ${error instanceof Error ? error.message : 'Unknown error'}.\n\nPlease try again.` 
            }
          : msg
      ));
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
    <div className="flex h-screen w-full bg-gradient-to-br from-[#0a0e1a] via-[#111827] to-[#0f1419] text-white overflow-hidden">
      {/* Main Content - Full Width */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Enhanced Header with Gradient */}
        <header className="relative bg-gradient-to-r from-primary/20 via-accent-cyan/10 to-primary/20 border-b border-white/10 backdrop-blur-xl">
          <div className="flex items-center justify-between px-8 py-4">
            {/* Left: Logo & Status */}
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div
                    className="bg-center bg-no-repeat aspect-square bg-cover rounded-xl size-12 ring-2 ring-primary/50"
                    style={{
                      backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuC4QuBR9EviTQ28JixKrIvB56MdC0fd--hSmWm9sH26xgM7Amq9ILzSpQfZImIeKHedd09krC_mwOWr2-HEq7JHhwzVgwocJsZt4h9JYN5Xwtd6IoW-1vs6h6UYg9UWEf3DfRIHAQ3Vo40UTHciAAj53N2YxBgjVtPBTqYwDKJ4zondvZ7TZQlGhvLqSN6WTaesgn5AJZY0-cQMNBQbHzDKDc-mWgiobML4GgLqpdiaPoRrCRiYjvnjJ-4VytKK46XuqGYb0huPdyTV")'
                    }}
                  />
                  <div className="absolute -bottom-1 -right-1 size-4 rounded-full bg-green-400 border-2 border-[#111827] animate-pulse" />
                </div>
                <div>
                  <h1 className="text-lg font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                    Qubic AI Agent
                  </h1>
                  <div className="flex items-center gap-2 text-xs">
                    <span className="text-green-400 font-semibold">● Online</span>
                    <span className="text-gray-400">|</span>
                    <span className="text-gray-400">Ready to assist</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-3">
              <button className="flex items-center justify-center h-10 w-10 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white transition-all duration-200 backdrop-blur-sm">
                <span className="material-symbols-outlined text-xl">search</span>
              </button>
              <button className="flex items-center justify-center h-10 w-10 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white transition-all duration-200 backdrop-blur-sm relative">
                <span className="material-symbols-outlined text-xl">notifications</span>
                <span className="absolute top-2 right-2 size-2 rounded-full bg-accent-cyan"></span>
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

          {/* Active Goals Bar */}
          <div className="px-8 pb-3 flex items-center gap-3 overflow-x-auto scrollbar-hide">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider shrink-0">Active Goals:</span>
            {goals.map((goal) => (
              <div
                key={goal.id}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 cursor-pointer transition-all duration-200 shrink-0 group"
              >
                <span className="material-symbols-outlined text-sm text-accent-cyan">{goal.icon}</span>
                <span className="text-xs font-medium text-gray-300 group-hover:text-white">{goal.title}</span>
                <div className="flex items-center gap-1">
                  <div className="w-12 h-1 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-accent-cyan to-primary rounded-full"
                      style={{ width: `${goal.progress}%` }}
                    />
                  </div>
                  <span className="text-xs text-gray-400">{goal.progress}%</span>
                </div>
              </div>
            ))}
          </div>
        </header>

        {/* Chat Container */}
        <div className="flex-1 flex overflow-hidden">
          {/* Chat Area */}
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-8 py-6 scrollbar-hide">
              {loadingSuggestions ? (
                <div className="flex-1 flex items-center justify-center h-full">
                  <div className="text-center">
                    <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-primary/30 border-t-primary mb-4"></div>
                    <p className="text-sm text-gray-400">Loading AI suggestions...</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-6 max-w-4xl mx-auto">
                  {messages.map((message) => (
                    <div key={message.id} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'} animate-fadeIn`}>
                      {message.type === 'user' ? (
                        <div className="bg-gradient-to-br from-primary to-blue-600 text-white rounded-2xl rounded-br-md max-w-2xl p-4 shadow-lg">
                          <p className="text-sm leading-relaxed">{message.content}</p>
                        </div>
                      ) : (
                        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl rounded-bl-md max-w-2xl p-5 space-y-4 shadow-xl">
                          <p className="text-gray-200 text-sm leading-relaxed whitespace-pre-line">{message.content}</p>

                          {/* Sentiment Data */}
                          {message.data?.sentimentScore && (
                            <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 p-4 rounded-xl border border-green-500/20">
                              <div className="flex items-center justify-between mb-3">
                                <p className="text-sm font-bold text-white">
                                  Market Sentiment
                                </p>
                                <span className="px-3 py-1 rounded-full bg-green-500/20 text-green-400 text-xs font-semibold">
                                  {message.data.sentimentScore} Bullish
                                </span>
                              </div>
                              {message.data.chartImage && (
                                <div
                                  className="h-32 bg-cover bg-center rounded-lg mb-3"
                                  style={{ backgroundImage: `url('${message.data.chartImage}')` }}
                                />
                              )}
                              <p className="text-xs text-gray-400 leading-relaxed">
                                Key drivers include positive developer updates and increased social media mentions.
                              </p>
                            </div>
                          )}

                          {/* Action Buttons for Sentiment */}
                          {message.data?.sentimentScore && (
                            <div className="flex gap-2">
                              <button className="flex-1 text-center text-xs font-semibold py-2.5 px-4 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-all duration-200">
                                View Report
                              </button>
                              <button className="flex-1 text-center text-xs font-semibold py-2.5 px-4 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-all duration-200">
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
                                    className="flex items-center gap-3 p-3 bg-white/5 rounded-lg border border-white/10 cursor-pointer hover:border-accent-cyan/50 hover:bg-white/10 transition-all duration-200 group"
                                  >
                                    <span className={`material-symbols-outlined text-lg ${getTaskStatusColor(task.status)}`}>
                                      {getTaskStatusIcon(task.status)}
                                    </span>
                                    <span className="flex-grow text-sm font-medium text-gray-200 group-hover:text-white">{task.title}</span>
                                    <span className="material-symbols-outlined text-gray-400 group-hover:text-accent-cyan transition-colors">chevron_right</span>
                                  </li>
                                ))}
                              </ul>
                              <button className="w-full text-center text-sm font-bold py-3 px-4 rounded-lg bg-gradient-to-r from-accent-cyan to-primary text-white hover:shadow-lg hover:shadow-accent-cyan/20 transition-all duration-200">
                                Approve & Execute Strategy
                              </button>
                            </>
                          )}

                          {/* Suggested Goals */}
                          {message.suggestedGoals && message.suggestedGoals.length > 0 && (
                            <div className="space-y-3">
                              <div className="flex items-center gap-2">
                                <span className="material-symbols-outlined text-accent-cyan text-lg">lightbulb</span>
                                <p className="text-sm font-bold text-white">Suggested Goals</p>
                              </div>
                              <div className="grid grid-cols-1 gap-2">
                                {message.suggestedGoals.map((goal, index) => (
                                  <div
                                    key={index}
                                    onClick={() => handleGoalClick(goal)}
                                    className="group flex items-start gap-3 p-3 rounded-lg bg-gradient-to-r from-primary/10 to-accent-cyan/10 border border-primary/20 hover:border-accent-cyan/50 hover:from-primary/20 hover:to-accent-cyan/20 transition-all duration-200 cursor-pointer"
                                  >
                                    <div className="flex items-center justify-center size-6 rounded-full bg-accent-cyan/20 shrink-0 mt-0.5">
                                      <span className="material-symbols-outlined text-accent-cyan text-sm">arrow_forward</span>
                                    </div>
                                    <p className="text-sm text-gray-300 group-hover:text-white leading-relaxed flex-1">
                                      {goal}
                                    </p>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Input Area */}
            <div className="px-8 pb-6 pt-4 bg-gradient-to-t from-[#0a0e1a]/80 to-transparent backdrop-blur-sm">
              {/* Quick Actions */}
              <div className="flex justify-center mb-4">
                <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full p-1.5 shadow-lg">
                  <button 
                    onClick={handleMarketOverview}
                    disabled={marketOverviewLoading}
                    className="flex items-center gap-2 text-gray-300 hover:text-white text-xs font-semibold px-4 py-2 rounded-full hover:bg-white/10 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <span className="material-symbols-outlined text-base">
                      {marketOverviewLoading ? 'hourglass_top' : 'insights'}
                    </span>
                    {marketOverviewLoading ? 'Loading...' : 'Market Overview'}
                  </button>
                  <div className="h-6 w-px bg-white/10" />
                  <button 
                    onClick={handleDiagnostics}
                    disabled={diagnosticsLoading}
                    className="flex items-center gap-2 text-gray-300 hover:text-white text-xs font-semibold px-4 py-2 rounded-full hover:bg-white/10 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <span className="material-symbols-outlined text-base">
                      {diagnosticsLoading ? 'hourglass_top' : 'build_circle'}
                    </span>
                    {diagnosticsLoading ? 'Loading...' : 'Run Diagnostics'}
                  </button>
                  <div className="h-6 w-px bg-white/10" />
                  <button 
                    onClick={handlePortfolioActivity}
                    disabled={portfolioLoading}
                    className="flex items-center gap-2 text-gray-300 hover:text-white text-xs font-semibold px-4 py-2 rounded-full hover:bg-white/10 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <span className="material-symbols-outlined text-base">
                      {portfolioLoading ? 'hourglass_top' : 'donut_large'}
                    </span>
                    {portfolioLoading ? 'Loading...' : 'Portfolio Activity'}
                  </button>
                </div>
              </div>

              {/* Text Input */}
              <div className="relative max-w-4xl mx-auto">
                <input
                  className="w-full bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl py-4 pl-6 pr-14 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all duration-200 shadow-lg"
                  placeholder="Ask me anything about your portfolio, market trends, or trading strategies..."
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                />
                <button
                  onClick={handleSendMessage}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2.5 rounded-xl bg-gradient-to-r from-primary to-blue-600 hover:shadow-lg hover:shadow-primary/30 transition-all duration-200 disabled:opacity-50"
                  disabled={!inputValue.trim()}
                >
                  <span className="material-symbols-outlined text-white text-xl">send</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Panel */}
          {rightPanelOpen && (
            <aside className="w-96 bg-white/5 backdrop-blur-xl border-l border-white/10 flex flex-col overflow-hidden animate-slideInRight">
              {/* Panel Header */}
              <div className="flex items-center justify-between p-6 border-b border-white/10">
                <h3 className="text-lg font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                  Task Details
                </h3>
                <button
                  onClick={() => setRightPanelOpen(false)}
                  className="text-gray-400 hover:text-white transition-colors p-1 hover:bg-white/10 rounded-lg"
                >
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>

              {/* Panel Content */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide">
                {/* Task Header */}
                <div className="flex items-start gap-4 p-4 rounded-xl bg-gradient-to-br from-primary/20 to-accent-cyan/10 border border-primary/30">
                  <div className="flex items-center justify-center rounded-xl bg-gradient-to-br from-accent-cyan to-primary shrink-0 size-14 shadow-lg">
                    <span className="material-symbols-outlined text-white text-2xl">shopping_cart</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-base font-bold text-white mb-1">Place buy order for 1500 QBC</p>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-1 rounded-full bg-yellow-500/20 text-yellow-400 text-xs font-semibold">
                        Pending Approval
                      </span>
                    </div>
                  </div>
                </div>

                {/* Tabs */}
                <div className="flex border-b border-white/10">
                  <button className="flex-1 py-3 text-sm font-semibold text-accent-cyan border-b-2 border-accent-cyan">
                    Details
                  </button>
                  <button className="flex-1 py-3 text-sm font-semibold text-gray-400 hover:text-white transition-colors">
                    Preview
                  </button>
                  <button className="flex-1 py-3 text-sm font-semibold text-gray-400 hover:text-white transition-colors">
                    Risk
                  </button>
                </div>

                {/* Details */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 rounded-lg bg-white/5">
                    <span className="text-sm text-gray-400">Order Size</span>
                    <span className="text-sm font-semibold text-white">{taskDetails.orderSize}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 rounded-lg bg-white/5">
                    <span className="text-sm text-gray-400">Target Price</span>
                    <span className="text-sm font-semibold text-white">{taskDetails.targetPrice}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 rounded-lg bg-white/5">
                    <span className="text-sm text-gray-400">Estimated Value</span>
                    <span className="text-sm font-semibold text-white">{taskDetails.estimatedValue}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 rounded-lg bg-white/5">
                    <span className="text-sm text-gray-400">Estimated Fees</span>
                    <span className="text-sm font-semibold text-white">{taskDetails.estimatedFees}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 rounded-lg bg-white/5">
                    <span className="text-sm text-gray-400">Max Slippage</span>
                    <span className="text-sm font-semibold text-white">{taskDetails.maxSlippage}</span>
                  </div>
                </div>

                {/* Projected Impact */}
                <div className="p-4 rounded-xl bg-gradient-to-br from-purple-500/10 to-blue-500/10 border border-purple-500/20">
                  <p className="text-sm font-bold text-white mb-3">Projected Impact</p>
                  <div
                    className="h-40 bg-cover bg-center rounded-lg"
                    style={{
                      backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAmVbnx1WhWvYmCLxYxOIa1AY9rIHXb9_MxFlwZXKy3dc7MKILHYNwgI_2e6X8p_2dBetAsEV0iBFbXxWVZz5YuMe2nCU5d9U7qcyoaFu7AkXE4gdE5bd2h0Wje1nruQnnt_xTrRGqiMOa5G20NtRLQQoshu44uL9DG0kBPb00cB8zJCwByMTJ_EEi6qviJ7xhcU4Rv_mfQReQvhM3v-zKysfI66bBJ1FKY8__BnMyQWcHKqfc5rSvfTtZJJ_v6aJ5R6vfNDz_T-d-N")'
                    }}
                  />
                </div>
              </div>

              {/* Panel Footer */}
              <div className="p-6 border-t border-white/10 bg-gradient-to-t from-black/20 to-transparent">
                <div className="flex gap-3">
                  <button className="flex-1 text-center font-bold py-3 px-4 rounded-xl bg-white/5 text-white hover:bg-white/10 border border-white/10 transition-all duration-200">
                    Decline
                  </button>
                  <button className="flex-1 text-center font-bold py-3 px-4 rounded-xl bg-gradient-to-r from-accent-cyan to-primary text-white hover:shadow-lg hover:shadow-primary/30 transition-all duration-200">
                    Approve Task
                  </button>
                </div>
              </div>
            </aside>
          )}
        </div>
      </main>
    </div>
  );
};

export default AgentConsole;
