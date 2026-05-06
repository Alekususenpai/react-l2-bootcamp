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

export default function Exercise4End() {
  return (
    <div className="p-6">
      <h2 className="mb-6 text-2xl font-bold">Company Directory</h2>

      <div className="space-y-4">
        {employees.map((employee) => (
          <EmployeeCard
            key={employee.id}
            name={employee.name}
            role={employee.role}
            email={employee.email}
            department={employee.department}
            location={employee.location}
            status={employee.status}
            skills={employee.skills}
            yearsExperience={employee.yearsExperience}
          />
        ))}
      </div>
    </div>
  );
}

export function EmployeeCard({
  name,
  role,
  email,
  department,
  location,
  status,
  skills,
  yearsExperience,
}) {
  return (
    <div className="rounded-lg border p-4">
      <div className="mb-2 flex items-start justify-between">
        <div>
          <h3 className="text-lg font-semibold">{name}</h3>
          <p className="text-gray-600">{role}</p>
        </div>
        <ExperienceBadge years={yearsExperience} />
      </div>
      <ContactInfo email={email} department={department} location={location} />
      <SkillsList skills={skills} />
      <StatusBadge status={status} />
    </div>
  );
}

export function ContactInfo({ email, department, location }) {
  return (
    <div className="mb-3">
      <p className="text-sm text-gray-500">
        {department} • {location}
      </p>
      <p className="text-sm text-gray-500">{email}</p>
    </div>
  );
}

export function SkillsList({ skills }) {
  return (
    <div className="mb-3">
      <p className="mb-1 text-xs font-medium text-gray-500">Skills:</p>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <SkillTag key={skill} skill={skill} />
        ))}
      </div>
    </div>
  );
}

export function SkillTag({ skill }) {
  return (
    <span className="rounded bg-blue-50 px-2 py-1 text-xs text-blue-700">
      {skill}
    </span>
  );
}

export function ExperienceBadge({ years }) {
  return (
    <div className="rounded bg-gray-100 px-2 py-1 text-xs font-medium text-gray-700">
      {years} {years === 1 ? "year" : "years"}
    </div>
  );
}

export function StatusBadge({ status }) {
  const statusColor =
    status === "Available" ? "text-green-600" : "text-orange-600";

  return (
    <div className="flex items-center gap-2">
      <span className="text-xs font-medium text-gray-500">Status:</span>
      <span className={`text-xs font-semibold ${statusColor}`}>{status}</span>
      {status === "Available" && (
        <div className="h-2 w-2 rounded-full bg-green-500"></div>
      )}
    </div>
  );
}
