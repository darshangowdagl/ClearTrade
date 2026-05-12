export default function Hero() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="py-24 border-b border-gray-200 text-center">
        <h1 className="text-4xl md:text-5xl font-semibold text-gray-800 mb-4">
          Pricing
        </h1>
        <h3 className="text-xl text-gray-600">
          Free equity investments and flat ₹20 intraday and F&O trades
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 py-20 text-center">
        <div className="p-4">
          <img
            src="media/images/pricingEquity.svg"
            alt="Free Equity"
            className="w-[60%] mx-auto mb-6"
          />
          <h1 className="text-2xl font-medium text-gray-800 mb-4">
            Free equity delivery
          </h1>
          <p className="text-gray-500 leading-relaxed">
            All equity delivery investments (NSE, BSE), are absolutely free — ₹
            0 brokerage.
          </p>
        </div>
        <div className="p-4">
          <img
            src="media/images/intradayTrades.svg"
            alt="Intraday Trades"
            className="w-[60%] mx-auto mb-6"
          />
          <h1 className="text-2xl font-medium text-gray-800 mb-4">
            Intraday and F&O trades
          </h1>
          <p className="text-gray-500 leading-relaxed">
            Flat Rs. 20 or 0.03% (whichever is lower) per executed order on
            intraday trades across equity, currency, and commodity trades.
          </p>
        </div>
        <div className="p-4">
          <img
            src="media/images/pricingEquity.svg"
            alt="Free Direct MF"
            className="w-[60%] mx-auto mb-6"
          />
          <h1 className="text-2xl font-medium text-gray-800 mb-4">
            Free direct MF
          </h1>
          <p className="text-gray-500 leading-relaxed">
            All direct mutual fund investments are absolutely free — ₹ 0
            commissions & DP charges.
          </p>
        </div>
      </div>
    </div>
  );
}
