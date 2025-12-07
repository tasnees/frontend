import React, { useState } from 'react';

// Types
interface Task {
  id: string;
  title: string;
  goal: string;
  status: 'scheduled' | 'in-progress' | 'completed' | 'failed';
  timestamp: string;
  timestampLabel: string;
  details?: TaskDetails;
}

interface TaskDetails {
  objective: string;
  strategy: string;
  failureAnalysis?: string;
  successMetrics?: string;
}

type FilterType = 'all' | 'scheduled' | 'in-progress' | 'completed' | 'failed';
type ViewType = 'kanban' | 'table';

interface TaskCenterProps {
  onNavigate?: (page: string) => void;
}

const TaskCenter: React.FC<TaskCenterProps> = ({ onNavigate }) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedFilter, setSelectedFilter] = useState<FilterType>('all');
  const [viewType, setViewType] = useState<ViewType>('kanban');
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [isPanelOpen, setIsPanelOpen] = useState<boolean>(false);

  const [tasks] = useState<Task[]>([
    {
      id: '1',
      title: 'Analyze Q4 Market Trends',
      goal: 'Identify Growth Sectors',
      status: 'scheduled',
      timestamp: '2024-10-01 09:00',
      timestampLabel: 'Scheduled for',
      details: {
        objective: 'Analyze market trends for Q4 to identify potential growth sectors.',
        strategy: 'Utilize historical data and ML models to predict sector performance.',
      }
    },
    {
      id: '2',
      title: 'Generate Weekly Performance Report',
      goal: 'Stakeholder Update',
      status: 'scheduled',
      timestamp: '2024-08-05 17:00',
      timestampLabel: 'Scheduled for',
      details: {
        objective: 'Create comprehensive weekly report for stakeholders.',
        strategy: 'Aggregate data from all trading activities and portfolio changes.',
      }
    },
    {
      id: '3',
      title: 'Rebalance Portfolio Q3',
      goal: 'Maximize Growth',
      status: 'in-progress',
      timestamp: '2024-07-28 11:45',
      timestampLabel: 'Started',
      details: {
        objective: 'Rebalance portfolio to maximize growth potential for Q3.',
        strategy: 'Analyze current allocations and market conditions to optimize positions.',
      }
    },
    {
      id: '4',
      title: 'Execute Trade Order #84321',
      goal: 'Capitalize on Volatility',
      status: 'completed',
      timestamp: '2024-07-27 15:20',
      timestampLabel: 'Completed',
      details: {
        objective: 'Execute trade order to capitalize on market volatility.',
        strategy: 'Place limit orders at optimal price points based on technical analysis.',
        successMetrics: 'Trade executed successfully with 2.3% profit margin.',
      }
    },
    {
      id: '5',
      title: 'Risk Assessment for Crypto Assets',
      goal: 'Mitigate Portfolio Risk',
      status: 'completed',
      timestamp: '2024-07-26 10:05',
      timestampLabel: 'Completed',
      details: {
        objective: 'Assess risk levels across all cryptocurrency holdings.',
        strategy: 'Use volatility metrics and correlation analysis to identify risk factors.',
        successMetrics: 'Identified 3 high-risk positions and recommended rebalancing.',
      }
    },
    {
      id: '6',
      title: 'Fetch API Data from Exchange',
      goal: 'Data Synchronization',
      status: 'failed',
      timestamp: '2024-07-25 08:30',
      timestampLabel: 'Failed at',
      details: {
        objective: 'Synchronize latest market data from cryptocurrency exchange.',
        strategy: 'Connect to exchange API and retrieve real-time pricing information.',
        failureAnalysis: 'API rate limit exceeded. Retry scheduled with exponential backoff.',
      }
    },
  ]);

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.goal.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = selectedFilter === 'all' || task.status === selectedFilter;
    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled':
        return 'bg-yellow-500/20 text-yellow-400';
      case 'in-progress':
        return 'bg-blue-500/20 text-blue-400';
      case 'completed':
        return 'bg-green-500/20 text-green-400';
      case 'failed':
        return 'bg-red-500/20 text-red-400';
      default:
        return 'bg-gray-500/20 text-gray-400';
    }
  };

  return (
    <div className="flex h-screen w-full bg-gradient-to-br from-[#0a0e1a] via-[#111827] to-[#0f1419] text-white overflow-hidden">
      {/* Main Content - Full Width */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Enhanced Header with Gradient */}
        <header className="relative bg-gradient-to-r from-primary/20 via-accent-cyan/10 to-primary/20 border-b border-white/10 backdrop-blur-xl">
          <div className="flex items-center justify-between px-8 py-4">
            {/* Left: Title & Stats */}
            <div className="flex items-center gap-6">
              <div>
                <h1 className="text-lg font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                  Task Center
                </h1>
                <div className="flex items-center gap-4 text-xs mt-1">
                  <span className="text-gray-400">{filteredTasks.length} tasks</span>
                  <span className="text-gray-400">|</span>
                  <span className="text-green-400">{filteredTasks.filter(t => t.status === 'completed').length} completed</span>
                  <span className="text-gray-400">|</span>
                  <span className="text-blue-400">{filteredTasks.filter(t => t.status === 'in-progress').length} in progress</span>
                </div>
              </div>
            </div>

            {/* Right: Search & Actions */}
            <div className="flex items-center gap-3">
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg">search</span>
                <input
                  className="w-80 bg-white/5 backdrop-blur-xl border border-white/10 rounded-lg py-2.5 pl-10 pr-4 text-white placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all duration-200"
                  placeholder="Search tasks..."
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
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

          {/* Filter Pills */}
          <div className="px-8 pb-3 flex items-center gap-3 overflow-x-auto scrollbar-hide">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider shrink-0">Filter:</span>
            {(['all', 'scheduled', 'in-progress', 'completed', 'failed'] as FilterType[]).map((filter) => (
              <button
                key={filter}
                onClick={() => setSelectedFilter(filter)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 shrink-0 ${
                  selectedFilter === filter
                    ? 'bg-gradient-to-r from-accent-cyan to-primary text-white shadow-lg shadow-accent-cyan/20'
                    : 'bg-white/5 text-gray-300 hover:bg-white/10 border border-white/10'
                }`}
              >
                {filter.charAt(0).toUpperCase() + filter.slice(1).replace('-', ' ')}
              </button>
            ))}
            <div className="h-6 w-px bg-white/10 mx-2"></div>
            <button
              onClick={() => setViewType(viewType === 'kanban' ? 'table' : 'kanban')}
              className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 hover:text-white text-xs font-medium transition-all duration-200"
            >
              <span className="material-symbols-outlined text-sm">
                {viewType === 'kanban' ? 'view_kanban' : 'table_rows'}
              </span>
              {viewType === 'kanban' ? 'Kanban' : 'Table'}
            </button>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto px-8 py-6 scrollbar-hide">
          {viewType === 'kanban' ? (
            <div className="grid grid-cols-4 gap-6">
              {/* Scheduled Column */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2 mb-2">
                  <div className="size-2 rounded-full bg-yellow-400"></div>
                  <h3 className="text-sm font-bold text-white">Scheduled</h3>
                  <span className="ml-auto text-xs text-gray-400">
                    {filteredTasks.filter(t => t.status === 'scheduled').length}
                  </span>
                </div>
                {filteredTasks.filter(t => t.status === 'scheduled').map((task) => (
                  <div
                    key={task.id}
                    onClick={() => {
                      setSelectedTask(task);
                      setIsPanelOpen(true);
                    }}
                    className="p-4 rounded-xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-yellow-400/50 hover:bg-white/10 transition-all duration-200 cursor-pointer group"
                  >
                    <h4 className="text-sm font-semibold text-white mb-2 group-hover:text-yellow-400 transition-colors">
                      {task.title}
                    </h4>
                    <p className="text-xs text-gray-400 mb-3">{task.goal}</p>
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <span className="material-symbols-outlined text-sm">schedule</span>
                      <span>{task.timestamp}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* In Progress Column */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2 mb-2">
                  <div className="size-2 rounded-full bg-blue-400 animate-pulse"></div>
                  <h3 className="text-sm font-bold text-white">In Progress</h3>
                  <span className="ml-auto text-xs text-gray-400">
                    {filteredTasks.filter(t => t.status === 'in-progress').length}
                  </span>
                </div>
                {filteredTasks.filter(t => t.status === 'in-progress').map((task) => (
                  <div
                    key={task.id}
                    onClick={() => {
                      setSelectedTask(task);
                      setIsPanelOpen(true);
                    }}
                    className="p-4 rounded-xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-blue-400/50 hover:bg-white/10 transition-all duration-200 cursor-pointer group"
                  >
                    <h4 className="text-sm font-semibold text-white mb-2 group-hover:text-blue-400 transition-colors">
                      {task.title}
                    </h4>
                    <p className="text-xs text-gray-400 mb-3">{task.goal}</p>
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <span className="material-symbols-outlined text-sm">hourglass_top</span>
                      <span>{task.timestamp}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Completed Column */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2 mb-2">
                  <div className="size-2 rounded-full bg-green-400"></div>
                  <h3 className="text-sm font-bold text-white">Completed</h3>
                  <span className="ml-auto text-xs text-gray-400">
                    {filteredTasks.filter(t => t.status === 'completed').length}
                  </span>
                </div>
                {filteredTasks.filter(t => t.status === 'completed').map((task) => (
                  <div
                    key={task.id}
                    onClick={() => {
                      setSelectedTask(task);
                      setIsPanelOpen(true);
                    }}
                    className="p-4 rounded-xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-green-400/50 hover:bg-white/10 transition-all duration-200 cursor-pointer group"
                  >
                    <h4 className="text-sm font-semibold text-white mb-2 group-hover:text-green-400 transition-colors">
                      {task.title}
                    </h4>
                    <p className="text-xs text-gray-400 mb-3">{task.goal}</p>
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <span className="material-symbols-outlined text-sm">check_circle</span>
                      <span>{task.timestamp}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Failed Column */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2 mb-2">
                  <div className="size-2 rounded-full bg-red-400"></div>
                  <h3 className="text-sm font-bold text-white">Failed</h3>
                  <span className="ml-auto text-xs text-gray-400">
                    {filteredTasks.filter(t => t.status === 'failed').length}
                  </span>
                </div>
                {filteredTasks.filter(t => t.status === 'failed').map((task) => (
                  <div
                    key={task.id}
                    onClick={() => {
                      setSelectedTask(task);
                      setIsPanelOpen(true);
                    }}
                    className="p-4 rounded-xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-red-400/50 hover:bg-white/10 transition-all duration-200 cursor-pointer group"
                  >
                    <h4 className="text-sm font-semibold text-white mb-2 group-hover:text-red-400 transition-colors">
                      {task.title}
                    </h4>
                    <p className="text-xs text-gray-400 mb-3">{task.goal}</p>
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <span className="material-symbols-outlined text-sm">error</span>
                      <span>{task.timestamp}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl overflow-hidden">
              <table className="w-full">
                <thead className="bg-white/5 border-b border-white/10">
                  <tr>
                    <th className="text-left px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Task</th>
                    <th className="text-left px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Goal</th>
                    <th className="text-left px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Status</th>
                    <th className="text-left px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Timestamp</th>
                    <th className="text-right px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {filteredTasks.map((task) => (
                    <tr key={task.id} className="hover:bg-white/5 transition-colors">
                      <td className="px-6 py-4">
                        <p className="text-sm font-medium text-white">{task.title}</p>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm text-gray-400">{task.goal}</p>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(task.status)}`}>
                          {task.status.charAt(0).toUpperCase() + task.status.slice(1).replace('-', ' ')}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm text-gray-400">{task.timestamp}</p>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button
                          onClick={() => {
                            setSelectedTask(task);
                            setIsPanelOpen(true);
                          }}
                          className="text-accent-cyan hover:text-white transition-colors"
                        >
                          <span className="material-symbols-outlined">chevron_right</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>

      {/* Right Panel */}
      {isPanelOpen && selectedTask && (
        <aside className="w-96 bg-white/5 backdrop-blur-xl border-l border-white/10 flex flex-col overflow-hidden animate-slideInRight">
          {/* Panel Header */}
          <div className="flex items-center justify-between p-6 border-b border-white/10">
            <h3 className="text-lg font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Task Details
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
            {/* Task Header */}
            <div className="p-4 rounded-xl bg-gradient-to-br from-primary/20 to-accent-cyan/10 border border-primary/30">
              <h4 className="text-base font-bold text-white mb-2">{selectedTask.title}</h4>
              <p className="text-sm text-gray-300 mb-3">{selectedTask.goal}</p>
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(selectedTask.status)}`}>
                {selectedTask.status.charAt(0).toUpperCase() + selectedTask.status.slice(1).replace('-', ' ')}
              </span>
            </div>

            {/* Details */}
            {selectedTask.details && (
              <div className="space-y-4">
                <div className="p-4 rounded-lg bg-white/5">
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Objective</p>
                  <p className="text-sm text-gray-200">{selectedTask.details.objective}</p>
                </div>
                <div className="p-4 rounded-lg bg-white/5">
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Strategy</p>
                  <p className="text-sm text-gray-200">{selectedTask.details.strategy}</p>
                </div>
                {selectedTask.details.successMetrics && (
                  <div className="p-4 rounded-lg bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-500/20">
                    <p className="text-xs font-semibold text-green-400 uppercase tracking-wider mb-2">Success Metrics</p>
                    <p className="text-sm text-gray-200">{selectedTask.details.successMetrics}</p>
                  </div>
                )}
                {selectedTask.details.failureAnalysis && (
                  <div className="p-4 rounded-lg bg-gradient-to-br from-red-500/10 to-orange-500/10 border border-red-500/20">
                    <p className="text-xs font-semibold text-red-400 uppercase tracking-wider mb-2">Failure Analysis</p>
                    <p className="text-sm text-gray-200">{selectedTask.details.failureAnalysis}</p>
                  </div>
                )}
              </div>
            )}

            {/* Timestamp */}
            <div className="p-4 rounded-lg bg-white/5">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">{selectedTask.timestampLabel}</p>
              <p className="text-sm text-white">{selectedTask.timestamp}</p>
            </div>
          </div>

          {/* Panel Footer */}
          <div className="p-6 border-t border-white/10 bg-gradient-to-t from-black/20 to-transparent">
            <div className="flex gap-3">
              <button className="flex-1 text-center font-bold py-3 px-4 rounded-xl bg-white/5 text-white hover:bg-white/10 border border-white/10 transition-all duration-200">
                Archive
              </button>
              <button className="flex-1 text-center font-bold py-3 px-4 rounded-xl bg-gradient-to-r from-accent-cyan to-primary text-white hover:shadow-lg hover:shadow-primary/30 transition-all duration-200">
                View Logs
              </button>
            </div>
          </div>
        </aside>
      )}
    </div>
  );
};

export default TaskCenter;
