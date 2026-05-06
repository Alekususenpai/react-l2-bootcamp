import { useState, type MouseEvent } from "react";

type User = {
  name: string;
  email: string;
  age: number;
};

type Product = {
  id: number;
  name: string;
  price: number;
  inStock: boolean;
};

type CartItem = Product & {
  quantity: number;
};

type UserField = keyof User;

export default function Exercise13End() {
  const [user, setUser] = useState<User>({
    name: "",
    email: "",
    age: 0,
  });

  const [products, setProducts] = useState<Product[]>([
    { id: 1, name: "Laptop", price: 999.99, inStock: true },
    { id: 2, name: "Book", price: 29.99, inStock: false },
    { id: 3, name: "Coffee", price: 4.99, inStock: true },
  ]);

  const [cart, setCart] = useState<CartItem[]>([]);

  const handleUserUpdate = (field: UserField, value: string | number) => {
    setUser((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleAddToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const handleRemoveFromCart = (productId: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleIncrementCart = (productId: number) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === productId ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const handleToggleStock = (productId: number) => {
    setProducts((prev) =>
      prev.map((product) =>
        product.id === productId
          ? { ...product, inStock: !product.inStock }
          : product
      )
    );
  };

  const calculateTotal = (items: CartItem[]): number => {
    return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  };

  return (
    <div className="mx-auto max-w-2xl p-6">
      <h2 className="mb-6 text-2xl font-bold">
        🛍️ E-Commerce Product Catalog ✅
      </h2>

      <div className="mb-6 rounded border p-4">
        <h3 className="mb-3 text-lg font-semibold">👤 Customer Profile</h3>
        <div className="space-y-3">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Name
            </label>
            <input
              type="text"
              value={user.name}
              onChange={(e) => handleUserUpdate("name", e.target.value)}
              className="w-full rounded border p-2"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              value={user.email}
              onChange={(e) => handleUserUpdate("email", e.target.value)}
              className="w-full rounded border p-2"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Age
            </label>
            <input
              type="number"
              value={user.age}
              onChange={(e) =>
                handleUserUpdate("age", parseInt(e.target.value) || 0)
              }
              className="w-full rounded border p-2"
            />
          </div>
        </div>
      </div>

      <div className="mb-6 rounded border p-4">
        <h3 className="mb-3 text-lg font-semibold">📦 Available Products</h3>
        <div className="space-y-2">
          {products.map((product) => (
            <ProductItem
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
              onToggleStock={handleToggleStock}
            />
          ))}
        </div>
      </div>

      <div className="rounded border p-4">
        <h3 className="mb-3 text-lg font-semibold">🛒 Shopping Cart</h3>
        <CartSummary
          items={cart}
          total={calculateTotal(cart)}
          onAdd={handleIncrementCart}
          onRemove={handleRemoveFromCart}
        />
      </div>
    </div>
  );
}

type ProductItemProps = {
  product: Product;
  onAddToCart: (product: Product) => void;
  onToggleStock: (productId: number) => void;
};

function ProductItem({
  product,
  onAddToCart,
  onToggleStock,
}: ProductItemProps) {
  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (product.inStock) {
      onAddToCart(product);
    }
  };

  return (
    <div className="flex items-center justify-between rounded border p-3">
      <div>
        <span className="font-medium">{product.name}</span>
        <span className="ml-2 text-gray-600">${product.price}</span>
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => onToggleStock(product.id)}
          className="rounded bg-gray-200 px-2 py-1 text-xs hover:bg-gray-300"
        >
          Toggle Stock
        </button>
        <button
          onClick={handleClick}
          disabled={!product.inStock}
          className={`rounded px-3 py-1 text-sm ${
            product.inStock
              ? "bg-blue-500 text-white hover:bg-blue-600"
              : "cursor-not-allowed bg-gray-300 text-gray-500"
          }`}
        >
          {product.inStock ? "Add to Cart" : "Sold Out"}
        </button>
      </div>
    </div>
  );
}

type CartSummaryProps = {
  items: CartItem[];
  total: number;
  onAdd: (productId: number) => void;
  onRemove: (productId: number) => void;
};

function CartSummary({ items, total, onAdd, onRemove }: CartSummaryProps) {
  if (items.length === 0) {
    return <p className="text-gray-500">Your cart is empty</p>;
  }

  return (
    <div className="space-y-2">
      {items.map((item) => (
        <div
          key={item.id}
          className="flex items-center justify-between rounded border p-2"
        >
          <div>
            <span className="font-medium">{item.name}</span>
            <span className="ml-2 text-gray-600">${item.price}</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <button
                onClick={() => onRemove(item.id)}
                className="h-6 w-6 rounded bg-gray-200 text-sm font-bold hover:bg-gray-300"
              >
                -
              </button>
              <span className="w-6 text-center">{item.quantity}</span>
              <button
                onClick={() => onAdd(item.id)}
                className="h-6 w-6 rounded bg-gray-200 text-sm font-bold hover:bg-gray-300"
              >
                +
              </button>
            </div>
            <span className="w-20 text-right font-medium">
              ${(item.price * item.quantity).toFixed(2)}
            </span>
          </div>
        </div>
      ))}
      <div className="flex justify-between border-t pt-2 font-bold">
        <span>Total:</span>
        <span>${total.toFixed(2)}</span>
      </div>
    </div>
  );
}
