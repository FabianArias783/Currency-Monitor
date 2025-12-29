import logging

logger = logging.getLogger(__name__)

class Trader:
    def __init__(self):
        self.is_active = False
        self.portfolio = {
            "USDT": 10000.0,
            "holdings": {}
        }
        self.trade_history = []

    def set_active(self, active: bool):
        self.is_active = active
        status = "active" if active else "inactive"
        logger.info(f"Trading bot is now {status}")

    def evaluate_trade(self, symbol, price, analysis):
        if not self.is_active:
            return None

        signal = analysis['signal']

        if "BUY" in signal and self.portfolio["USDT"] > 100:
            amount = 100 / price
            cost = 100
            self.portfolio["USDT"] -= cost
            self.portfolio["holdings"][symbol] = self.portfolio["holdings"].get(symbol, 0) + amount
            trade = {"type": "BUY", "symbol": symbol, "price": price, "amount": amount, "total": cost, "reason": signal}
            self.trade_history.append(trade)
            return trade

        elif "SELL" in signal and symbol in self.portfolio["holdings"]:
            amount = self.portfolio["holdings"][symbol]
            revenue = amount * price
            self.portfolio["USDT"] += revenue
            del self.portfolio["holdings"][symbol]
            trade = {"type": "SELL", "symbol": symbol, "price": price, "amount": amount, "total": revenue, "reason": signal}
            self.trade_history.append(trade)
            return trade

        return None

    def get_portfolio(self):
        return self.portfolio
