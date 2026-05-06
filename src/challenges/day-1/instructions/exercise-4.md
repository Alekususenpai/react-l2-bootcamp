# Exercise 4: Components & Props

You're building a team directory for a software company with reusable employee cards that display information in a consistent format. This exercise demonstrates creating reusable components, passing data via props, and conditional rendering.

## Requirements

- Create an `EmployeeCard` component that accepts props for employee data (name, role, email, department, location, status, skills, yearsExperience)
- Create an `ExperienceBadge` component that displays years of experience with proper pluralization
- Create a `ContactInfo` component that displays email, department, and location
- Create a `SkillsList` component that maps over the skills array to render `SkillTag` components with proper `key` props
- Create a `SkillTag` component to display individual skills with styling
- Create a `StatusBadge` component that conditionally renders the green status indicator dot using the `&&` operator (only for "Available" status)
- Map over the `employees` array to render multiple `EmployeeCard` components with proper `key` props

> 💡 Components are reusable building blocks - compose smaller components together, use props to pass data between them, and use conditional rendering to show/hide content!

## Training Resources

👉 [Training Module: Chapter 4: Components](https://certificates.dev/react/dashboard/training/level-2-training?chapter=chapter-4-components&part=44)

**Prep Guide Sources:**

- [Your First Component](https://react.dev/learn/your-first-component) • [Importing and Exporting Components](https://react.dev/learn/importing-and-exporting-components) • [Passing Props to a Component](https://react.dev/learn/passing-props-to-a-component)
- [Keeping Components Pure](https://react.dev/learn/keeping-components-pure) • [`<StrictMode>`](https://react.dev/reference/react/StrictMode) • [Understanding Your UI as a Tree](https://react.dev/learn/understanding-your-ui-as-a-tree)
- [Components and Hooks must be pure](https://react.dev/reference/rules/components-and-hooks-must-be-pure) • [React Calls Components and Hooks](https://react.dev/reference/rules/react-calls-components-and-hooks)
