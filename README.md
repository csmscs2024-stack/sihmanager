# Hydrogen Plant Analytics Dashboard

A comprehensive React-based dashboard for monitoring and analyzing hydrogen production, financial metrics, and ML-powered forecasts.

## 🚀 Features

- **Real-time Production Monitoring**: Track hydrogen production, power consumption, and efficiency
- **Financial Analytics**: Revenue, expenses, and profit tracking with historical trends
- **ML-Powered Forecasting**: 7-day production forecasts with confidence intervals
- **AI Insights**: Automated recommendations and feature importance analysis
- **Premium UI**: Modern, animated interface with Framer Motion
- **State Management**: Redux Toolkit for efficient data flow

## 📁 Project Structure

```
sih/
├── frontend/              # React application
│   ├── src/
│   │   ├── app/          # Redux store
│   │   ├── features/     # Redux slices (auth, production, finance, ml)
│   │   ├── components/   # Reusable components
│   │   └── pages/        # Page components
├── backend/              # Node.js API server
└── ml_service/           # Python FastAPI ML service
```

## 🛠️ Tech Stack

### Frontend
- React 19
- Redux Toolkit
- Recharts (data visualization)
- Framer Motion (animations)
- Tailwind CSS
- Lucide React (icons)

### Backend
- Node.js + Express
- JWT authentication

### ML Service
- Python FastAPI
- Uvicorn

## 📦 Installation

### Prerequisites
- Node.js (v18+)
- Python (v3.9+)
- npm or yarn

### Setup

1. **Clone the repository**
```bash
git clone <repository-url>
cd sih
```

2. **Install Frontend Dependencies**
```bash
cd frontend
npm install
```

3. **Install Backend Dependencies**
```bash
cd ../backend
npm install
```

4. **Install ML Service Dependencies**
```bash
cd ../ml_service
pip install -r requirements.txt
```

## 🚀 Running the Application

You need to run all three services:

### 1. Start Backend (Terminal 1)
```bash
cd backend
npm run dev
```
Backend runs on: `http://localhost:5000`

### 2. Start ML Service (Terminal 2)
```bash
cd ml_service
python main.py
```
ML Service runs on: `http://localhost:8000`

### 3. Start Frontend (Terminal 3)
```bash
cd frontend
npm run dev
```
Frontend runs on: `http://localhost:5173` (or auto-assigned port)

## 🔑 Login Credentials

**Mock Login:**
- Email: `admin@hydrogen.com`
- Password: `admin`

## 📊 Dashboard Features

### KPI Cards
- **Production Today**: Current hydrogen production in kg
- **Revenue (MTD)**: Month-to-date revenue
- **Net Profit**: Current profit margin
- **Avg Efficiency**: Average electrolyzer efficiency

### Charts
- **Production Timeline**: Historical production data with ML forecast overlay
- **Financial Overview**: Revenue vs Expenses bar chart
- **AI Insights Panel**: Feature importance and recommendations

### ML Integration
- Click "Refresh Forecast" to generate new predictions
- Forecasts include confidence bands (P10, P90)
- Model metrics (MAPE, RMSE) displayed
- Feature importance visualization

## 🔧 Configuration

### Environment Variables

**Frontend** (`.env` in `frontend/`)
```env
VITE_API_BASE=http://localhost:5000/api
VITE_ML_API=http://localhost:8000
```

**Backend** (`.env` in `backend/`)
```env
PORT=5000
JWT_SECRET=your-secret-key
```

## 🧪 Testing

```bash
# Frontend
cd frontend
npm run lint

# Build
npm run build
```

## 📈 API Endpoints

### Backend
- `POST /api/auth/login` - User authentication
- `GET /api/plant/production` - Production data
- `GET /api/finance/revenue` - Revenue data
- `GET /api/finance/expenses` - Expense data

### ML Service
- `GET /` - Health check
- `POST /api/ml/predict` - Generate forecasts

## 🎨 UI/UX Features

- **Smooth Animations**: Framer Motion for page transitions
- **Responsive Design**: Mobile-first approach
- **Loading States**: Skeleton loaders and spinners
- **Error Handling**: Graceful degradation with fallbacks
- **Dark/Light Theme**: Clean, modern design

## 🔮 Future Enhancements

- [ ] WebSocket integration for real-time updates
- [ ] Advanced ML models (LSTM, Temporal Fusion Transformer)
- [ ] Multi-language support (i18n)
- [ ] Role-based access control
- [ ] Data export (CSV, PDF)
- [ ] Mobile app (React Native)

## 📝 License

MIT

## 👥 Contributors

Built for Smart India Hackathon 2025
