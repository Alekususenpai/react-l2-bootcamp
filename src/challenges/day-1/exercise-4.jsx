const employees = [
  {
    id: 1,
    name: "Sarah Chen",
    role: "Senior Frontend Developer",
    email: "sarah.chen@company.com",
    department: "Engineering",
    location: "San Francisco",
    status: "Available",
    skills: ["React", "TypeScript", "CSS"],
    yearsExperience: 5,
  },
  {
    id: 2,
    name: "Marcus Rodriguez",
    role: "Backend Developer",
    email: "marcus.r@company.com",
    department: "Engineering",
    location: "Austin",
    status: "In Meeting",
    skills: ["Node.js", "Python", "PostgreSQL"],
    yearsExperience: 3,
  },
  {
    id: 3,
    name: "Lisa Park",
    role: "UX Designer",
    email: "lisa.park@company.com",
    department: "Design",
    location: "Remote",
    status: "Available",
    skills: ["Figma", "UI Design", "Research"],
    yearsExperience: 4,
  },
];

export default function Exercise4() {
  return (
    <div className="p-6">
      <h2 className="mb-6 text-2xl font-bold">Company Directory</h2>

      <div className="space-y-4">
        <div className="rounded-lg border p-4">
          <div className="mb-2 flex items-start justify-between">
            <div>
              <h3 className="text-lg font-semibold">{employees[0].name}</h3>
              <p className="text-gray-600">{employees[0].role}</p>
            </div>
            <div className="rounded bg-gray-100 px-2 py-1 text-xs font-medium text-gray-700">
              {employees[0].yearsExperience}{" "}
              {employees[0].yearsExperience === 1 ? "year" : "years"}
            </div>
          </div>

          <div className="mb-3">
            <p className="text-sm text-gray-500">
              {employees[0].department} • {employees[0].location}
            </p>
            <p className="text-sm text-gray-500">{employees[0].email}</p>
          </div>

          <div className="mb-3">
            <p className="mb-1 text-xs font-medium text-gray-500">Skills:</p>
            <div className="flex flex-wrap gap-2">
              <span className="rounded bg-blue-50 px-2 py-1 text-xs text-blue-700">
                {employees[0].skills[0]}
              </span>
              <span className="rounded bg-blue-50 px-2 py-1 text-xs text-blue-700">
                {employees[0].skills[1]}
              </span>
              <span className="rounded bg-blue-50 px-2 py-1 text-xs text-blue-700">
                {employees[0].skills[2]}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-gray-500">Status:</span>
            <span className="text-xs font-semibold text-green-600">
              {employees[0].status}
            </span>
            <div className="h-2 w-2 rounded-full bg-green-500"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
