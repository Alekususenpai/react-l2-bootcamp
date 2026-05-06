export default function Exercise8() {
  return (
    <div className="p-6">
      <h2 className="mb-6 text-2xl font-bold">Theme & User Dashboard</h2>

      <div className="space-y-6">
        <Header />
        <UserProfile />
        <Settings />
      </div>
    </div>
  );
}

function Header() {
  return (
    <div className="flex items-center justify-between rounded-lg border bg-white p-4 shadow-sm">
      <h1 className="text-xl font-bold">Dashboard</h1>
      <button className="rounded bg-gray-200 px-3 py-1 text-sm text-black hover:bg-gray-300 sm:text-base">
        🌙 Dark Mode
      </button>
    </div>
  );
}

function UserProfile() {
  return (
    <div className="rounded-lg border bg-white p-4 shadow-sm">
      <h2 className="mb-3 text-lg font-semibold">Profile</h2>
      <div className="flex items-center gap-3">
        <div className="text-3xl">👩‍💻</div>
        <div>
          <p className="font-semibold">Sarah Chen</p>
          <p className="text-sm text-gray-500">Software Developer</p>
        </div>
      </div>
    </div>
  );
}

function Settings() {
  return (
    <div className="rounded-lg border bg-white p-4 shadow-sm">
      <h2 className="mb-3 text-lg font-semibold">Settings</h2>
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-sm sm:text-base">Theme</span>
          <span className="text-sm sm:text-base">☀️ Light Mode</span>
        </div>
      </div>
    </div>
  );
}
