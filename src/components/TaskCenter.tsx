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

const TaskCenter: React.FC = () => {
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
      goal: 'Real-time Price Update',
      status: 'failed',
      timestamp: '2024-07-28 14:01',
      timestampLabel: 'Failed',
      details: {
        objective: 'To maintain an up-to-date portfolio valuation, the agent initiated this task to fetch the latest pricing data for all assets from the primary exchange API.',
        strategy: 'The agent planned to make a series of GET requests to the exchange\'s `/v3/ticker/price` endpoint for each asset pair in the portfolio. Data was to be aggregated and stored locally before triggering a portfolio re-evaluation task.',
        failureAnalysis: 'The task failed due to a `429 Too Many Requests` error from the API endpoint. This indicates the agent exceeded the exchange\'s rate limit. The retry mechanism also failed as it did not implement an exponential backoff strategy.',
      }
    },
  ]);

  const getTasksByStatus = (status: string): Task[] => {
    return tasks.filter(task => task.status === status);
  };

  const getTaskCounts = () => {
    return {
      scheduled: tasks.filter(t => t.status === 'scheduled').length,
      'in-progress': tasks.filter(t => t.status === 'in-progress').length,
      completed: tasks.filter(t => t.status === 'completed').length,
      failed: tasks.filter(t => t.status === 'failed').length,
      active: tasks.filter(t => t.status === 'in-progress' || t.status === 'scheduled').length,
    };
  };

  const handleTaskClick = (task: Task) => {
    setSelectedTask(task);
    setIsPanelOpen(true);
  };

  const counts = getTaskCounts();

  return (
    <div className="flex h-screen w-full">
      {/* Sidebar */}
      <aside className="flex w-64 flex-col border-r border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-4">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3 px-2">
            <div
              className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10"
              style={{
                backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDX1xBEKWsdmWY-BpDgaA2Pnr4VzbLcphLgoV1wwMEYj0Cdk0phj-fe1Yn2kbgGpjM3u4qCRkXWu7q4DyCRVN0s9ICXUFOF6JYqtdax8GZ3jxUoWyJmC_kz7InuoMl89jRfpCoMH43RBD5cI9dr9HEwBCVVCkWN1-MmcJH_UvNnEXo2t9lIglhimapO4j1KbV8P63xJxOL79Gu8acp6zG69TmjEmymlZBvp1yt0XfApTY2a_x9FixfNpA8tAb0UtH9NNJI5VKKrsLq8")'
              }}
            />
            <div className="flex flex-col">
              <h1 className="text-text-light-primary dark:text-dark-primary text-base font-bold leading-normal">
                Qubic AI
              </h1>
              <p className="text-text-light-secondary dark:text-dark-secondary text-sm font-normal leading-normal">
                Financial Agent
              </p>
            </div>
          </div>
          <nav className="mt-4 flex flex-col gap-2">
            <a className="flex items-center gap-3 rounded-lg px-3 py-2 text-text-light-secondary dark:text-dark-secondary hover:bg-primary/20 hover:text-primary">
              <span className="material-symbols-outlined !text-2xl">dashboard</span>
              <p className="text-sm font-medium leading-normal">Dashboard</p>
            </a>
            <a className="flex items-center gap-3 rounded-lg bg-primary/20 px-3 py-2 text-primary">
              <span className="material-symbols-outlined !text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                list_alt
              </span>
              <p className="text-sm font-medium leading-normal">Task Center</p>
            </a>
            <a className="flex items-center gap-3 rounded-lg px-3 py-2 text-text-light-secondary dark:text-dark-secondary hover:bg-primary/20 hover:text-primary">
              <span className="material-symbols-outlined !text-2xl">track_changes</span>
              <p className="text-sm font-medium leading-normal">Goals</p>
            </a>
            <a className="flex items-center gap-3 rounded-lg px-3 py-2 text-text-light-secondary dark:text-dark-secondary hover:bg-primary/20 hover:text-primary">
              <span className="material-symbols-outlined !text-2xl">analytics</span>
              <p className="text-sm font-medium leading-normal">Analytics</p>
            </a>
            <a className="flex items-center gap-3 rounded-lg px-3 py-2 text-text-light-secondary dark:text-dark-secondary hover:bg-primary/20 hover:text-primary">
              <span className="material-symbols-outlined !text-2xl">settings</span>
              <p className="text-sm font-medium leading-normal">Settings</p>
            </a>
          </nav>
        </div>
        <div className="mt-auto flex flex-col gap-1">
          <a className="flex items-center gap-3 rounded-lg px-3 py-2 text-text-light-secondary dark:text-dark-secondary hover:bg-primary/20 hover:text-primary">
            <span className="material-symbols-outlined !text-2xl">help_center</span>
            <p className="text-sm font-medium leading-normal">Help</p>
          </a>
          <a className="flex items-center gap-3 rounded-lg px-3 py-2 text-text-light-secondary dark:text-dark-secondary hover:bg-primary/20 hover:text-primary">
            <span className="material-symbols-outlined !text-2xl">logout</span>
            <p className="text-sm font-medium leading-normal">Logout</p>
          </a>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex flex-1 flex-col overflow-y-auto">
        {/* Header */}
        <header className="flex h-16 shrink-0 items-center justify-between whitespace-nowrap border-b border-border-light dark:border-border-dark px-8 bg-surface-light dark:bg-surface-dark/50 backdrop-blur-sm">
          <div className="flex items-center gap-4 text-text-light-primary dark:text-dark-primary">
            <h2 className="text-lg font-bold leading-tight">Task Center</h2>
          </div>
          <div className="flex flex-1 items-center justify-end gap-4">
            <label className="relative flex h-10 w-full max-w-sm items-center">
              <span className="material-symbols-outlined absolute left-3 !text-2xl text-text-light-secondary dark:text-dark-secondary">
                search
              </span>
              <input
                className="form-input h-full w-full rounded-lg border-none bg-background-light dark:bg-background-dark/80 pl-11 pr-4 text-sm text-text-light-primary dark:text-dark-primary placeholder:text-text-light-secondary placeholder:dark:text-dark-secondary focus:outline-none focus:ring-2 focus:ring-primary/50"
                placeholder="Search tasks by name or goal..."
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </label>
            <div className="flex gap-2">
              <button className="flex h-10 w-10 cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-background-light dark:bg-background-dark/80 text-text-light-secondary dark:text-dark-secondary hover:bg-primary/20 hover:text-primary">
                <span className="material-symbols-outlined !text-2xl">notifications</span>
              </button>
              <button className="flex h-10 w-10 cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-background-light dark:bg-background-dark/80 text-text-light-secondary dark:text-dark-secondary hover:bg-primary/20 hover:text-primary">
                <span className="material-symbols-outlined !text-2xl">chat_bubble</span>
              </button>
            </div>
            <div
              className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10"
              style={{
                backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDwJ5o1NqYepmLsn0w7WhfRiQHweBYYkldJ8kVMa1MOAbhujwC3eDwkTWuXtTc6LX2BMTiFCIEVJtTaqbk3YbMVw4-VLGWevZEITAhm4K4hcxK1vwxplidj2Sx2oNClodAjIL3oeD8-_OvUfJDkYls511lVwlm7aOSSJZBNKny6DPio0qkUlhw2ecAyjwxAz8UrZNXJWyqlT0pOiTQ7_KQzHGHORX7pywldKwY-tF6gMgbkVdE-HyT7nlhKf0lSWevNJE3nUN8xK9GV")'
              }}
            />
          </div>
        </header>

        <div className="flex flex-1">
          {/* Center Content */}
          <div className="flex flex-1 flex-col p-8">
            {/* Page Heading */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-col gap-2">
                <p className="text-3xl font-bold leading-tight tracking-tight text-text-light-primary dark:text-dark-primary">
                  All Tasks
                </p>
                <p className="text-text-light-secondary dark:text-dark-secondary text-base font-normal leading-normal">
                  Track and manage all tasks created or run by your AI agent.
                </p>
              </div>
              <div className="flex items-center gap-4">
                {/* View Toggle */}
                <div className="flex h-10 items-center justify-center rounded-lg bg-surface-light dark:bg-surface-dark p-1 border border-border-light dark:border-border-dark">
                  <button
                    onClick={() => setViewType('kanban')}
                    className={`flex h-full cursor-pointer grow items-center justify-center overflow-hidden rounded-md px-4 text-sm font-medium leading-normal ${
                      viewType === 'kanban'
                        ? 'bg-background-light dark:bg-background-dark shadow-sm text-text-light-primary dark:text-dark-primary'
                        : 'text-text-light-secondary dark:text-dark-secondary'
                    }`}
                  >
                    Kanban
                  </button>
                  <button
                    onClick={() => setViewType('table')}
                    className={`flex h-full cursor-pointer grow items-center justify-center overflow-hidden rounded-md px-4 text-sm font-medium leading-normal ${
                      viewType === 'table'
                        ? 'bg-background-light dark:bg-background-dark shadow-sm text-text-light-primary dark:text-dark-primary'
                        : 'text-text-light-secondary dark:text-dark-secondary'
                    }`}
                  >
                    Table
                  </button>
                </div>
                <button className="flex h-10 cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-lg bg-primary px-4 text-sm font-bold text-background-dark">
                  <span className="material-symbols-outlined !text-xl">add</span>
                  <span>New Task</span>
                </button>
              </div>
            </div>

            {/* Filter Chips */}
            <div className="flex gap-3 pt-6 pb-4 overflow-x-auto">
              <button
                onClick={() => setSelectedFilter('all')}
                className={`flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full px-4 text-sm font-medium leading-normal ${
                  selectedFilter === 'all'
                    ? 'border-2 border-primary/50 bg-primary/20 text-primary'
                    : 'bg-surface-light dark:bg-surface-dark text-text-light-secondary dark:text-dark-secondary hover:bg-primary/20 hover:text-primary'
                }`}
              >
                Active ({counts.active})
              </button>
              <button
                onClick={() => setSelectedFilter('completed')}
                className={`flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full px-4 text-sm font-medium leading-normal ${
                  selectedFilter === 'completed'
                    ? 'border-2 border-primary/50 bg-primary/20 text-primary'
                    : 'bg-surface-light dark:bg-surface-dark text-text-light-secondary dark:text-dark-secondary hover:bg-primary/20 hover:text-primary'
                }`}
              >
                Completed ({counts.completed})
              </button>
              <button
                onClick={() => setSelectedFilter('failed')}
                className={`flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full px-4 text-sm font-medium leading-normal ${
                  selectedFilter === 'failed'
                    ? 'border-2 border-primary/50 bg-primary/20 text-primary'
                    : 'bg-surface-light dark:bg-surface-dark text-text-light-secondary dark:text-dark-secondary hover:bg-primary/20 hover:text-primary'
                }`}
              >
                Failed ({counts.failed})
              </button>
              <button
                onClick={() => setSelectedFilter('scheduled')}
                className={`flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full px-4 text-sm font-medium leading-normal ${
                  selectedFilter === 'scheduled'
                    ? 'border-2 border-primary/50 bg-primary/20 text-primary'
                    : 'bg-surface-light dark:bg-surface-dark text-text-light-secondary dark:text-dark-secondary hover:bg-primary/20 hover:text-primary'
                }`}
              >
                Scheduled ({counts.scheduled})
              </button>
            </div>

            {/* Kanban Board */}
            <div className="grid flex-1 grid-cols-4 gap-6 pt-4">
              {/* Scheduled Column */}
              <div className="flex flex-col gap-4">
                <h3 className="text-base font-semibold text-text-light-secondary dark:text-dark-secondary flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-status-gray"></span>
                  Scheduled ({getTasksByStatus('scheduled').length})
                </h3>
                <div className="flex flex-col gap-4">
                  {getTasksByStatus('scheduled').map((task) => (
                    <div
                      key={task.id}
                      onClick={() => handleTaskClick(task)}
                      className="rounded-lg border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-4 shadow-sm hover:shadow-lg hover:border-primary/50 transition-all cursor-pointer"
                    >
                      <p className="font-semibold text-text-light-primary dark:text-dark-primary">
                        {task.title}
                      </p>
                      <p className="text-sm text-text-light-secondary dark:text-dark-secondary mt-1">
                        Goal: {task.goal}
                      </p>
                      <p className="text-xs text-text-light-secondary dark:text-dark-secondary mt-3">
                        {task.timestampLabel}: {task.timestamp}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* In Progress Column */}
              <div className="flex flex-col gap-4">
                <h3 className="text-base font-semibold text-text-light-secondary dark:text-dark-secondary flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-status-blue"></span>
                  In Progress ({getTasksByStatus('in-progress').length})
                </h3>
                <div className="flex flex-col gap-4">
                  {getTasksByStatus('in-progress').map((task) => (
                    <div
                      key={task.id}
                      onClick={() => handleTaskClick(task)}
                      className="rounded-lg border-2 border-primary/50 bg-primary/10 p-4 shadow-lg transition-all cursor-pointer"
                    >
                      <p className="font-semibold text-primary">{task.title}</p>
                      <p className="text-sm text-text-light-secondary dark:text-dark-secondary mt-1">
                        Goal: {task.goal}
                      </p>
                      <p className="text-xs text-text-light-secondary dark:text-dark-secondary mt-3">
                        {task.timestampLabel}: {task.timestamp}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Completed Column */}
              <div className="flex flex-col gap-4">
                <h3 className="text-base font-semibold text-text-light-secondary dark:text-dark-secondary flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-status-green"></span>
                  Completed ({getTasksByStatus('completed').length})
                </h3>
                <div className="flex flex-col gap-4">
                  {getTasksByStatus('completed').map((task) => (
                    <div
                      key={task.id}
                      onClick={() => handleTaskClick(task)}
                      className="rounded-lg border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-4 shadow-sm hover:shadow-lg hover:border-primary/50 transition-all cursor-pointer"
                    >
                      <p className="font-semibold text-text-light-primary dark:text-dark-primary">
                        {task.title}
                      </p>
                      <p className="text-sm text-text-light-secondary dark:text-dark-secondary mt-1">
                        Goal: {task.goal}
                      </p>
                      <p className="text-xs text-text-light-secondary dark:text-dark-secondary mt-3">
                        {task.timestampLabel}: {task.timestamp}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Failed Column */}
              <div className="flex flex-col gap-4">
                <h3 className="text-base font-semibold text-text-light-secondary dark:text-dark-secondary flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-status-red"></span>
                  Failed ({getTasksByStatus('failed').length})
                </h3>
                <div className="flex flex-col gap-4">
                  {getTasksByStatus('failed').map((task) => (
                    <div
                      key={task.id}
                      onClick={() => handleTaskClick(task)}
                      className="rounded-lg border border-status-red/50 bg-status-red/10 p-4 shadow-sm hover:shadow-lg hover:border-status-red transition-all cursor-pointer"
                    >
                      <p className="font-semibold text-status-red">{task.title}</p>
                      <p className="text-sm text-text-light-secondary dark:text-dark-secondary mt-1">
                        Goal: {task.goal}
                      </p>
                      <p className="text-xs text-text-light-secondary dark:text-dark-secondary mt-3">
                        {task.timestampLabel}: {task.timestamp}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel */}
          {isPanelOpen && selectedTask && (
            <aside className="flex w-[480px] flex-col border-l border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark">
              <div className="flex h-16 shrink-0 items-center justify-between border-b border-border-light dark:border-border-dark px-6">
                <h3 className="text-lg font-bold">Task Details</h3>
                <button
                  onClick={() => setIsPanelOpen(false)}
                  className="text-text-light-secondary dark:text-dark-secondary hover:text-primary"
                >
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>
              <div className="flex flex-1 flex-col overflow-y-auto p-6">
                <div className="flex items-start justify-between">
                  <h4 className="text-xl font-bold text-text-light-primary dark:text-dark-primary">
                    {selectedTask.title}
                  </h4>
                  <span
                    className={`ml-4 shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
                      selectedTask.status === 'failed'
                        ? 'bg-status-red/20 text-status-red'
                        : selectedTask.status === 'completed'
                        ? 'bg-status-green/20 text-status-green'
                        : selectedTask.status === 'in-progress'
                        ? 'bg-status-blue/20 text-status-blue'
                        : 'bg-status-gray/20 text-status-gray'
                    }`}
                  >
                    {selectedTask.status.charAt(0).toUpperCase() + selectedTask.status.slice(1)}
                  </span>
                </div>
                <p className="mt-1 text-sm text-text-light-secondary dark:text-dark-secondary">
                  Goal: {selectedTask.goal}
                </p>

                <div className="mt-6 flex border-b border-border-light dark:border-border-dark">
                  <button className="flex-1 border-b-2 border-primary pb-2 text-center text-sm font-semibold text-primary">
                    AI Reasoning
                  </button>
                  <button className="flex-1 pb-2 text-center text-sm font-medium text-text-light-secondary dark:text-dark-secondary hover:text-primary">
                    Inputs & Outputs
                  </button>
                  <button className="flex-1 pb-2 text-center text-sm font-medium text-text-light-secondary dark:text-dark-secondary hover:text-primary">
                    Execution Log
                  </button>
                </div>

                <div className="mt-6 space-y-4 text-sm text-text-light-primary dark:text-dark-primary leading-relaxed">
                  {selectedTask.details && (
                    <>
                      <p>
                        <strong className="font-semibold">Objective:</strong>{' '}
                        {selectedTask.details.objective}
                      </p>
                      <p>
                        <strong className="font-semibold">Strategy:</strong>{' '}
                        {selectedTask.details.strategy}
                      </p>
                      {selectedTask.details.failureAnalysis && (
                        <p>
                          <strong className="font-semibold">Failure Analysis:</strong>{' '}
                          {selectedTask.details.failureAnalysis}
                        </p>
                      )}
                      {selectedTask.details.successMetrics && (
                        <p>
                          <strong className="font-semibold">Success Metrics:</strong>{' '}
                          {selectedTask.details.successMetrics}
                        </p>
                      )}
                    </>
                  )}
                </div>

                {selectedTask.status === 'failed' && (
                  <div className="mt-auto pt-8">
                    <button className="flex h-12 w-full cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-lg bg-primary text-base font-bold text-background-dark shadow-lg hover:opacity-90">
                      <span className="material-symbols-outlined !text-2xl">refresh</span>
                      <span>Retry Task</span>
                    </button>
                  </div>
                )}
              </div>
            </aside>
          )}
        </div>
      </main>
    </div>
  );
};

export default TaskCenter;
