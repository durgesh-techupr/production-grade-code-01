# Postman API Documentation

## Quick Start

### 1. Import the Collection
1. Open Postman
2. Click **Import** (top left)
3. Select `postman-collection.json`

### 2. Import the Environment
1. Click **Import** again
2. Select `postman-environment.json`
3. In the top-right dropdown, select **Local Dev**

### 3. Start the Server
```bash
npm run dev
```

### 4. Authenticate
1. Open **Auth → Login**
2. Click **Send**
3. The `token` and `refreshToken` are **automatically saved** to environment variables

All protected requests will now use the token automatically.

---

## Collection Structure

| Folder | Endpoints | Auth Required |
|--------|-----------|---------------|
| **Auth** | Register, Login, Logout, Get Me, Refresh Token | Some |
| **Users** | Get Profile | ✅ Bearer token |
| **Products** | Get All, Get by ID | ❌ Public |
| **Products** | Create, Update, Delete | ✅ Bearer token + Admin role |

## Environment Variables

| Variable | Description | Auto-set? |
|----------|-------------|-----------|
| `baseUrl` | `http://localhost:5000/api/v1` | No |
| `token` | JWT access token | ✅ After Login/Register |
| `refreshToken` | JWT refresh token | ✅ After Login/Register |
| `productId` | Last product ID | ✅ After Get All / Create |

## Recommended Test Flow

```
1. Auth → Register (creates account + saves token)
2. Users → Get Profile (uses saved token)
3. Products → Get All Products (saves productId)
4. Products → Get Product by ID (uses saved productId)
5. Auth → Login as Admin → Create / Update / Delete Product
6. Auth → Refresh Token (when token expires)
7. Auth → Logout (clears tokens)
```
