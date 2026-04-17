import yfinance as yf
import numpy as np
import pandas as pd
from sklearn.preprocessing import MinMaxScaler
from sklearn.metrics import mean_squared_error, mean_absolute_error, mean_absolute_percentage_error, r2_score
import tensorflow as tf
from tensorflow.keras.models import Sequential, Model
from tensorflow.keras.layers import LSTM, Dense, Dropout, Input
from datetime import datetime, timedelta

def build_lstm_model(lookback=60):
    inputs = Input(shape=(lookback, 1))
    # Note: Keras LSTM layers have built-in dropout, but to use MC Dropout easily
    # we use explicit Dropout layers.
    x = LSTM(128, return_sequences=True)(inputs)
    x = Dropout(0.2)(x) # We will enforce training=True during inference
    x = LSTM(64, return_sequences=False)(x)
    x = Dropout(0.2)(x)
    x = Dense(32, activation='relu')(x)
    outputs = Dense(1)(x)
    
    model = Model(inputs=inputs, outputs=outputs)
    model.compile(optimizer=tf.keras.optimizers.Adam(learning_rate=0.001), loss='mse')
    return model

def fetch_data(symbol: str, years=5):
    end_date = datetime.today()
    start_date = end_date - timedelta(days=years * 365)
    # yfinance often requires the '.NS' suffix for Indian stocks, or directly standard tickers.
    df = yf.download(symbol, start=start_date.strftime('%Y-%m-%d'), end=end_date.strftime('%Y-%m-%d'))
    if df.empty:
        raise ValueError(f"No data found for symbol {symbol}")
    
    # Keep only the Close price for LSTM
    # Sometimes yf returns a multi-index column if multiple symbols, safeguard:
    if isinstance(df.columns, pd.MultiIndex):
        df = df['Close']
    else:
        df = df[['Close']]
        
    df.dropna(inplace=True)
    return df

def create_sequences(data, lookback=60):
    X, y = [], []
    for i in range(lookback, len(data)):
        X.append(data[i-lookback:i, 0])
        y.append(data[i, 0])
    return np.array(X), np.array(y)

def mc_dropout_predict(model, X, n_iter=100):
    """Run MC Dropout to get mean prediction and uncertainty bounds."""
    # Force training=True to keep dropout active
    predictions = []
    for _ in range(n_iter):
        preds = model(X, training=True)
        predictions.append(preds.numpy())
    
    predictions = np.array(predictions) # shape: (n_iter, batch_size, 1)
    mean_preds = np.mean(predictions, axis=0)
    std_preds = np.std(predictions, axis=0)
    
    # 95% confidence interval roughly 1.96 * std
    lower_bound = mean_preds - (1.96 * std_preds)
    upper_bound = mean_preds + (1.96 * std_preds)
    
    return mean_preds, lower_bound, upper_bound

def train_and_predict(symbol: str, lookback=60, epochs=50, batch_size=32, forecast_days=30):
    # 1. Fetch data
    df = fetch_data(symbol, years=5)
    close_prices = df.values.reshape(-1, 1)
    
    # 2. Scale
    scaler = MinMaxScaler(feature_range=(0, 1))
    scaled_data = scaler.fit_transform(close_prices)
    
    # 3. Sequencing
    X, y = create_sequences(scaled_data, lookback)
    X = np.reshape(X, (X.shape[0], X.shape[1], 1))
    
    # 4. Train/Test split 80/20
    split = int(len(X) * 0.8)
    X_train, X_test = X[:split], X[split:]
    y_train, y_test = y[:split], y[split:]
    
    # 5. Build and Train
    model = build_lstm_model(lookback)
    model.fit(X_train, y_train, epochs=epochs, batch_size=batch_size, validation_split=0.1, verbose=0)
    
    # 6. Evaluate metrics on test set using standard prediction
    test_preds = model.predict(X_test, verbose=0)
    # Inverse transform
    y_test_inv = scaler.inverse_transform(y_test.reshape(-1, 1))
    test_preds_inv = scaler.inverse_transform(test_preds)
    
    rmse = np.sqrt(mean_squared_error(y_test_inv, test_preds_inv))
    mae = mean_absolute_error(y_test_inv, test_preds_inv)
    mape = mean_absolute_percentage_error(y_test_inv, test_preds_inv)
    r2 = r2_score(y_test_inv, test_preds_inv)
    metrics = {
        "rmse": float(rmse), 
        "mae": float(mae), 
        "mape": float(mape), 
        "r2_score": float(r2),
        "epochs": epochs,
        "lookback_window": lookback
    }
    
    # 7. Recursive Forecasting with MC Dropout
    last_sequence = scaled_data[-lookback:]
    curr_sequence = last_sequence.reshape(1, lookback, 1)
    
    future_predictions = []
    
    for _ in range(forecast_days):
        # Predict next step with MC dropout
        mean_scaled, lower_scaled, upper_scaled = mc_dropout_predict(model, curr_sequence, n_iter=100)
        
        # Inverse transform
        mean_price = scaler.inverse_transform(mean_scaled)[0, 0]
        lower_price = scaler.inverse_transform(lower_scaled)[0, 0]
        upper_price = scaler.inverse_transform(upper_scaled)[0, 0]
        
        future_predictions.append({
            "predicted_price": float(mean_price),
            "confidence_lower": float(lower_price),
            "confidence_upper": float(upper_price)
        })
        
        # Update sequence for next iteration
        # Append the new pure mean scaled prediction
        next_step_val = mean_scaled.reshape(1, 1, 1)
        curr_sequence = np.append(curr_sequence[:, 1:, :], next_step_val, axis=1)
        
    return df, metrics, future_predictions
