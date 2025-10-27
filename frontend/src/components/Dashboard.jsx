import React, { useState, useMemo } from 'react';
import { Plus, ListTodo, CheckCircle2, Clock, AlertCircle, Filter, Search } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import TaskItem from './TaskItem';
import TaskForm from './TaskForm';
import { mockProjects, mockTasks, getProjectById, getTaskStats } from '../mockData';
import { toast } from '../hooks/use-toast';

const Dashboard = () => {
  const [tasks, setTasks] = useState(mockTasks);
  const [projects] = useState(mockProjects);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');

  const stats = useMemo(() => getTaskStats(), [tasks]);

  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           task.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesProject = selectedProject === 'all' || task.projectId === selectedProject;
      const matchesPriority = filterPriority === 'all' || task.priority === filterPriority;
      return matchesSearch && matchesProject && matchesPriority;
    }).sort((a, b) => {
      if (a.completed !== b.completed) return a.completed ? 1 : -1;
      return new Date(a.deadline) - new Date(b.deadline);
    });
  }, [tasks, searchQuery, selectedProject, filterPriority]);

  const handleToggleTask = (taskId) => {
    setTasks(tasks.map(task =>
      task.id === taskId ? { ...task, completed: !task.completed } : task
    ));
    toast({
      title: "Task updated",
      description: "Task status has been updated successfully."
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
      setTasks(tasks.map(task =>
        task.id === editingTask.id ? { ...task, ...taskData } : task
      ));
      toast({
        title: "Task updated",
        description: "Your task has been updated successfully."
      });
    } else {
      const newTask = {
        id: Date.now().toString(),
        ...taskData,
        completed: false,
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
    <div className="w-[500px] h-[600px] bg-gradient-to-br from-gray-50 to-gray-100 flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-3">
        <div className="flex items-center justify-between mb-3">
          <h1 className="text-lg font-bold text-gray-900">TaskFlow</h1>
          <Button
            onClick={() => {
              setEditingTask(null);
              setIsFormOpen(true);
            }}
            size="sm"
            className="h-8"
          >
            <Plus className="w-4 h-4 mr-1" />
            Add Task
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-4 gap-2 mb-3">
          <Card className="shadow-none border-gray-200">
            <CardContent className="p-2 text-center">
              <div className="flex items-center justify-center mb-1">
                <ListTodo className="w-4 h-4 text-blue-600" />
              </div>
              <div className="text-lg font-bold text-gray-900">{stats.total}</div>
              <div className="text-xs text-gray-600">Total</div>
            </CardContent>
          </Card>
          <Card className="shadow-none border-gray-200">
            <CardContent className="p-2 text-center">
              <div className="flex items-center justify-center mb-1">
                <CheckCircle2 className="w-4 h-4 text-green-600" />
              </div>
              <div className="text-lg font-bold text-gray-900">{stats.completed}</div>
              <div className="text-xs text-gray-600">Done</div>
            </CardContent>
          </Card>
          <Card className="shadow-none border-gray-200">
            <CardContent className="p-2 text-center">
              <div className="flex items-center justify-center mb-1">
                <Clock className="w-4 h-4 text-amber-600" />
              </div>
              <div className="text-lg font-bold text-gray-900">{stats.pending}</div>
              <div className="text-xs text-gray-600">Pending</div>
            </CardContent>
          </Card>
          <Card className="shadow-none border-gray-200">
            <CardContent className="p-2 text-center">
              <div className="flex items-center justify-center mb-1">
                <AlertCircle className="w-4 h-4 text-red-600" />
              </div>
              <div className="text-lg font-bold text-gray-900">{stats.overdue}</div>
              <div className="text-xs text-gray-600">Overdue</div>
            </CardContent>
          </Card>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search tasks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 h-9"
          />
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border-b border-gray-200 px-4 py-2">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-gray-500" />
          <div className="flex gap-1 flex-1 overflow-x-auto">
            <Button
              variant={selectedProject === 'all' ? 'default' : 'outline'}
              size="sm"
              className="h-7 text-xs"
              onClick={() => setSelectedProject('all')}
            >
              All Projects
            </Button>
            {projects.map(project => (
              <Button
                key={project.id}
                variant={selectedProject === project.id ? 'default' : 'outline'}
                size="sm"
                className="h-7 text-xs"
                onClick={() => setSelectedProject(project.id)}
              >
                <div className="w-2 h-2 rounded-full mr-1" style={{ backgroundColor: project.color }} />
                {project.name}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Task List */}
      <div className="flex-1 overflow-y-auto px-4 py-3">
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-3">
            <TabsTrigger value="all" className="text-xs">All</TabsTrigger>
            <TabsTrigger value="active" className="text-xs">Active</TabsTrigger>
            <TabsTrigger value="completed" className="text-xs">Completed</TabsTrigger>
          </TabsList>
          
          <TabsContent value="all" className="space-y-2 mt-0">
            {filteredTasks.length === 0 ? (
              <div className="text-center py-12">
                <ListTodo className="w-12 h-12 mx-auto text-gray-300 mb-2" />
                <p className="text-sm text-gray-500">No tasks found</p>
              </div>
            ) : (
              filteredTasks.map(task => (
                <TaskItem
                  key={task.id}
                  task={task}
                  project={getProjectById(task.projectId)}
                  onToggle={handleToggleTask}
                  onDelete={handleDeleteTask}
                  onEdit={handleEditTask}
                />
              ))
            )}
          </TabsContent>
          
          <TabsContent value="active" className="space-y-2 mt-0">
            {filteredTasks.filter(t => !t.completed).length === 0 ? (
              <div className="text-center py-12">
                <CheckCircle2 className="w-12 h-12 mx-auto text-gray-300 mb-2" />
                <p className="text-sm text-gray-500">No active tasks</p>
              </div>
            ) : (
              filteredTasks.filter(t => !t.completed).map(task => (
                <TaskItem
                  key={task.id}
                  task={task}
                  project={getProjectById(task.projectId)}
                  onToggle={handleToggleTask}
                  onDelete={handleDeleteTask}
                  onEdit={handleEditTask}
                />
              ))
            )}
          </TabsContent>
          
          <TabsContent value="completed" className="space-y-2 mt-0">
            {filteredTasks.filter(t => t.completed).length === 0 ? (
              <div className="text-center py-12">
                <Clock className="w-12 h-12 mx-auto text-gray-300 mb-2" />
                <p className="text-sm text-gray-500">No completed tasks</p>
              </div>
            ) : (
              filteredTasks.filter(t => t.completed).map(task => (
                <TaskItem
                  key={task.id}
                  task={task}
                  project={getProjectById(task.projectId)}
                  onToggle={handleToggleTask}
                  onDelete={handleDeleteTask}
                  onEdit={handleEditTask}
                />
              ))
            )}
          </TabsContent>
        </Tabs>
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
  );
};

export default Dashboard;