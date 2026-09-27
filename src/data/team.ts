export interface TeamMember {
  id: string;
  name: string;
  role: string;
  description: string;
  photoUrl?: string; // Optional until actual photos are provided
}

export const teamMembers: TeamMember[] = [
  {
    id: "member-1",
    name: "[Team Member 1]",
    role: "[Role 1]",
    description: "[Short description about experience and specialization]",
  },
  {
    id: "member-2",
    name: "[Team Member 2]",
    role: "[Role 2]",
    description: "[Short description about experience and specialization]",
  },
  {
    id: "member-3",
    name: "[Team Member 3]",
    role: "[Role 3]",
    description: "[Short description about experience and specialization]",
  },
  {
    id: "member-4",
    name: "[Team Member 4]",
    role: "[Role 4]",
    description: "[Short description about experience and specialization]",
  },
  {
    id: "member-5",
    name: "[Team Member 5]",
    role: "[Role 5]",
    description: "[Short description about experience and specialization]",
  },
  {
    id: "member-6",
    name: "[Team Member 6]",
    role: "[Role 6]",
    description: "[Short description about experience and specialization]",
  },
  {
    id: "member-7",
    name: "[Team Member 7]",
    role: "[Role 7]",
    description: "[Short description about experience and specialization]",
  }
];
