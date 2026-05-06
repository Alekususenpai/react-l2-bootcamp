# Exercise 12: React Router & Navigation

You're building a company website with multiple pages including Home, About, Contact, and dynamic user profiles. This exercise demonstrates client-side routing and navigation.

## Requirements

- Create a new React app: `npm create vite@latest my-react-router-app -- --template react`
- Install React Router and Tailwind CSS: `npm install react-router tailwindcss @tailwindcss/vite`
- Add the Tailwind Vite plugin to `vite.config.js` and `@import "tailwindcss";` to `index.css` — see [Vite guide](https://tailwindcss.com/docs/guides/vite)
- Copy the starter code and split components into separate files (e.g., `pages/Home.jsx`, `pages/Profile.jsx`, `components/Navigation.jsx`)
- Create a `Layout` component with shared navigation and use `<Outlet />` to render child routes
- Set up routes for `/`, `/about`, `/contact`, and `/profile/:id` nested inside the layout route
- Replace `<a>` tags with `<NavLink>` for client-side navigation
- Use the `linkClass` function with `NavLink`'s `className` prop to style active links
- Wire up team member links to their profiles (Sarah → 123, Marcus → 456, Lisa → 789)
- Use `useNavigate` for the "View Featured Member" button to go to Marcus's profile
- Use `useNavigate` with `-1` and `1` for back/forward buttons
- Use `useParams` in the Profile page to read the user ID from the URL

> 💡 React Router enables client-side navigation, maintaining app state while changing views without full page reloads!

## Training Resources

👉 [Training Module: Chapter 8: React Router](https://certificates.dev/react/dashboard/training/level-2-training?chapter=chapter-8-react-router&part=107)

**Prep Guide Sources:**

- [React Router Docs > Feature Overview](https://reactrouter.com/6.30.0/start/overview) • [Routing guide](https://reactrouter.com/7.5.1/start/declarative/routing) • [`<Link>` component](https://reactrouter.com/api/components/Link)
- [React Router Docs > `useNavigate`](https://reactrouter.com/api/hooks/useNavigate) • [`useParams`](https://reactrouter.com/api/hooks/useParams) • [`useSearchParams`](https://reactrouter.com/api/hooks/useSearchParams)
