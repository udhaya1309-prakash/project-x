# StockSeer AI

Stock market prediction dashboard utilizing an LSTM neural network, FastAPI backend, Supabase database, and a React + TailwindCSS frontend with a futuristic dark-mode design.

## Features
- **Frontend**: React 18, Vite, TailwindCSS, Framer Motion, Recharts. Dark mode glassmorphism UI.
- **Backend**: FastAPI, TensorFlow/Keras LSTM with Monte Carlo Dropout for confidence intervals.
- **Database**: Supabase PostgreSQL with configured RLS and schema for stocks, historical prices, and predictions.

## Setup Instructions

### 1. Database Setup
1. Create a Supabase project.
2. Run the SQL from `supabase_schema.sql` in the Supabase SQL editor.
3. Retrieve your `SUPABASE_URL`, `SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_KEY`.

### 2. Backend Setup
```bash
cd backend
python -m venv venv
# Windows: venv\Scripts\activate   /   Mac: source venv/bin/activate
pip install -r requirements.txt
```
Create a `.env` file in the root directory mirroring `.env.example` with your Supabase credentials.
```bash
uvicorn main:app --reload --port 8000
```
Swagger UI will be available at `http://localhost:8000/docs`

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

## Running the App
Once both servers are running:
1. Hit the `/api/train` endpoint (via Swagger or custom scripts) for a symbol like `AAPL` to train the LSTM and populate the database.
2. Open the frontend dashboard to view the modeled predictions, beautiful charts, and real-time updates!
