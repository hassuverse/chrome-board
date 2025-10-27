export const mockProjects = [
  { id: '1', name: 'Work', color: '#3b82f6', taskCount: 5 },
  { id: '2', name: 'Personal', color: '#10b981', taskCount: 3 },
  { id: '3', name: 'Learning', color: '#f59e0b', taskCount: 2 }
];

export const mockTasks = [
  {
    id: '1',
    title: 'Complete project proposal',
    description: 'Draft and finalize the Q1 project proposal document',
    projectId: '1',
    priority: 'high',
    deadline: '2025-07-25',
    status: 'todo',
    createdAt: '2025-07-15'
  },
  {
    id: '2',
    title: 'Review team feedback',
    description: 'Go through all team member feedback from last sprint',
    projectId: '1',
    priority: 'medium',
    deadline: '2025-07-22',
    status: 'in-progress',
    createdAt: '2025-07-14'
  },
  {
    id: '3',
    title: 'Update documentation',
    description: 'Update API documentation with new endpoints',
    projectId: '1',
    priority: 'low',
    deadline: '2025-07-28',
    status: 'done',
    createdAt: '2025-07-10'
  },
  {
    id: '4',
    title: 'Grocery shopping',
    description: 'Buy weekly groceries and household items',
    projectId: '2',
    priority: 'medium',
    deadline: '2025-07-20',
    status: 'todo',
    createdAt: '2025-07-16'
  },
  {
    id: '5',
    title: 'Book dentist appointment',
    description: 'Schedule routine checkup for next month',
    projectId: '2',
    priority: 'low',
    deadline: '2025-07-30',
    status: 'todo',
    createdAt: '2025-07-15'
  },
  {
    id: '6',
    title: 'Finish React course',
    description: 'Complete remaining 3 modules of advanced React course',
    projectId: '3',
    priority: 'high',
    deadline: '2025-07-27',
    status: 'in-progress',
    createdAt: '2025-07-12'
  },
  {
    id: '7',
    title: 'Practice coding challenges',
    description: 'Solve 5 medium-level LeetCode problems',
    projectId: '3',
    priority: 'medium',
    deadline: '2025-07-24',
    status: 'in-progress',
    createdAt: '2025-07-13'
  },
  {
    id: '8',
    title: 'Team meeting preparation',
    description: 'Prepare slides and agenda for weekly team sync',
    projectId: '1',
    priority: 'high',
    deadline: '2025-07-21',
    status: 'todo',
    createdAt: '2025-07-17'
  },
  {
    id: '9',
    title: 'Pay utility bills',
    description: 'Pay electricity and water bills before due date',
    projectId: '2',
    priority: 'high',
    deadline: '2025-07-23',
    status: 'done',
    createdAt: '2025-07-11'
  },
  {
    id: '10',
    title: 'Code review',
    description: 'Review pull requests from junior developers',
    projectId: '1',
    priority: 'medium',
    deadline: '2025-07-26',
    status: 'todo',
    createdAt: '2025-07-16'
  }
];

export const getProjectById = (projectId) => {
  return mockProjects.find(p => p.id === projectId);
};

export const getTasksByProject = (projectId) => {
  return mockTasks.filter(t => t.projectId === projectId);
};

export const getTaskStats = (tasks) => {
  const total = tasks.length;
  const todo = tasks.filter(t => t.status === 'todo').length;
  const inProgress = tasks.filter(t => t.status === 'in-progress').length;
  const done = tasks.filter(t => t.status === 'done').length;
  const highPriority = tasks.filter(t => t.priority === 'high' && t.status !== 'done').length;
  const overdue = tasks.filter(t => {
    const deadline = new Date(t.deadline);
    const today = new Date();
    return deadline < today && t.status !== 'done';
  }).length;
  
  return { total, todo, inProgress, done, highPriority, overdue };
};