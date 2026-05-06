# Exercise 11: Custom Hooks & Logic Reuse

You're building a shopping cart that persists items across page refreshes and debounces product search. This exercise demonstrates creating reusable custom hooks.

## Requirements

- Create `useLocalStorage(key, initialValue)` custom hook that initializes state from localStorage and syncs updates back to localStorage
- Create `useDebounce(value, delay)` custom hook that returns a debounced value using `useEffect` with cleanup
- Use `useLocalStorage` to persist cart state across page refreshes, and use `useDebounce` to debounce the product search input with a 300ms delay

> 💡 Custom hooks let you extract and reuse component logic - they follow the "use" naming convention and can call other hooks!

## Training Resources

👉 [Training Module: Chapter 7: Hooks - Custom Hooks](https://certificates.dev/react/dashboard/training/level-2-training?chapter=chapter-7-hooks&part=101)

**Prep Guide Sources:**

- [Reusing Logic with Custom Hooks](https://react.dev/learn/reusing-logic-with-custom-hooks)
- [Rules of Hooks](https://react.dev/reference/rules/rules-of-hooks)
- [Seperating Events from Effects](https://react.dev/learn/separating-events-from-effects)
