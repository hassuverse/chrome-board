import React, { useState, useMemo } from 'react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { Plus, Search, Filter } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent } from './ui/card';
import DroppableColumn from './DroppableColumn';
import TaskForm from './TaskForm';
import { mockProjects, mockTasks, getTaskStats } from '../mockData';
import { toast } from '../hooks/use-toast';

const Dashboard = () => {
  const [tasks, setTasks] = useState(mockTasks);
  const [projects] = useState(mockProjects);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState('all');

  const stats = useMemo(() => getTaskStats(tasks), [tasks]);

  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           task.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesProject = selectedProject === 'all' || task.projectId === selectedProject;
      return matchesSearch && matchesProject;
    });
  }, [tasks, searchQuery, selectedProject]);

  const tasksByStatus = useMemo(() => {
    return {
      'todo': filteredTasks.filter(t => t.status === 'todo'),
      'in-progress': filteredTasks.filter(t => t.status === 'in-progress'),
      'done': filteredTasks.filter(t => t.status === 'done')
    };
  }, [filteredTasks]);

  const handleDrop = (taskId, newStatus) => {
    setTasks(prevTasks => 
      prevTasks.map(task => 
        task.id === taskId ? { ...task, status: newStatus } : task
      )
    );
    toast({
      title: "Task moved",
      description: `Task moved to ${newStatus.replace('-', ' ')}`
    });
  };

  const handleDeleteTask = (taskId) => {
    setTasks(tasks.filter(task => task.id !== taskId));
    toast({
      title: "Task deleted",
      description: "Task has been removed successfully."
    });
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setIsFormOpen(true);
  };

  const handleSubmitTask = (taskData) => {
    if (editingTask) {
      // Update existing task
      setTasks(prevTasks =>
        prevTasks.map(task =>
          task.id === editingTask.id ? { ...task, ...taskData } : task
        )
      );
      toast({
        title: "Task updated",
        description: "Your task has been updated successfully."
      });
    } else {
      // Create new task
      const newTask = {
        id: Date.now().toString(),
        ...taskData,
        status: 'todo',
        createdAt: new Date().toISOString().split('T')[0]
      };
      setTasks([newTask, ...tasks]);
      toast({
        title: "Task created",
        description: "Your new task has been added successfully."
      });
    }
    setIsFormOpen(false);
    setEditingTask(null);
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="min-h-screen bg-white flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-4 text-white shadow-lg">
          <div className="max-w-screen-2xl mx-auto">
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-2xl font-bold">TaskFlow</h1>
              <Button
                onClick={() => {
                  setEditingTask(null);
                  setIsFormOpen(true);
                }}
                size="sm"
                className="h-9 bg-white text-indigo-600 hover:bg-gray-100"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Task
              </Button>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-6 gap-3">
              <Card className="shadow-none border-0 bg-white/90">
                <CardContent className="p-3 text-center">
                  <div className="text-xl font-bold text-indigo-600">{stats.total}</div>
                  <div className="text-xs text-gray-600">Total</div>
                </CardContent>
              </Card>
              <Card className="shadow-none border-0 bg-white/90">
                <CardContent className="p-3 text-center">
                  <div className="text-xl font-bold text-slate-600">{stats.todo}</div>
                  <div className="text-xs text-gray-600">To Do</div>
                </CardContent>
              </Card>
              <Card className="shadow-none border-0 bg-white/90">
                <CardContent className="p-3 text-center">
                  <div className="text-xl font-bold text-blue-600">{stats.inProgress}</div>
                  <div className="text-xs text-gray-600">Active</div>
                </CardContent>
              </Card>
              <Card className="shadow-none border-0 bg-white/90">
                <CardContent className="p-3 text-center">
                  <div className="text-xl font-bold text-emerald-600">{stats.done}</div>
                  <div className="text-xs text-gray-600">Done</div>
                </CardContent>
              </Card>
              <Card className="shadow-none border-0 bg-white/90">
                <CardContent className="p-3 text-center">
                  <div className="text-xl font-bold text-amber-600">{stats.highPriority}</div>
                  <div className="text-xs text-gray-600">High</div>
                </CardContent>
              </Card>
              <Card className="shadow-none border-0 bg-white/90">
                <CardContent className="p-3 text-center">
                  <div className="text-xl font-bold text-red-600">{stats.overdue}</div>
                  <div className="text-xs text-gray-600">Overdue</div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-gray-50 border-b border-gray-200 px-6 py-3 shadow-sm">
          <div className="max-w-screen-2xl mx-auto flex items-center gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search tasks..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 h-9"
              />
            </div>
            <Filter className="w-4 h-4 text-gray-500" />
            <div className="flex gap-2">
              <Button
                variant={selectedProject === 'all' ? 'default' : 'outline'}
                size="sm"
                className="h-8"
                onClick={() => setSelectedProject('all')}
              >
                All
              </Button>
              {projects.map(project => (
                <Button
                  key={project.id}
                  variant={selectedProject === project.id ? 'default' : 'outline'}
                  size="sm"
                  className="h-8"
                  onClick={() => setSelectedProject(project.id)}
                >
                  <div className="w-2 h-2 rounded-full mr-2" style={{ backgroundColor: project.color }} />
                  {project.name}
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Kanban Board */}
        <div className="flex-1 overflow-hidden p-6">
          <div className="max-w-screen-2xl mx-auto h-full">
            <div className="grid grid-cols-3 gap-4 h-full">
              <DroppableColumn
                status="todo"
                tasks={tasksByStatus['todo']}
                onDrop={handleDrop}
                onDeleteTask={handleDeleteTask}
                onEditTask={handleEditTask}
              />
              <DroppableColumn
                status="in-progress"
                tasks={tasksByStatus['in-progress']}
                onDrop={handleDrop}
                onDeleteTask={handleDeleteTask}
                onEditTask={handleEditTask}
              />
              <DroppableColumn
                status="done"
                tasks={tasksByStatus['done']}
                onDrop={handleDrop}
                onDeleteTask={handleDeleteTask}
                onEditTask={handleEditTask}
              />
            </div>
          </div>
        </div>

        <TaskForm
          isOpen={isFormOpen}
          onClose={() => {
            setIsFormOpen(false);
            setEditingTask(null);
          }}
          onSubmit={handleSubmitTask}
          projects={projects}
          editTask={editingTask}
        />
      </div>
    </DndProvider>
  );
};

export default Dashboard;