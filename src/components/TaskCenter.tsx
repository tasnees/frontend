import React, { useState } from 'react';

// Types
interface Task {
  id: string;
  goal: string;
  status: 'SCHEDULED' | 'IN_PROGRESS' | 'COMPLETED' | 'FAILED';
  steps: any[];
  created_at: string;
  updated_at: string;
  logs: string[];
}

type FilterType = 'all' | 'SCHEDULED' | 'IN_PROGRESS' | 'COMPLETED' | 'FAILED';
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
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  // Fetch tasks on component mount
  React.useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    setIsLoading(true);
    setError('');

    try {
      const token = localStorage.getItem('access_token');
      const response = await fetch('http://172.105.43.228:8001/tasks?limit=50&offset=0', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { 'Authorization': `Bearer ${token}` } : {})
        }
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.detail || `HTTP ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();
      setTasks(Array.isArray(data) ? data : []);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch tasks');
      setTasks([]);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.goal.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = selectedFilter === 'all' || task.status === selectedFilter;
    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'COMPLETED': return 'from-green-500/20 to-emerald-500/20 border-green-500/30';
      case 'IN_PROGRESS': return 'from-blue-500/20 to-cyan-500/20 border-blue-500/30';
      case 'SCHEDULED': return 'from-purple-500/20 to-pink-500/20 border-purple-500/30';
      case 'FAILED': return 'from-red-500/20 to-orange-500/20 border-red-500/30';
      default: return 'from-gray-500/20 to-gray-600/20 border-gray-500/30';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'COMPLETED': return 'check_circle';
      case 'IN_PROGRESS': return 'pending';
      case 'SCHEDULED': return 'schedule';
      case 'FAILED': return 'error';
      default: return 'help';
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'COMPLETED': return 'bg-green-500/20 text-green-400';
      case 'IN_PROGRESS': return 'bg-blue-500/20 text-blue-400';
      case 'SCHEDULED': return 'bg-purple-500/20 text-purple-400';
      case 'FAILED': return 'bg-red-500/20 text-red-400';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getTasksByStatus = (status: FilterType) => {
    if (status === 'all') return filteredTasks;
    return filteredTasks.filter(task => task.status === status);
  };

  return (
    <div className="flex h-screen w-full bg-gradient-to-br from-[#0a0e1a] via-[#111827] to-[#0f1419] text-white overflow-hidden">
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="relative bg-gradient-to-r from-primary/20 via-accent-cyan/10 to-primary/20 border-b border-white/10 backdrop-blur-xl">
          <div className="flex items-center justify-between px-8 py-4">
            <div>
              <h1 className="text-lg font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                Task Center
              </h1>
              <p className="text-xs text-gray-400 mt-1">Monitor and manage all AI-driven tasks</p>
            </div>
            <div className="flex items-center gap-4">
              {/* Search */}
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search tasks..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-64 bg-white/5 border border-white/10 rounded-lg py-2 px-4 pl-10 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all duration-200"
                />
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg">search</span>
              </div>

              {/* View Toggle */}
              <div className="flex items-center gap-2 p-1 rounded-lg bg-white/5 border border-white/10">
                <button
                  onClick={() => setViewType('kanban')}
                  className={`p-2 rounded-md transition-all duration-200 ${
                    viewType === 'kanban' ? 'bg-primary text-white' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <span className="material-symbols-outlined text-lg">view_kanban</span>
                </button>
                <button
                  onClick={() => setViewType('table')}
                  className={`p-2 rounded-md transition-all duration-200 ${
                    viewType === 'table' ? 'bg-primary text-white' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <span className="material-symbols-outlined text-lg">table_rows</span>
                </button>
              </div>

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
            {(['all', 'SCHEDULED', 'IN_PROGRESS', 'COMPLETED', 'FAILED'] as FilterType[]).map((filter) => (
              <button
                key={filter}
                onClick={() => setSelectedFilter(filter)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  selectedFilter === filter
                    ? 'bg-gradient-to-r from-accent-cyan to-primary text-white shadow-lg shadow-accent-cyan/20'
                    : 'bg-white/5 text-gray-300 hover:bg-white/10 border border-white/10'
                }`}
              >
                {filter === 'all' ? 'All Tasks' : filter.replace('_', ' ')}
                <span className="ml-2 px-2 py-0.5 rounded-full bg-white/10 text-xs">
                  {filter === 'all' ? filteredTasks.length : getTasksByStatus(filter).length}
                </span>
              </button>
            ))}
          </div>
        </header>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-8 py-6 scrollbar-hide">
          {/* Error Message */}
          {error && (
            <div className="max-w-7xl mx-auto mb-6">
              <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20">
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-red-400 text-xl">error</span>
                  <p className="text-sm text-red-400">{error}</p>
                </div>
              </div>
            </div>
          )}

          {/* Loading State */}
          {isLoading && (
            <div className="flex items-center justify-center py-12">
              <div className="flex items-center gap-3">
                <div className="size-8 border-4 border-accent-cyan/30 border-t-accent-cyan rounded-full animate-spin"></div>
                <p className="text-gray-400">Loading tasks...</p>
              </div>
            </div>
          )}

          {/* Empty State */}
          {!isLoading && !error && filteredTasks.length === 0 && (
            <div className="flex flex-col items-center justify-center py-12">
              <span className="material-symbols-outlined text-gray-600 text-6xl mb-4">task_alt</span>
              <p className="text-gray-400 text-lg">No tasks found</p>
            </div>
          )}

          {/* Kanban View */}
          {!isLoading && viewType === 'kanban' && filteredTasks.length > 0 && (
            <div className="max-w-7xl mx-auto grid grid-cols-4 gap-6">
              {(['SCHEDULED', 'IN_PROGRESS', 'COMPLETED', 'FAILED'] as const).map((status) => (
                <div key={status} className="flex flex-col">
                  <div className="mb-4 p-3 rounded-lg bg-white/5 border border-white/10">
                    <h3 className="text-sm font-bold text-white">{status.replace('_', ' ')}</h3>
                    <p className="text-xs text-gray-400 mt-1">{getTasksByStatus(status).length} tasks</p>
                  </div>
                  <div className="space-y-3 flex-1">
                    {getTasksByStatus(status).map((task) => (
                      <div
                        key={task.id}
                        onClick={() => {
                          setSelectedTask(task);
                          setIsPanelOpen(true);
                        }}
                        className={`p-4 rounded-xl bg-gradient-to-br ${getStatusColor(task.status)} backdrop-blur-xl border cursor-pointer hover:scale-[1.02] transition-all duration-200 group`}
                      >
                        <div className="flex items-start gap-3 mb-3">
                          <span className={`material-symbols-outlined text-xl ${getStatusBadge(task.status).split(' ')[1]}`}>
                            {getStatusIcon(task.status)}
                          </span>
                          <div className="flex-1">
                            <h4 className="text-sm font-bold text-white group-hover:text-accent-cyan transition-colors line-clamp-2">
                              {task.goal}
                            </h4>
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-xs text-gray-400">
                          <span>{task.steps.length} steps</span>
                          <span>{formatDate(task.created_at)}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Table View */}
          {!isLoading && viewType === 'table' && filteredTasks.length > 0 && (
            <div className="max-w-7xl mx-auto">
              <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl overflow-hidden">
                <table className="w-full">
                  <thead className="bg-white/5 border-b border-white/10">
                    <tr>
                      <th className="text-left py-3 px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Task</th>
                      <th className="text-left py-3 px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Status</th>
                      <th className="text-left py-3 px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Steps</th>
                      <th className="text-left py-3 px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Created</th>
                      <th className="text-left py-3 px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Updated</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {filteredTasks.map((task) => (
                      <tr
                        key={task.id}
                        onClick={() => {
                          setSelectedTask(task);
                          setIsPanelOpen(true);
                        }}
                        className="hover:bg-white/5 cursor-pointer transition-colors"
                      >
                        <td className="py-3 px-4">
                          <p className="text-sm font-semibold text-white">{task.goal}</p>
                        </td>
                        <td className="py-3 px-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusBadge(task.status)}`}>
                            {task.status.replace('_', ' ')}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <span className="text-sm text-gray-400">{task.steps.length}</span>
                        </td>
                        <td className="py-3 px-4">
                          <span className="text-sm text-gray-400">{formatDate(task.created_at)}</span>
                        </td>
                        <td className="py-3 px-4">
                          <span className="text-sm text-gray-400">{formatDate(task.updated_at)}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Right Panel */}
      {isPanelOpen && selectedTask && (
        <div className="w-96 border-l border-white/10 bg-gradient-to-br from-[#1a1f2e] to-[#0f1419] flex flex-col">
          <div className="p-6 border-b border-white/10">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-white">Task Details</h2>
              <button
                onClick={() => setIsPanelOpen(false)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="flex items-center gap-3">
              <span className={`material-symbols-outlined text-2xl ${getStatusBadge(selectedTask.status).split(' ')[1]}`}>
                {getStatusIcon(selectedTask.status)}
              </span>
              <div className="flex-1">
                <h3 className="text-base font-bold text-white">{selectedTask.goal}</h3>
                <span className={`inline-block mt-1 px-3 py-1 rounded-full text-xs font-semibold ${getStatusBadge(selectedTask.status)}`}>
                  {selectedTask.status.replace('_', ' ')}
                </span>
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide">
            {/* Timestamps */}
            <div className="space-y-3">
              <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                <p className="text-xs text-gray-400 mb-1">Created</p>
                <p className="text-sm text-white">{formatDate(selectedTask.created_at)}</p>
              </div>
              <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                <p className="text-xs text-gray-400 mb-1">Last Updated</p>
                <p className="text-sm text-white">{formatDate(selectedTask.updated_at)}</p>
              </div>
            </div>

            {/* Steps */}
            <div>
              <h4 className="text-sm font-bold text-white mb-3">Steps ({selectedTask.steps.length})</h4>
              <div className="space-y-2">
                {selectedTask.steps.map((step, index) => (
                  <div key={step.id} className="p-3 rounded-lg bg-white/5 border border-white/10">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-semibold text-accent-cyan">Step {index + 1}</span>
                      <span className={`px-2 py-0.5 rounded-full text-xs ${
                        step.status === 'COMPLETED' ? 'bg-green-500/20 text-green-400' :
                        step.status === 'FAILED' ? 'bg-red-500/20 text-red-400' :
                        'bg-blue-500/20 text-blue-400'
                      }`}>
                        {step.status}
                      </span>
                    </div>
                    <p className="text-xs text-gray-300">{step.type}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Logs */}
            {selectedTask.logs && selectedTask.logs.length > 0 && (
              <div>
                <h4 className="text-sm font-bold text-white mb-3">Logs</h4>
                <div className="space-y-1 p-3 rounded-lg bg-black/30 border border-white/10 max-h-64 overflow-y-auto scrollbar-hide">
                  {selectedTask.logs.map((log, index) => (
                    <p key={index} className="text-xs text-gray-400 font-mono">{log}</p>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskCenter;
