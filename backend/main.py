from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import asyncio
import pandas as pd
from services.market_data import MarketDataService
from services.ai_analyzer import AIAnalyzer
from services.trader import Trader

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

market_service = MarketDataService()
analyzer = AIAnalyzer()
trader = Trader()

@app.get("/")
def read_root():
    return {"status": "Finance AI Backend Running"}

@app.get("/market-data")
async def get_market_data():
    crypto_data = await market_service.get_crypto_data()
    stocks_data = market_service.get_stock_data()

    results = []
    # Combine and analyze
    for item in crypto_data + stocks_data:
        if 'history' in item and item['history']:
            df = pd.DataFrame(item['history'])
            analysis = analyzer.analyze(df)
            item['analysis'] = analysis

            # Check for auto-trade (crypto only for now)
            if 'USDT' in item['symbol']:
                trade = trader.evaluate_trade(item['symbol'], item['price'], analysis)
                if trade:
                    item['latest_trade'] = trade

        results.append(item)

    return results

@app.post("/bot/toggle")
def toggle_bot(active: bool):
    trader.set_active(active)
    return {"status": "success", "active": active}

@app.get("/bot/portfolio")
def get_portfolio():
    return trader.get_portfolio()

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)
