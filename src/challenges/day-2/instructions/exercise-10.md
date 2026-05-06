# Exercise 10: DOM Access with useRef

You're building a video player with playback controls, input focus management, and a click counter. This exercise demonstrates using refs for both DOM manipulation and storing values that don't trigger re-renders.

## Requirements

- Create `videoRef` and attach it to the video element, then implement play/pause handlers that call `videoRef.current.play()` and `videoRef.current.pause()`
- Create `inputRef` and attach it to the input element, then implement a focus handler that calls `inputRef.current.focus()` when the button is clicked
- Create `clickCountRef` initialized to `0`, increment it in a click handler, and display it when "Show Count" is clicked

> 💡 `useRef` serves two purposes: accessing DOM elements imperatively and storing mutable values without triggering re-renders!

## Training Resources

👉 [Training Module: Chapter 7: Hooks - Refs](https://certificates.dev/react/dashboard/training/level-2-training?chapter=chapter-7-hooks&part=90)

**Prep Guide Sources:**

- [Manipulating the DOM with Refs](https://react.dev/learn/manipulating-the-dom-with-refs)
- [`useRef`](https://react.dev/reference/react/useRef)
