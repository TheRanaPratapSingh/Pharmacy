# ABC Pharmacy Management System

Single Page Application for pharmacy medicine inventory and sales.

## Project Structure

```
pharmacy/
├── Backend/          # ASP.NET Core Web API
└── Frontend/         # React.js SPA
```

## Prerequisites

- [.NET 8 SDK](https://dotnet.microsoft.com/download)
- [Node.js](https://nodejs.org/) (v18+ recommended)

## Run Instructions

### 1. Start Backend

```bash
cd Backend
dotnet restore
dotnet run --launch-profile http
```

API runs at **http://localhost:5000**

Swagger UI: **http://localhost:5000/swagger**

### 2. Start Frontend

Open a new terminal:

```bash
cd Frontend
npm install
npm start
```

React app runs at **http://localhost:3000**

### API URL (important)

The frontend reads `REACT_APP_API_URL` from `.env.development`:

| How you run the backend | API URL |
|-------------------------|---------|
| **Visual Studio** (IIS Express) | `https://localhost:44342/api` (default in `.env.development`) |
| **`dotnet run --launch-profile http`** | Create `Frontend/.env.local` with `REACT_APP_API_URL=http://localhost:5000/api` |

After changing env files, **restart** `npm start`.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/medicines` | List all medicines |
| POST | `/api/medicines` | Add new medicine |
| GET | `/api/medicines/search?name=` | Search by full name |
| GET | `/api/sales` | List all sales |
| POST | `/api/sales` | Record a sale (reduces stock) |

## Data Storage

JSON files in `Backend/Data/`:

- `medicines.json`
- `sales.json`

## Features

- Medicine list with expiry (red) and low stock (yellow) alerts
- Add medicine with validation
- Instant search by full name
- Sell medicine modal with stock reduction
- Sales records display
