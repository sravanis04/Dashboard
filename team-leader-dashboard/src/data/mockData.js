export const mockTasks = [
  {
    id: 1,
    title: 'Develop User Authentication API',
    description: 'Create endpoints for user registration, login, and logout. Implement JWT for security.',
    assignedBy: 'Admin',
    assignedTo: 'Team Leader',
    teamMember: 'Alice Johnson',
    deadline: '2023-12-15',
    status: 'In Progress', // Pending, In Progress, Completed, Submitted
  },
  {
    id: 2,
    title: 'Design the Landing Page UI',
    description: 'Create a high-fidelity mockup for the new landing page in Figma.',
    assignedBy: 'Team Leader',
    assignedTo: 'Bob Williams',
    teamMember: 'Bob Williams',
    deadline: '2023-12-10',
    status: 'Completed',
  },
  {
    id: 3,
    title: 'Setup CI/CD Pipeline',
    description: 'Configure GitHub Actions to automatically build, test, and deploy the application.',
    assignedBy: 'Admin',
    assignedTo: 'Team Leader',
    teamMember: 'Charlie Brown',
    deadline: '2023-12-20',
    status: 'Pending',
  },
  {
    id: 4,
    title: 'Fix Login Button Bug on Mobile',
    description: 'The login button is not responsive on screen sizes smaller than 480px.',
    assignedBy: 'Team Leader',
    assignedTo: 'Alice Johnson',
    teamMember: 'Alice Johnson',
    deadline: '2023-12-08',
    status: 'Submitted',
  },
];

export const mockTeamMembers = [
  { id: 1, name: 'Alice Johnson' },
  { id: 2, name: 'Bob Williams' },
  { id: 3, name: 'Charlie Brown' },
];