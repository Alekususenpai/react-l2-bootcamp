import { Outlet } from "react-router";
import Navigation from "../components/Navigation";
import ProgrammaticNavigation from "../components/ProgrammaticNavigation";
import DynamicRoutes from "../components/DynamicRoutes";

export default function Layout() {
  return (
    <div className="p-6">
      <h2 className="mb-6 text-2xl font-bold">
        Company Website with Multi-Page Navigation
      </h2>
      <div className="space-y-6">
        <Navigation />
        <div className="min-h-[300px] rounded-lg border dark:border-gray-700 p-4">
          <Outlet />
        </div>
        <DynamicRoutes />
        <ProgrammaticNavigation />
      </div>
    </div>
  );
}
