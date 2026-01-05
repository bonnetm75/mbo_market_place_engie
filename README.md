# ENGIE Data Intelligence Marketplace

Premium energy data products and AI-powered analytics platform built with React + TypeScript frontend and FastAPI backend, designed for deployment on Databricks Apps.

## 🚀 Quick Start

### Prerequisites

- **Node.js** >= 18.0.0
- **Python** >= 3.9
- **npm** >= 9.0.0

### Installation

```bash
# Install all dependencies (frontend + backend)
npm run install:all

# Or install separately
npm run install:client  # Install frontend dependencies
npm run install:server  # Install backend dependencies
```

### Development

```bash
# Run both frontend and backend in development mode
npm run dev

# Or run separately
npm run dev:client  # Start Vite dev server (hot reload)
npm run dev:server  # Start FastAPI server with reload
```

- **Frontend**: http://localhost:5173 (Vite dev server)
- **Backend**: http://localhost:8000 (FastAPI server)
- **API Docs**: http://localhost:8000/api/docs (Swagger UI)

### Build

```bash
# Build frontend for production
npm run build

# Build everything (install + build)
npm run build:all
```

### Production

```bash
# Build and start production server
npm run start:prod

# Or just start (assumes frontend is already built)
npm run start
```

The production server serves the built React app from `client/dist/` on port 8000.

## 📁 Project Structure

```
engie-data-intelligence-marketplace/
├── client/                 # React + TypeScript frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Page components
│   │   ├── hooks/          # Custom React hooks
│   │   ├── services/       # API services
│   │   ├── theme/          # ENGIE brand theming
│   │   └── types/          # TypeScript types
│   ├── dist/               # Production build output
│   └── package.json
│
├── server/                 # FastAPI backend
│   ├── main.py             # Application entry point
│   ├── requirements.txt    # Python dependencies
│   └── app/                # Application modules (future)
│       ├── api/            # API endpoints
│       ├── models/         # Data models
│       └── services/       # Business logic
│
├── app.yaml                # Databricks Apps configuration
├── package.json            # Root project scripts
└── README.md
```

## 🎨 ENGIE Brand Identity

This application follows the [ENGIE Fluid Design System](https://www.engie.design/fluid-design-system/):

- **Primary Gradient**: `#00AAFF` → `#23D2B5` (Light Mode)
- **Dark Mode Gradient**: `#0a1929` → `#0d3d56` → `#134e4a` (Deep Navy/Teal)
- **Typography**: Inter Variable font family
- **Colors**: ENGIE Blue, Green, Orange, Red, Ultramarine palette

## 🔧 Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `8000` |
| `HOST` | Server host | `0.0.0.0` |
| `ENV` | Environment (`development`/`production`) | `production` |

### Databricks Apps

The `app.yaml` file configures the application for Databricks Apps deployment:

```yaml
name: engie-data-intelligence-marketplace
command:
  - "uvicorn"
  - "server.main:app"
  - "--host"
  - "0.0.0.0"
  - "--port"
  - "8000"
```

## 📦 Deployment

### Databricks Apps

1. **Prepare deployment**:
   ```bash
   npm run deploy:prepare
   ```

2. **Deploy to Databricks**:
   - Use Databricks CLI or workspace UI
   - Upload the entire project directory
   - Databricks Apps will use `app.yaml` for configuration

### Manual Deployment

1. Build the frontend:
   ```bash
   npm run build:client
   ```

2. Install Python dependencies:
   ```bash
   pip install -r server/requirements.txt
   ```

3. Start the server:
   ```bash
   cd server && uvicorn main:app --host 0.0.0.0 --port 8000
   ```

## 🛠️ Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development servers (frontend + backend) |
| `npm run build` | Build frontend for production |
| `npm run start` | Start production server |
| `npm run start:prod` | Build and start production |
| `npm run install:all` | Install all dependencies |
| `npm run clean` | Clean build artifacts |
| `npm run lint` | Run ESLint on frontend |

## 🔌 API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/health` | GET | Health check for Databricks Apps |
| `/api/status` | GET | API status information |
| `/api/docs` | GET | Swagger UI documentation |
| `/*` | GET | React SPA (client-side routing) |

## 📄 License

This project is proprietary to ENGIE. All rights reserved.

