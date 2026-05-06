import { useState, useEffect } from "react";

const fetchStockPrice = async () => {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  return {
    symbol: "AAPL",
    price: 150.25 + Math.random() * 10 - 5,
    change: (Math.random() * 4 - 2).toFixed(2),
  };
};

export default function Exercise9End() {
  const [stock, setStock] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Effect 1: Fetch the initial stock price on mount.
  // The `ignore` flag prevents a stale async response from updating state
  // if the component unmounts before the fetch completes (race condition guard).
  useEffect(() => {
    let ignore = false;

    const loadStock = async () => {
      try {
        const data = await fetchStockPrice();
        // Check AFTER the fetch resolves: the component may have unmounted
        // during the 1-second wait, so ignore could now be true.
        if (!ignore) {
          setStock(data);
          setLoading(false);
        }
      } catch (error) {
        if (!ignore) {
          setError(error);
          setLoading(false);
        }
      }
    };

    loadStock();

    // Cleanup: set ignore=true so any in-flight fetch result is discarded
    return () => {
      ignore = true;
    };
  }, []); // Empty deps → runs once on mount

  useEffect(() => {
    if (loading) return;

    let ignore = false;

    const intervalId = setInterval(async () => {
      if (ignore) return;
      try {
        const data = await fetchStockPrice();
        setStock(data);
      } catch (error) {
        setError(error);
      }
    }, 5000);

    return () => {
      ignore = true;
      clearInterval(intervalId);
    };
  }, [loading]);

  const isPositive = stock && parseFloat(stock.change) >= 0;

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
            <div className="text-sm font-semibold text-gray-600">
              {stock.symbol}
            </div>
            <div className="text-5xl font-bold">${stock.price.toFixed(2)}</div>
            <div
              className={`text-lg font-medium ${
                isPositive ? "text-green-600" : "text-red-600"
              }`}
            >
              {isPositive ? "▲" : "▼"} {Math.abs(stock.change)}%
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
