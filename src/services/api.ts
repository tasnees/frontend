// API Configuration
const API_BASE_URL = import.meta.env?.VITE_API_URL || 'http://172.105.43.228:8001';

console.log('API Base URL:', API_BASE_URL); // Debug log

// Types
export interface LoginRequest {
    email: string;
    password: string;
}

export interface RegisterRequest {
    email: string;
    password: string;
    full_name: string;
}

export interface AuthResponse {
    access_token: string;
    token_type: string;
}

export interface WalletBalance {
    balance: number;
    currency: string;
}

export interface WalletInfo {
    balance: number;
    address: string;
    transactions_count: number;
}

export interface Transaction {
    id: string;
    type: string;
    amount: number;
    status: string;
    created_at: string;
}

export interface TaskRequest {
    goal: string;
    dry_run?: boolean;
}

export interface Task {
    id: string;
    goal: string;
    status: string;
    created_at: string;
}

export interface Approval {
    approval_id: string;
    task_description: string;
    status: string;
    created_at: string;
}

export interface ApprovalDecision {
    approval_id: string;
    decision: 'approve' | 'reject';
    note?: string;
}

// Helper function to get auth token
const getAuthToken = (): string | null => {
    return localStorage.getItem('access_token');
};

// Helper function to set auth token
export const setAuthToken = (token: string): void => {
    localStorage.setItem('access_token', token);
};

// Helper function to clear auth token
export const clearAuthToken = (): void => {
    localStorage.removeItem('access_token');
};

// Helper function for API calls
async function apiCall<T>(
    endpoint: string,
    options: RequestInit = {}
): Promise<T> {
    const token = getAuthToken();
    const headers: Record<string, string> = {
        'Content-Type': 'application/json',
        ...(options.headers as Record<string, string>),
    };

    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers,
    });

    if (!response.ok) {
        const error = await response.json().catch(() => ({ detail: 'Unknown error' }));
        console.error('API Error Details:', {
            status: response.status,
            statusText: response.statusText,
            error: error
        });
        throw new Error(error.detail || `HTTP ${response.status}`);
    }

    return response.json();
}

// ==================== Authentication APIs ====================

export const authAPI = {
    register: async (data: RegisterRequest): Promise<AuthResponse> => {
        return apiCall<AuthResponse>('/auth/register', {
            method: 'POST',
            body: JSON.stringify(data),
        });
    },

    login: async (data: LoginRequest): Promise<AuthResponse> => {
        const response = await apiCall<AuthResponse>('/auth/login', {
            method: 'POST',
            body: JSON.stringify(data),
        });
        setAuthToken(response.access_token);
        return response;
    },

    logout: () => {
        clearAuthToken();
    },
};

// ==================== Wallet APIs ====================

export const walletAPI = {
    getBalance: async (): Promise<WalletBalance> => {
        return apiCall<WalletBalance>('/wallet/balance');
    },

    getInfo: async (): Promise<WalletInfo> => {
        return apiCall<WalletInfo>('/wallet/info');
    },

    getHistory: async (limit: number = 10): Promise<Transaction[]> => {
        return apiCall<Transaction[]>(`/wallet/history?limit=${limit}`);
    },

    initDeposit: async (): Promise<{ deposit_address: string }> => {
        return apiCall<{ deposit_address: string }>('/wallet/deposit/init', {
            method: 'POST',
        });
    },

    confirmDeposit: async (tx_hash: string, amount: number): Promise<any> => {
        console.log('Sending deposit confirm request:', { tx_hash, amount });
        return apiCall('/wallet/deposit/confirm', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ tx_hash, amount }),
        });
    },

    initializeDeposit: async (): Promise<{ deposit_id: string }> => {
        return apiCall<{ deposit_id: string }>('/wallet/deposit/init', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({}),
        });
    },

    withdraw: async (destination: string, amount: number): Promise<any> => {
        console.log('Sending withdrawal request:', { destination, amount });
        return apiCall('/wallet/withdraw', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                amount,
                destination,
                asset: 'QUBIC'
            }),
        });
    },
};

// ==================== AI Advisor APIs ====================

