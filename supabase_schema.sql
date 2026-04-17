-- Enable the UUID extension
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. Stocks Table
CREATE TABLE IF NOT EXISTS stocks (
  id               uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  symbol           text UNIQUE NOT NULL,      -- from "Symbol"
  security_name    text,                       -- from "Security Name"
  listing_exchange text,                       -- N/Q/P/A/Z
  market_category  text,                       -- G/Q/S
  is_etf           boolean DEFAULT false,      -- ETF = Y → true
  financial_status text,                       -- N/D/E etc.
  nasdaq_symbol    text,                       -- from "NASDAQ Symbol"
  created_at       timestamptz DEFAULT now()
);

-- 2. Historical Prices Table
CREATE TABLE IF NOT EXISTS historical_prices (
  id               uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  symbol           text NOT NULL REFERENCES stocks(symbol) ON DELETE CASCADE,
  date             date NOT NULL,
  open_price       float8,
  high_price       float8,
  low_price        float8,
  close_price      float8,
  volume           int8,
  UNIQUE(symbol, date)
);

-- 3. Predictions Table
CREATE TABLE IF NOT EXISTS predictions (
  id               uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  symbol           text NOT NULL REFERENCES stocks(symbol) ON DELETE CASCADE,
  predicted_date   date NOT NULL,
  predicted_price  float8,
  confidence_lower float8,
  confidence_upper float8,
  model_version    text,
  created_at       timestamptz DEFAULT now(),
  UNIQUE(symbol, predicted_date, model_version)
);

-- 4. Watchlist Table
-- Note: Assuming Supabase Auth is enabled and auth.users is accessible.
CREATE TABLE IF NOT EXISTS watchlist (
  id               uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id          uuid NOT NULL, -- FK to auth.users can be added if auth schema is exposed directly: REFERENCES auth.users(id) ON DELETE CASCADE
  symbol           text NOT NULL REFERENCES stocks(symbol) ON DELETE CASCADE,
  added_at         timestamptz DEFAULT now(),
  UNIQUE(user_id, symbol)
);

-- 5. Model Metrics Table
CREATE TABLE IF NOT EXISTS model_metrics (
  id               uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  symbol           text NOT NULL REFERENCES stocks(symbol) ON DELETE CASCADE,
  rmse             float8,
  mae              float8,
  mape             float8,
  r2_score         float8,
  trained_at       timestamptz DEFAULT now(),
  epochs           int4,
  lookback_window  int4
);


-- ==========================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ==========================================

-- Enable RLS on all tables
ALTER TABLE stocks ENABLE ROW LEVEL SECURITY;
ALTER TABLE historical_prices ENABLE ROW LEVEL SECURITY;
ALTER TABLE predictions ENABLE ROW LEVEL SECURITY;
ALTER TABLE watchlist ENABLE ROW LEVEL SECURITY;
ALTER TABLE model_metrics ENABLE ROW LEVEL SECURITY;

-- Stocks: Read-only for authenticated and public (anon), no inserts from client side.
CREATE POLICY "Stocks are viewable by everyone" ON stocks
  FOR SELECT USING (true);

-- Historical Prices: Viewable by everyone
CREATE POLICY "Historical prices viewable by everyone" ON historical_prices
  FOR SELECT USING (true);

-- Predictions: Viewable by everyone
CREATE POLICY "Predictions viewable by everyone" ON predictions
  FOR SELECT USING (true);

-- Model Metrics: Viewable by everyone
CREATE POLICY "Metrics viewable by everyone" ON model_metrics
  FOR SELECT USING (true);

-- Watchlist: Users can only see and modify their own watchlists.
-- Assuming `auth.uid()` corresponds to the `user_id`.
CREATE POLICY "Users can view their own watchlist" ON watchlist
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert into their own watchlist" ON watchlist
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own watchlist" ON watchlist
  FOR DELETE USING (auth.uid() = user_id);

-- Note: Our backend acts essentially as a trusted service (using service_role key)
-- so it can bypass RLS to insert/update across all tables.
