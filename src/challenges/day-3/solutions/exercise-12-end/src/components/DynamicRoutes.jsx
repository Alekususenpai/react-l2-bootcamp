import { NavLink } from "react-router";

export default function DynamicRoutes() {
  const linkClass = ({ isActive }) =>
    `px-4 py-2 text-white rounded inline-block ${
      isActive
        ? "bg-blue-700 hover:bg-blue-800"
        : "bg-blue-500 hover:bg-blue-600"
    }`;

  return (
    <div className="rounded-lg border dark:border-gray-700 p-4">
      <h3 className="mb-4 text-lg font-semibold">👥 Team Member Profiles</h3>
      <p className="mb-3 text-sm text-gray-600 dark:text-gray-400">
        Click to view different team member profiles (dynamic routes):
      </p>
      <div className="space-x-2">
        <NavLink to="/profile/123" className={linkClass}>
          Sarah (ID: 123)
        </NavLink>
        <NavLink to="/profile/456" className={linkClass}>
          Marcus (ID: 456)
        </NavLink>
        <NavLink to="/profile/789" className={linkClass}>
          Lisa (ID: 789)
        </NavLink>
      </div>
    </div>
  );
}
