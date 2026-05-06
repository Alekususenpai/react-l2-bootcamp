import { useState } from "react";

const faqCategories = {
  general: [
    {
      id: 1,
      question: "What are your shipping options?",
      answer:
        "We offer standard (5-7 days) and express shipping (2-3 days). Free shipping on orders over $100.",
    },
    {
      id: 2,
      question: "What is your return policy?",
      answer:
        "30-day returns on all items. Products must be unused and in original packaging.",
    },
    {
      id: 3,
      question: "Do you ship internationally?",
      answer:
        "Yes, we ship to over 50 countries. International shipping takes 10-15 business days.",
    },
  ],
  account: [
    {
      id: 4,
      question: "How do I reset my password?",
      answer:
        "Click 'Forgot Password' on the login page. We'll send you a reset link within 5 minutes.",
    },
    {
      id: 5,
      question: "How do I update my billing info?",
      answer:
        "Go to Account Settings > Billing to update your payment methods and billing address.",
    },
    {
      id: 6,
      question: "Can I change my email address?",
      answer:
        "Yes, go to Account Settings > Profile. You'll need to verify your new email address.",
    },
  ],
};

const products = [
  { id: 1, name: "Laptop", price: 999 },
  { id: 2, name: "Mouse", price: 29 },
  { id: 3, name: "Keyboard", price: 79 },
];

export default function Exercise7End() {
  // Cart is an object keyed by product ID, so quantity lookup is O(1): cart[productId].
  const [cart, setCart] = useState({ 1: 0, 2: 0, 3: 0 });
  const [faqCategory, setFaqCategory] = useState("general");

  const totalItems = Object.values(cart).reduce((sum, qty) => sum + qty, 0);
  const subtotal = products.reduce(
    (sum, product) => sum + product.price * cart[product.id],
    0
  );
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  const updateQuantity = (productId, change) => {
    setCart((prev) => ({
      ...prev,
      // Computed property key updates only the one product by ID.
      // Math.max(0, ...) clamps the quantity so it can't go below 0.
      [productId]: Math.max(0, prev[productId] + change),
    }));
  };

  return (
    <div className="p-6">
      <h2 className="mb-6 text-2xl font-bold">Shopping Cart</h2>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div>
          <h3 className="mb-4 text-xl font-semibold">Your Cart</h3>
          <div className="space-y-3">
            {products.map((product) => (
              <div
                key={product.id}
                className="flex items-center justify-between rounded-lg border p-3"
              >
                <div>
                  <p className="font-medium">{product.name}</p>
                  <p className="text-sm text-gray-600">${product.price}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => updateQuantity(product.id, -1)}
                    className="rounded bg-red-500 px-2 py-1 text-sm text-white"
                  >
                    -
                  </button>
                  <span className="font-bold">{cart[product.id]}</span>
                  <button
                    onClick={() => updateQuantity(product.id, 1)}
                    className="rounded bg-green-500 px-2 py-1 text-sm text-white"
                  >
                    +
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 space-y-2 border-t p-3">
            <div className="flex justify-between text-sm">
              <span>Total Items:</span>
              <span className="font-medium">{totalItems}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Subtotal:</span>
              <span className="font-medium">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Tax (10%):</span>
              <span className="font-medium">${tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between border-t pt-2 text-lg font-bold">
              <span>Total:</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        <div>
          <h3 className="mb-4 text-xl font-semibold">FAQ</h3>

          <div className="mb-4">
            <label
              htmlFor="faq-category"
              className="mb-2 block text-sm font-medium"
            >
              Select Category:
            </label>
            <select
              id="faq-category"
              value={faqCategory}
              onChange={(e) => setFaqCategory(e.target.value)}
              className="w-full rounded-md border p-2"
            >
              <option value="general">General Questions</option>
              <option value="account">Account & Billing</option>
            </select>
          </div>

          {/* Passing `faqCategory` as the key forces React to unmount and remount
              the Accordion whenever the category changes, resetting its internal
              open/closed state automatically without extra logic. */}
          <Accordion key={faqCategory} items={faqCategories[faqCategory]} />
        </div>
      </div>
    </div>
  );
}

function Accordion({ items }) {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <div className="space-y-2">
      {items.map((item, index) => (
        <AccordionItem
          key={item.id}
          item={item}
          index={index}
          isActive={index === activeIndex}
          onToggle={() => setActiveIndex(index === activeIndex ? null : index)}
        />
      ))}
    </div>
  );
}

function AccordionItem({ item, isActive, onToggle }) {
  return (
    <div className="rounded-lg border">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between p-3 text-left font-medium hover:bg-gray-50"
      >
        {item.question}
        <span
          className={`transform text-gray-400 transition-transform ${
            isActive ? "rotate-180" : ""
          }`}
        >
          ▼
        </span>
      </button>
      {isActive && (
        <div className="border-t bg-gray-50 p-3">
          <p className="text-sm text-gray-700">{item.answer}</p>
        </div>
      )}
    </div>
  );
}
