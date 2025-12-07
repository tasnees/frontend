# Backend Connection Troubleshooting

## Issue: ERR_CONNECTION_REFUSED

If you see errors like:
```
Failed to load resource: net::ERR_CONNECTION_REFUSED
:8000/auth/login:1
```

This means the app is not using the correct backend URL.

## Solutions:

### 1. **Restart the Development Server** (MOST IMPORTANT)

Vite needs to be restarted to pick up `.env` changes:

```bash
# Stop the current dev server (Ctrl+C)
# Then restart:
npm run dev
```

### 2. **Verify .env File**

Check that `c:\Users\21625\Desktop\vers2\frontend\.env` contains:
```bash
VITE_API_URL=http://172.105.43.228:8001
```

**Important:** 
- No quotes around the URL
- No trailing slash
- Must start with `VITE_` prefix

### 3. **Check Console Log**

After restarting, open browser console and look for:
```
API Base URL: http://172.105.43.228:8001
```

If you see `undefined` or `http://localhost:8000`, the env variable isn't loading.

### 4. **Clear Browser Cache**

Sometimes the browser caches the old configuration:
- Hard refresh: `Ctrl + Shift + R` (Windows) or `Cmd + Shift + R` (Mac)
- Or clear browser cache completely

### 5. **Verify Backend is Running**

Test the backend directly:
```bash
curl http://172.105.43.228:8001/health
```

Or open in browser:
```
http://172.105.43.228:8001/health
```

Should return something like: `{"status":"ok"}`

### 6. **Check CORS Settings**

If the backend is running but you get CORS errors, the backend needs to allow your frontend origin.

The backend should allow:
- `http://localhost:5173` (Vite dev server)
- Your production domain

### 7. **Docker Users**

If running in Docker, make sure:
1. The `.env` file is mounted correctly in `docker-compose.yaml`
2. Restart the container: `docker-compose restart frontend`
3. Or rebuild: `docker-compose up --build`

## Quick Test

Run this in your browser console to test the API:
```javascript
fetch('http://172.105.43.228:8001/health')
  .then(r => r.json())
  .then(console.log)
  .catch(console.error)
```

## Still Not Working?

1. Check if the backend URL is correct: `http://172.105.43.228:8001`
2. Verify the backend server is accessible from your network
3. Check firewall settings
4. Try using the IP address instead of domain name (or vice versa)

## Fallback: Hardcode the URL (Temporary)

If environment variables aren't working, you can temporarily hardcode it in `src/services/api.ts`:

```typescript
const API_BASE_URL = 'http://172.105.43.228:8001';
```

Then restart the dev server.
