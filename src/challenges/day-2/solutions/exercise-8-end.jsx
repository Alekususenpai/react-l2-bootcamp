import { createContext, useContext, useState } from "react";

const ThemeContext = createContext();

export default function Exercise8End() {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <Dashboard />
    </ThemeContext.Provider>
  );
}

function Dashboard() {
  const { theme } = useContext(ThemeContext);

  return (
    <div
      className={`p-6 ${
        theme === "dark" ? "bg-gray-900 text-white" : "bg-gray-50 text-black"
      }`}
    >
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
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div
      className={`flex items-center justify-between rounded-lg border p-4 shadow-sm ${
        theme === "dark"
          ? "border-gray-700 bg-gray-800"
          : "border-gray-200 bg-white"
      }`}
    >
      <h1 className="text-xl font-bold">Dashboard</h1>
      <button
        onClick={toggleTheme}
        className={`rounded px-3 py-1 text-sm sm:text-base ${
          theme === "dark"
            ? "bg-gray-700 text-white hover:bg-gray-600"
            : "bg-gray-200 text-black hover:bg-gray-300"
        }`}
      >
        {theme === "dark" ? "☀️ Light" : "🌙 Dark"} Mode
      </button>
    </div>
  );
}

function UserProfile() {
  const { theme } = useContext(ThemeContext);

  return (
    <div
      className={`rounded-lg border p-4 shadow-sm ${
        theme === "dark"
          ? "border-gray-700 bg-gray-800"
          : "border-gray-200 bg-white"
      }`}
    >
      <h2 className="mb-3 text-lg font-semibold">Profile</h2>
      <div className="flex items-center gap-3">
        <div className="text-3xl">👩‍💻</div>
        <div>
          <p className="font-semibold">Sarah Chen</p>
          <p
            className={`text-sm ${
              theme === "dark" ? "text-gray-400" : "text-gray-500"
            }`}
          >
            Software Developer
          </p>
        </div>
      </div>
    </div>
  );
}

function Settings() {
  const { theme } = useContext(ThemeContext);

  return (
    <div
      className={`rounded-lg border p-4 shadow-sm ${
        theme === "dark"
          ? "border-gray-700 bg-gray-800"
          : "border-gray-200 bg-white"
      }`}
    >
      <h2 className="mb-3 text-lg font-semibold">Settings</h2>
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-sm sm:text-base">Theme</span>
          <span className="text-sm sm:text-base">
            {theme === "dark" ? "🌙 Dark Mode" : "☀️ Light Mode"}
          </span>
        </div>
      </div>
    </div>
  );
}

// We can also export the ThemeProvider and a custom hook for consuming the theme context
function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context.theme;
}