export const advisorAPI = {
    quick: async (scenario: string): Promise<any> => {
        console.log('Sending advisor quick request:', { scenario });
        return apiCall('/advisor/quick', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ scenario }),
        });
    },

    getSuggestions: async (): Promise<any> => {
        console.log('Fetching advisor suggestions');
        return apiCall('/advisor/suggestions', {
            method: 'GET',
        });
    },

    explainPortfolio: async (): Promise<{ explanation: string }> => {
        return apiCall<{ explanation: string }>('/advisor/explain');
    },

    askQuestion: async (question: string): Promise<{ answer: string }> => {
        return apiCall<{ answer: string }>('/advisor/ask', {
            method: 'POST',
            body: JSON.stringify({ question }),
        });
    },

    runStream: async (goal: string): Promise<any> => {
        console.log('Running goal stream:', { goal });
        return apiCall('/agent/run/stream', {
            method: 'POST',
            body: JSON.stringify({ goal }),
        });
    },

    getStatus: async (): Promise<any> => {
        return apiCall('/advisor/status');
    },
};

// ==================== Task Management APIs ====================

export const taskAPI = {
    createTask: async (data: TaskRequest): Promise<Task> => {
        return apiCall<Task>('/tasks', {
            method: 'POST',
            body: JSON.stringify(data),
        });
    },

    runAgent: async (goal: string, dry_run: boolean = false): Promise<any> => {
        return apiCall('/agent/run', {
            method: 'POST',
            body: JSON.stringify({ goal, dry_run }),
        });
    },

    listTasks: async (): Promise<Task[]> => {
        return apiCall<Task[]>('/tasks');
    },

    getTask: async (taskId: string): Promise<Task> => {
        return apiCall<Task>(`/tasks/${taskId}`);
    },

    externalTrigger: async (source: string, goal: string): Promise<any> => {
        return apiCall('/agent/trigger', {
            method: 'POST',
            body: JSON.stringify({ source, goal }),
        });
    },
};

// ==================== Approvals APIs ====================

export const approvalsAPI = {
    getPending: async (): Promise<Approval[]> => {
        return apiCall<Approval[]>('/approvals/pending');
    },

    approve: async (data: ApprovalDecision): Promise<any> => {
        return apiCall(`/approvals/approve/${data.approval_id}`, {
            method: 'POST',
            body: JSON.stringify(data),
        });
    },

    executeApproved: async (approvalId: string): Promise<any> => {
        return apiCall(`/agent/execute-approved/${approvalId}`, {
            method: 'POST',
        });
    },

    getSettings: async (): Promise<any> => {
        return apiCall('/approvals/settings');
    },
};

// ==================== Tools APIs ====================

export const toolsAPI = {
    listAll: async (): Promise<any> => {
        return apiCall('/tools/list');
    },

    execute: async (toolName: string, params: any): Promise<any> => {
        return apiCall(`/tools/execute/${toolName}`, {
            method: 'POST',
            body: JSON.stringify(params),
        });
    },

    getCategories: async (): Promise<any> => {
        return apiCall('/tools/categories');
    },
};

// ==================== Strategy APIs ====================

export const strategyAPI = {
    getActive: async (): Promise<any> => {
        return apiCall('/strategy/');
    },

    setRSIBuy: async (enabled: boolean, amount_usd: number): Promise<any> => {
        return apiCall('/strategy/rsi_buy', {
            method: 'POST',
            body: JSON.stringify({ enabled, amount_usd }),
        });
    },

    getMarketAlerts: async (): Promise<any> => {
        return apiCall('/scanner/alerts');
    },
};

// ==================== System APIs ====================

export const systemAPI = {
    healthCheck: async (): Promise<{ status: string }> => {
        return apiCall<{ status: string }>('/health');
    },

    debugSendQu: async (destination_id: string, amount: number): Promise<any> => {
        return apiCall('/debug/send-qu', {
            method: 'POST',
            body: JSON.stringify({ destination_id, amount }),
        });
    },
};

// Export all APIs as a single object
export const api = {
    auth: authAPI,
    wallet: walletAPI,
    advisor: advisorAPI,
    tasks: taskAPI,
    approvals: approvalsAPI,
    tools: toolsAPI,
    strategy: strategyAPI,
    system: systemAPI,
};

export default api;
