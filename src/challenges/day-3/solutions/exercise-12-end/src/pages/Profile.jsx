import { useParams } from "react-router";

const teamMembers = {
  123: { name: "Sarah Chen", role: "Senior Developer" },
  456: { name: "Marcus Rodriguez", role: "Backend Developer" },
  789: { name: "Lisa Park", role: "UX Designer" },
};

export default function Profile() {
  const { id } = useParams();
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
