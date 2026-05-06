import { useNavigate } from "react-router";

export default function ProgrammaticNavigation() {
  const navigate = useNavigate();

  return (
    <div className="rounded-lg border dark:border-gray-700 p-4">
      <h3 className="mb-4 text-lg font-semibold">⚡ Quick Actions</h3>
      <div className="space-x-2">
        <button
          onClick={() => navigate("/profile/456")}
          className="rounded bg-green-500 px-4 py-2 text-white hover:bg-green-600"
        >
          View Featured Member (Marcus)
        </button>
        <button
          onClick={() => navigate(-1)}
          className="rounded bg-purple-500 px-4 py-2 text-white hover:bg-purple-600"
        >
          ← Back
        </button>
        <button
          onClick={() => navigate(1)}
          className="rounded bg-orange-500 px-4 py-2 text-white hover:bg-orange-600"
        >
          Forward →
        </button>
      </div>
    </div>
  );
}
