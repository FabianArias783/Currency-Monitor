import pandas as pd
import pandas_ta as ta

class AIAnalyzer:
    def __init__(self):
        pass

    def analyze(self, df: pd.DataFrame):
        if df.empty:
            return {"score": 0, "signal": "NEUTRAL", "reason": "No Data"}

        # Calculate RSI
        df.ta.rsi(length=14, append=True)
        # Calculate MACD
        df.ta.macd(append=True)

        latest = df.iloc[-1]

        score = 50
        reasons = []

        # RSI Logic
        rsi = latest['RSI_14']
        if rsi < 30:
            score += 20
            reasons.append("RSI Oversold (Bullish)")
        elif rsi > 70:
            score -= 20
            reasons.append("RSI Overbought (Bearish)")

        # MACD Logic
        macd_hist = latest.get('MACDh_12_26_9', 0)
        if macd_hist > 0:
            score += 10
            reasons.append("MACD Positive Momentum")
        else:
            score -= 10
            reasons.append("MACD Negative Momentum")

        signal = "NEUTRAL"
        if score >= 75:
            signal = "STRONG BUY"
        elif score >= 60:
            signal = "BUY"
        elif score <= 25:
            signal = "STRONG SELL"
        elif score <= 40:
            signal = "SELL"

        return {
            "score": score,
            "signal": signal,
            "indicators": {
                "rsi": rsi,
                "macd_hist": macd_hist
            },
            "reasons": reasons
        }
