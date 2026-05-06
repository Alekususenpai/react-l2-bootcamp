# Exercise 13: TypeScript with React

You're building an e-commerce product catalog with customer profiles, product listings, and a shopping cart. This exercise demonstrates using TypeScript to add type safety to your React application.

## Requirements

- Create types for `User`, `Product`, and `CartItem` (hint: `CartItem` extends `Product` with a `quantity`)
- Add type safety to all `useState` hooks (`user`, `products`, `cart`)
- Type the `handleUserUpdate` function using `keyof` for the field parameter
- Type all callback functions (`handleAddToCart`, `handleRemoveFromCart`, `handleToggleStock`, `calculateTotal`)
- Create props types for `ProductItem` and `CartSummary` components, including callback function types
- Type the `handleClick` event handler with the correct React event type

> 💡 TypeScript catches errors at compile time, provides better IDE support, and makes your code more maintainable!

## Training Resources

👉 [Training Module: Chapter 9: TypeScript](https://certificates.dev/react/dashboard/training/level-2-training?chapter=chapter-9-type-script&part=115)

**Prep Guide Sources:**

- [Using TypeScript](https://react.dev/learn/typescript)
