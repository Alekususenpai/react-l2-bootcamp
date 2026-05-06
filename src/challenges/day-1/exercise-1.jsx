const employee = {
  id: 101,
  name: "Sarah Chen",
  email: "sarah.chen@techcorp.com",
  department: "Frontend",
  role: "Senior Developer",
  experience: 5,
  skills: ["React", "TypeScript", "CSS", "Node.js"],
};

const frontendTeam = ["React", "Vue", "Angular"];
const backendTeam = ["Node.js", "Python", "PostgreSQL", "Node.js"];
const teamExperience = [3, 5, 2, 7, 4];

export default function Exercise1() {
  const name = "";
  const role = "";
  const email = "";
  const experience = "";
  const allSkills = "";

  const skillsList = "";
  const skillCount = "";

  const totalExperience = "";
  const averageExperience = "";
  const seniorMembers = "";

  const formattedExperience = "";
  const teamSummaryMessage = "";

  return (
    <div className="p-6">
      <h2 className="mb-6 text-2xl font-bold">Tech Company Dashboard</h2>

      <div className="space-y-4">
        <div className="rounded-lg border p-4">
          <h3 className="mb-2 text-lg font-semibold">Employee Profile</h3>
          <p>
            <strong>Name:</strong> {name}
          </p>
          <p>
            <strong>Role:</strong> {role}
          </p>
          <p>
            <strong>Email:</strong> {email}
          </p>
          <p>
            <strong>Experience:</strong> {formattedExperience}
          </p>
        </div>

        <div className="rounded-lg border bg-blue-50 p-4">
          <h3 className="mb-2 text-lg font-semibold">Team Summary</h3>
          <p className="italic">{teamSummaryMessage}</p>
        </div>

        <div className="rounded-lg border p-4">
          <h3 className="mb-2 text-lg font-semibold">Team Skills</h3>
          <p>
            <strong>All Unique Skills:</strong> {skillsList}
          </p>
          <p>
            <strong>Total Technologies:</strong> {skillCount}
          </p>
        </div>

        <div className="rounded-lg border p-4">
          <h3 className="mb-2 text-lg font-semibold">Team Statistics</h3>
          <p>
            <strong>Total Team Experience:</strong> {totalExperience} years
          </p>
          <p>
            <strong>Average Experience:</strong> {averageExperience} years
          </p>
          <p>
            <strong>Senior Members (5+ years):</strong> {seniorMembers}
          </p>
        </div>
      </div>
    </div>
  );
}
