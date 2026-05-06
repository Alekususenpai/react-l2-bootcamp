# Exercise 9: Side Effects with useEffect

You're building a stock price ticker that fetches stock data and periodically refreshes it. This exercise demonstrates data fetching with cleanup and synchronizing with intervals.

## Requirements

- Create a `useEffect` to fetch stock data on mount using `fetchStockPrice`, with an `ignore` flag to prevent race conditions and cleanup
- Create a second `useEffect` to set up an interval that refreshes stock data every 5 seconds when loading is complete, with proper cleanup of the interval and an `ignore` flag
- Handle loading and error states appropriately in the UI

> 💡 Always clean up effects (intervals, subscriptions) to prevent memory leaks, and use dependency arrays to control when effects re-run!

## Training Resources

👉 [Training Module: Chapter 7: Hooks - Effects](https://certificates.dev/react/dashboard/training/level-2-training?chapter=chapter-7-hooks&part=88)

**Prep Guide Sources:**

- [Synchronizing with Effects](https://react.dev/learn/synchronizing-with-effects)
- [`useEffect`](https://react.dev/reference/react/useEffect)
- [You Might Not Need an Effect](https://react.dev/learn/you-might-not-need-an-effect)
- [Lifecycle of Reactive Effects](https://react.dev/learn/lifecycle-of-reactive-effects)
- [Removing Effect Dependencies](https://react.dev/learn/removing-effect-dependencies)
