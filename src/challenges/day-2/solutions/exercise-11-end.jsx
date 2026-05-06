import { useState, useEffect } from "react";

const products = [
  { id: 1, name: "Laptop", price: 999 },
  { id: 2, name: "Mouse", price: 29 },
  { id: 3, name: "Keyboard", price: 89 },
  { id: 4, name: "Monitor", price: 299 },
  { id: 5, name: "Headphones", price: 79 },
];

export default function Exercise11End() {
  const [cart, setCart] = useLocalStorage("cart", []);

  return (
    <div className="max-w-4xl p-6">
      <h2 className="mb-6 text-2xl font-bold">🛒 Shopping Cart</h2>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <ProductSearch cart={cart} setCart={setCart} />
        <Cart cart={cart} setCart={setCart} />
      </div>
    </div>
  );
}

function ProductSearch({ setCart }) {
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 300);

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        // Product already in cart: return a new array with the quantity incremented.
        // map preserves all other items unchanged (immutable update).
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      // Product not in cart yet: append it with quantity 1.
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  return (
    <div className="rounded-lg border p-4">
      <h3 className="mb-4 text-lg font-semibold">Products</h3>
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search products..."
        className="mb-4 w-full rounded-lg border p-3"
      />
      <div className="space-y-2">
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            className="flex items-center justify-between rounded bg-gray-50 p-3"
          >
            <div>
              <div className="font-medium">{product.name}</div>
              <div className="text-sm text-gray-600">${product.price}</div>
            </div>
            <button
              onClick={() => addToCart(product)}
              className="rounded bg-blue-500 px-3 py-1 text-white hover:bg-blue-600"
            >
              Add
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function Cart({ cart, setCart }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="rounded-lg border p-4">
      <h3 className="mb-4 text-lg font-semibold">Your Cart</h3>
      {cart.length === 0 ? (
        <p className="text-gray-500">Cart is empty</p>
      ) : (
        <>
          <div className="mb-4 space-y-2">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between rounded bg-gray-50 p-3"
              >
                <div>
                  <div className="font-medium">{item.name}</div>
                  <div className="text-sm text-gray-600">
                    Quantity: {item.quantity}
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-medium">
                    ${item.price * item.quantity}
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-sm text-red-500 hover:underline"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="border-t pt-4">
            <div className="flex items-center justify-between text-lg font-bold">
              <span>Total:</span>
              <span>${total}</span>
            </div>
          </div>
        </>
      )}
      <p className="mt-4 text-sm text-green-600">✓ Cart auto-saved</p>
    </div>
  );
}

function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    const saved = localStorage.getItem(key);
    if (saved && saved !== "undefined") {
      return JSON.parse(saved);
    }
    return initialValue;
  });

  // Sync state to localStorage whenever `key` or `value` changes.
  // This keeps the stored value always up to date without needing
  // to call localStorage.setItem manually at every call site.
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]); // Re-runs whenever the key or value changes

  return [value, setValue];
}

function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  // Each time `value` or `delay` changes, start a new timer.
  // The debounced value is only updated after the user stops
  // changing `value` for `delay` milliseconds.
  // Cleanup cancels the previous timer so rapid changes don't
  // fire intermediate updates (this is the core of debouncing).
  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(timeout); // Cancel timer if value/delay changes before it fires
  }, [value, delay]);

  return debouncedValue;
}
