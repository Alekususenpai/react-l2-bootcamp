import { NavLink } from "react-router";

export default function Navigation() {
  const linkClass = ({ isActive }) =>
    `px-4 py-2 rounded inline-block ${
      isActive
        ? "bg-blue-500 text-white"
        : "bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600"
    }`;

  return (
    <nav className="rounded-lg border dark:border-gray-700 bg-linear-to-r from-blue-50 to-indigo-50 p-4 dark:from-blue-950 dark:to-indigo-950">
      <h3 className="mb-4 text-lg font-semibold">🧭 Main Navigation</h3>
      <div className="space-x-2">
        <NavLink to="/" end className={linkClass}>
          Home
        </NavLink>
        <NavLink to="/about" className={linkClass}>
          About
        </NavLink>
        <NavLink to="/contact" className={linkClass}>
          Contact
        </NavLink>
      </div>
    </nav>
  );
}
