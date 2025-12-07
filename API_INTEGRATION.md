# Backend API Integration Guide

## Overview

The frontend is now integrated with the Qubic Autopilot API backend deployed at:
**http://172.105.43.228:8001**

## Configuration

### Environment Variables

The backend URL is configured in `.env`:
```bash
VITE_API_URL=http://172.105.43.228:8001
```

## API Service Layer

### Location
`src/services/api.ts` - Centralized API service with all backend endpoints

### Usage Example

```typescript
import { api } from '../services/api';

// Login
const response = await api.auth.login({ email, password });

// Get wallet balance
const balance = await api.wallet.getBalance();

// Create a task
const task = await api.tasks.createTask({ goal: "Buy 100 QUBIC", dry_run: false });
```

## Available API Modules

### 1. Authentication (`api.auth`)
- `register(data)` - Register new user
- `login(data)` - Login and get access token
- `logout()` - Clear authentication token

### 2. Wallet (`api.wallet`)
- `getBalance()` - Get current balance
- `getInfo()` - Get full wallet info
- `getHistory(limit)` - Get transaction history
- `initDeposit()` - Initialize deposit
- `confirmDeposit(tx_hash, amount)` - Confirm deposit
- `withdraw(destination, amount)` - Withdraw funds

### 3. AI Advisor (`api.advisor`)
- `explainPortfolio()` - Get portfolio explanation
- `askQuestion(question)` - Chat with advisor
- `quickScenario(scenario)` - Run quick scenario
- `getSuggestions()` - Get AI suggestions
- `getStatus()` - Get advisor status

### 4. Task Management (`api.tasks`)
- `createTask(data)` - Create new task
- `runAgent(goal, dry_run)` - Run AI agent
- `listTasks()` - List all tasks
- `getTask(taskId)` - Get specific task
- `externalTrigger(source, goal)` - External trigger

### 5. Approvals (`api.approvals`)
- `getPending()` - Get pending approvals
- `approve(data)` - Approve/reject transaction
- `executeApproved(approvalId)` - Execute approved task
- `getSettings()` - Get approval settings

### 6. Tools (`api.tools`)
- `listAll()` - List all available tools
- `execute(toolName, params)` - Execute specific tool
- `getCategories()` - Get tool categories

### 7. Strategy (`api.strategy`)
- `getActive()` - Get active strategies
- `setRSIBuy(enabled, amount_usd)` - Set RSI buy strategy
- `getMarketAlerts()` - Get market scanner alerts

### 8. System (`api.system`)
- `healthCheck()` - Check API health
- `debugSendQu(destination_id, amount)` - Debug send QU

## Custom Hook

### `useApi` Hook

Located in `src/hooks/useApi.ts`

```typescript
import { useApi } from '../hooks/useApi';
import { api } from '../services/api';

function MyComponent() {
  const { data, loading, error, execute } = useApi();

  const handleFetch = async () => {
    await execute(() => api.wallet.getBalance());
  };

  return (
    <div>
      {loading && <p>Loading...</p>}
      {error && <p>Error: {error.message}</p>}
      {data && <p>Balance: {data.balance}</p>}
    </div>
  );
}
```

## Authentication Flow

1. User logs in via `api.auth.login()`
2. Access token is automatically stored in `localStorage`
3. All subsequent API calls include the token in Authorization header
4. Token persists across page refreshes
5. Call `api.auth.logout()` to clear token

## Error Handling

All API calls throw errors that can be caught:

```typescript
try {
  const response = await api.auth.login({ email, password });
  // Success
} catch (error) {
  console.error('Login failed:', error.message);
  // Handle error
}
```

## Integration Status

### ✅ Completed
- API service layer created
- Authentication endpoints integrated
- LoginPage connected to real API
- Error handling and loading states
- Token management (localStorage)

### 🔄 Next Steps
- Integrate SignUpPage with `api.auth.register()`
- Connect WalletPage to `api.wallet.*` endpoints
- Integrate TaskCenter with `api.tasks.*` endpoints
- Connect ApprovalsCenter to `api.approvals.*` endpoints
- Add AgentConsole integration with `api.advisor.*` endpoints

## Testing

### Test Login
Use Postman or the frontend to test:
```json
{
  "email": "user@example.com",
  "password": "secret123"
}
```

### Health Check
```typescript
const health = await api.system.healthCheck();
console.log(health.status); // Should return "ok" or similar
```

## CORS Configuration

If you encounter CORS errors, ensure the backend allows requests from your frontend origin:
- Development: `http://localhost:5173`
- Docker: `http://localhost:5173`

## Notes

- All API calls are authenticated except `/auth/register` and `/auth/login`
- Tokens are stored in localStorage with key `access_token`
- API base URL can be changed in `.env` file
- TypeScript types are provided for all API responses
