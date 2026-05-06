# Exercise 3: JSX Fundamentals

You're creating a personal developer portfolio homepage that displays your information dynamically. This exercise demonstrates embedding JavaScript expressions in JSX, conditional rendering, and combining HTML-like syntax with JavaScript.

## Requirements

- Display `name`, `email`, and `location` variables
- Display the current time by calling `getCurrentTime()` function
- Show "🎉 Currently learning React!" if `isLearning` is true, otherwise "Ready to start learning?"
- Display availability status showing "✓ Available for work" or "Not available" based on `isAvailable`
- Render the `skills` array as a list of skill cards with conditional background colors based on level (advanced = green, intermediate = yellow, beginner = blue), and separator arrows (↓) between items (remember to use appropriate keys)
- Create an "About" section that combines `completedProjects` and `hoursPerWeek` into a flowing paragraph
- Display the `certifications` array as a comma-separated string
- Show a "Portfolio Complete!" badge when the developer has completed 5 or more projects, using the `style` attribute for a custom background color

> 💡 JSX combines HTML-like syntax with JavaScript power - use curly braces {} to embed any JavaScript expression!
>
> 💡 Use [Tailwind CSS utility classes](https://tailwindcss.com/docs/utility-first) for styling - the project has Tailwind configured!

## Training Resources

👉 [Training Module: Chapter 3: JSX](https://certificates.dev/react/dashboard/training/level-2-training?chapter=chapter-3-jsx&part=33)

**Prep Guide Sources:**

- [Writing Markup with JSX](https://react.dev/learn/writing-markup-with-jsx)
- [JavaScript in JSX with Curly Braces](https://react.dev/learn/javascript-in-jsx-with-curly-braces)
- [Conditional Rendering](https://react.dev/learn/conditional-rendering)
- [Rendering Lists](https://react.dev/learn/rendering-lists)
- [`<Fragment>`](https://react.dev/reference/react/Fragment)
