import { Fragment } from "react";

const name = "React Developer";
const email = "developer@example.com";
const location = "San Francisco, CA";
const isLearning = true;
const isAvailable = false;
const skills = [
  { id: 1, name: "JavaScript", level: "advanced" },
  { id: 2, name: "React", level: "intermediate" },
  { id: 3, name: "TypeScript", level: "beginner" },
];
const completedProjects = 5;
const hoursPerWeek = 40;
const certifications = [
  "Mid-Level React Developer",
  "Junior JavaScript Developer",
];

const getCurrentTime = () => new Date().toLocaleTimeString();

export default function Exercise3End() {
  return (
    <div className="mx-auto max-w-2xl space-y-4 p-6">
      <h2 className="border-b pb-2 text-2xl font-bold">Developer Portfolio</h2>

      <p className="text-lg font-medium">{name}</p>
      <p>{email}</p>
      <p>{location}</p>
      <p className="text-sm text-gray-500">Last updated: {getCurrentTime()}</p>

      {isLearning ? (
        <p className="text-green-600">🎉 Currently learning React!</p>
      ) : (
        <p>Ready to start learning?</p>
      )}

      <p>{isAvailable ? "✓ Available for work" : "Not available"}</p>

      <div>
        <h3 className="mb-2 font-semibold">Technical Skills</h3>
        {skills.map((skill, index) => (
          <Fragment key={skill.id}>
            <p
              className={`rounded p-2 ${
                skill.level === "advanced"
                  ? "bg-green-50"
                  : skill.level === "intermediate"
                    ? "bg-yellow-50"
                    : "bg-blue-50"
              }`}
            >
              {skill.name} ({skill.level})
            </p>
            {index < skills.length - 1 && <p className="text-center">↓</p>}
          </Fragment>
        ))}
      </div>

      <div>
        <h3 className="mb-2 font-semibold">About</h3>
        <p>
          Passionate about building modern web applications. I've completed{" "}
          {completedProjects} projects using React and dedicate {hoursPerWeek}{" "}
          hours per week to coding.
        </p>
      </div>

      <div>
        <h3 className="mb-2 font-semibold">Certifications</h3>
        <p>{certifications.join(", ")}</p>
      </div>

      {completedProjects >= 5 && (
        <p className="rounded p-2" style={{ backgroundColor: "#d1fae5" }}>
          ✅ Portfolio Complete!
        </p>
      )}
    </div>
  );
}
