import yfinance as yf
import pandas as pd
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class MarketDataService:
    def __init__(self):
        self.tickers = ['BTC-USD', 'ETH-USD', 'SOL-USD', 'BNB-USD', 'ADA-USD']
        self.stock_symbols = ['AAPL', 'GOOGL', 'TSLA', 'MSFT', 'AMZN']

    async def get_crypto_data(self):
        data = []
        try:
            for symbol in self.tickers:
                ticker = yf.Ticker(symbol)
                hist = ticker.history(period="5d", interval="1h")

                if hist.empty:
                    continue

                history_list = []
                for index, row in hist.iterrows():
                    history_list.append({
                        "timestamp": index.isoformat(),
                        "open": row['Open'],
                        "high": row['High'],
                        "low": row['Low'],
                        "close": row['Close'],
                        "volume": row['Volume']
                    })

                current_price = history_list[-1]['close'] if history_list else 0

                if len(history_list) >= 24:
                    prev_24h = history_list[-24]['close']
                    change = ((current_price - prev_24h) / prev_24h) * 100
                else:
                    change = 0

                data.append({
                    "symbol": symbol.replace('-USD', '/USDT'),
                    "price": current_price,
                    "change_24h": change,
                    "volume": history_list[-1]['volume'],
                    "history": history_list
                })
        except Exception as e:
            logger.error(f"Error fetching crypto data: {e}")
        return data

    def get_stock_data(self):
        data = []
        try:
            for symbol in self.stock_symbols:
                ticker = yf.Ticker(symbol)
                hist = ticker.history(period="5d", interval="1h")

                if hist.empty:
                    continue

                history_list = []
                for index, row in hist.iterrows():
                    history_list.append({
                        "timestamp": index.isoformat(),
                        "open": row['Open'],
                        "high": row['High'],
                        "low": row['Low'],
                        "close": row['Close'],
                        "volume": row['Volume']
                    })

                current_price = history_list[-1]['close'] if history_list else 0
                prev_close = ticker.info.get('previousClose', current_price)
                if prev_close and prev_close != 0:
                     change = ((current_price - prev_close) / prev_close) * 100
                else:
                    change = 0

                data.append({
                    "symbol": symbol,
                    "price": current_price,
                    "change_24h": change,
                    "type": "stock",
                    "history": history_list
                })
        except Exception as e:
            logger.error(f"Error fetching stock data: {e}")
        return data
