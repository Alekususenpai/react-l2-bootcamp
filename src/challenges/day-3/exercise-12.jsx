export default function Exercise12() {
  return (
    <div className="p-6">
      <h2 className="mb-6 text-2xl font-bold">
        Company Website with Multi-Page Navigation
      </h2>
      <ReactRouterApp />
    </div>
  );
}

function ReactRouterApp() {
  return (
    <div className="space-y-6">
      <Navigation />
      <div className="min-h-75 rounded-lg border p-4">
        <div className="py-12 text-center text-gray-500 dark:text-gray-400">
          <p className="text-lg">
            Set up React Router to display page content here
          </p>
          <p className="mt-2 text-sm">Pages: Home, About, Contact, Profile</p>
        </div>
      </div>
      <DynamicRoutes />
      <ProgrammaticNavigation />
    </div>
  );
}

function Navigation() {
  // TODO: Use this with NavLink className prop for active styling
  const linkClass = ({ isActive }) =>
    `px-4 py-2 rounded inline-block ${
      isActive
        ? "bg-blue-500 text-white"
        : "bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600"
    }`;

  return (
    <nav className="rounded-lg border bg-linear-to-r from-blue-50 to-indigo-50 p-4 dark:from-blue-950 dark:to-indigo-950">
      <h3 className="mb-4 text-lg font-semibold">🧭 Main Navigation</h3>
      <div className="space-x-2">
        <a className="inline-block rounded bg-gray-200 px-4 py-2 text-gray-700 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600">
          Home
        </a>
        <a className="inline-block rounded bg-gray-200 px-4 py-2 text-gray-700 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600">
          About
        </a>
        <a className="inline-block rounded bg-gray-200 px-4 py-2 text-gray-700 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600">
          Contact
        </a>
      </div>
    </nav>
  );
}

function DynamicRoutes() {
  // TODO: Use this with NavLink className prop for active styling
  const linkClass = ({ isActive }) =>
    `px-4 py-2 text-white rounded inline-block ${
      isActive
        ? "bg-blue-700 hover:bg-blue-800"
        : "bg-blue-500 hover:bg-blue-600"
    }`;

  return (
    <div className="rounded-lg border p-4">
      <h3 className="mb-4 text-lg font-semibold">👥 Team Member Profiles</h3>
      <p className="mb-3 text-sm text-gray-600 dark:text-gray-400">
        Click to view different team member profiles (dynamic routes):
      </p>
      <div className="space-x-2">
        <a className="inline-block rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600">
          Sarah (ID: 123)
        </a>
        <a className="inline-block rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600">
          Marcus (ID: 456)
        </a>
        <a className="inline-block rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600">
          Lisa (ID: 789)
        </a>
      </div>
    </div>
  );
}

function ProgrammaticNavigation() {
  return (
    <div className="rounded-lg border p-4">
      <h3 className="mb-4 text-lg font-semibold">⚡ Quick Actions</h3>
      <div className="space-x-2">
        <button className="rounded bg-green-500 px-4 py-2 text-white hover:bg-green-600">
          View Featured Member (Marcus)
        </button>
        <button className="rounded bg-purple-500 px-4 py-2 text-white hover:bg-purple-600">
          ← Back
        </button>
        <button className="rounded bg-orange-500 px-4 py-2 text-white hover:bg-orange-600">
          Forward →
        </button>
      </div>
    </div>
  );
}

function Home() {
  return (
    <div className="py-12 text-center">
      <h2 className="mb-4 text-2xl font-bold">Welcome to TechCorp</h2>
      <p className="text-gray-600 dark:text-gray-400">
        Your trusted partner in digital innovation and technology solutions.
      </p>
    </div>
  );
}

function About() {
  return (
    <div className="py-12 text-center">
      <h2 className="mb-4 text-2xl font-bold">About Our Company</h2>
      <p className="text-gray-600 dark:text-gray-400">
        We've been delivering cutting-edge technology solutions since 2010.
      </p>
    </div>
  );
}

function Contact() {
  return (
    <div className="py-12 text-center">
      <h2 className="mb-4 text-2xl font-bold">Contact Page</h2>
      <p className="text-gray-600 dark:text-gray-400">Get in touch with us!</p>
    </div>
  );
}

const teamMembers = {
  123: { name: "Sarah Chen", role: "Senior Developer" },
  456: { name: "Marcus Rodriguez", role: "Backend Developer" },
  789: { name: "Lisa Park", role: "UX Designer" },
};

function Profile({ id }) {
  const member = teamMembers[id];

  return (
    <div className="py-12 text-center">
      <h2 className="mb-4 text-2xl font-bold">
        {member ? member.name : `Team Member #${id}`}
      </h2>
      <p className="text-gray-600 dark:text-gray-400">
        {member ? member.role : `Profile ID: ${id}`}
      </p>
    </div>
  );
}
