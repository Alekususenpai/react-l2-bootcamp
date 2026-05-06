const fetchStockPrice = async () => {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  return {
    symbol: "AAPL",
    price: 150.25 + Math.random() * 10 - 5,
    change: (Math.random() * 4 - 2).toFixed(2),
  };
};

export default function Exercise9() {
  const loading = false;
  const error = null;
  const stock = {};

  return (
    <div className="p-6">
      <h2 className="mb-6 text-2xl font-bold">Stock Price Ticker</h2>

      <div className="rounded-lg border p-4">
        {loading && (
          <div className="py-8 text-center">
            <div className="animate-pulse text-gray-400">
              Loading stock data...
            </div>
          </div>
        )}
        {error && (
          <div className="py-8 text-center text-red-500">
            Error loading stock data
          </div>
        )}
        {stock && (
          <div className="space-y-2 text-center">
            <div className="text-sm font-semibold text-gray-600">AAPL</div>
            <div className="text-5xl font-bold">$42.75</div>
            <div className="text-lg font-medium">▲ 1.25%</div>
          </div>
        )}
      </div>
    </div>
  );
}
