# Docker Network Issue - Solutions

## Error Summary
Docker cannot connect to Docker Hub to pull images due to DNS resolution issues:
```
failed to fetch anonymous token: Get "https://auth.docker.io/token...": 
dial tcp: lookup auth.docker.io: getaddrinfow: This is usually a temporary error
```

## 🚀 RECOMMENDED: Run Without Docker (Fastest Solution)

### Step 1: Install Dependencies
```bash
cd c:\Users\21625\Desktop\vers2\frontend
npm install
```

### Step 2: Start Development Server
```bash
npm run dev
```

### Step 3: Open Browser
Navigate to: `http://localhost:5173`

### Step 4: Test Login
The app should now connect to the backend at `http://172.105.43.228:8001`

---

## 🐳 Alternative: Fix Docker Issues

### Solution 1: Change Docker DNS Settings

1. **Open Docker Desktop**
2. **Go to Settings** → **Docker Engine**
3. **Add DNS servers** to the configuration:

```json
{
  "dns": ["8.8.8.8", "8.8.4.4"],
  "registry-mirrors": []
}
```

4. **Click "Apply & Restart"**
5. **Try again:** `docker-compose up --build`

### Solution 2: Use Different DNS in Windows

1. **Open Network Settings**
2. **Change adapter options**
3. **Right-click your network adapter** → **Properties**
4. **Select IPv4** → **Properties**
5. **Use these DNS servers:**
   - Preferred: `8.8.8.8`
   - Alternate: `8.8.4.4`
6. **Restart Docker Desktop**

### Solution 3: Check Windows Firewall

1. **Windows Security** → **Firewall & network protection**
2. **Allow an app through firewall**
3. **Ensure Docker Desktop is allowed** for both Private and Public networks

### Solution 4: Restart Docker Service

```bash
# In PowerShell (as Administrator)
Restart-Service docker
```

Or restart Docker Desktop completely.

### Solution 5: Use VPN or Proxy

If you're behind a corporate firewall:
1. Try disconnecting from VPN temporarily
2. Or configure Docker to use your proxy settings

---

## 🎯 Quick Comparison

| Method | Speed | Complexity | Best For |
|--------|-------|------------|----------|
| **npm run dev** | ⚡ Fast | ✅ Easy | Development & Testing |
| **Docker** | 🐌 Slower | 🔧 Complex | Production-like environment |

---

## ✅ Recommended Workflow

For development and testing the API integration:

1. **Use `npm run dev`** - Much faster, easier to debug
2. **Use Docker** only when you need to test the production build

---

## 📝 Commands Reference

### Without Docker (Recommended for now)
```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production (optional)
npm run build

# Preview production build (optional)
npm run preview
```

### With Docker (After fixing DNS)
```bash
# Build and start
docker-compose up --build

# Start (without rebuild)
docker-compose up

# Stop
docker-compose down

# Rebuild from scratch
docker-compose build --no-cache
docker-compose up
```

---

## 🔍 Verify Backend Connection

Once the app is running (either method), open browser console and look for:
```
API Base URL: http://172.105.43.228:8001
```

Then try logging in with test credentials.

---

## 💡 Pro Tip

For development, **always use `npm run dev`** instead of Docker:
- Faster startup
- Hot reload works better
- Easier to debug
- No Docker networking issues
- Direct access to source maps

Use Docker only for:
- Testing production builds
- Deployment
- Ensuring consistency across environments
