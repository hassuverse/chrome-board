import React from 'react';
import { Checkbox } from './ui/checkbox';
import { Badge } from './ui/badge';
import { Calendar, Flag, Trash2, Edit3 } from 'lucide-react';
import { Button } from './ui/button';

const priorityConfig = {
  high: { color: 'bg-red-100 text-red-700 border-red-200', icon: '🔴' },
  medium: { color: 'bg-amber-100 text-amber-700 border-amber-200', icon: '🟡' },
  low: { color: 'bg-blue-100 text-blue-700 border-blue-200', icon: '🔵' }
};

const TaskItem = ({ task, project, onToggle, onDelete, onEdit }) => {
  const isOverdue = new Date(task.deadline) < new Date() && !task.completed;
  const daysUntilDeadline = Math.ceil((new Date(task.deadline) - new Date()) / (1000 * 60 * 60 * 24));
  
  return (
    <div className={`group p-3 rounded-lg border transition-all duration-200 hover:shadow-md ${
      task.completed ? 'bg-gray-50 border-gray-200' : 'bg-white border-gray-200 hover:border-gray-300'
    }`}>
      <div className="flex items-start gap-3">
        <Checkbox
          checked={task.completed}
          onCheckedChange={() => onToggle(task.id)}
          className="mt-1"
        />
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className={`font-medium text-sm transition-all ${
              task.completed ? 'line-through text-gray-400' : 'text-gray-900'
            }`}>
              {task.title}
            </h3>
            <Badge 
              variant="outline" 
              className={`text-xs ${priorityConfig[task.priority].color}`}
            >
              <Flag className="w-3 h-3 mr-1" />
              {task.priority}
            </Badge>
          </div>
          
          {task.description && (
            <p className={`text-xs mb-2 ${
              task.completed ? 'text-gray-400' : 'text-gray-600'
            }`}>
              {task.description}
            </p>
          )}
          
          <div className="flex items-center gap-3 text-xs">
            <div className="flex items-center gap-1" style={{ color: project?.color || '#6b7280' }}>
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: project?.color || '#6b7280' }} />
              <span>{project?.name || 'No Project'}</span>
            </div>
            
            <div className={`flex items-center gap-1 ${
              isOverdue ? 'text-red-600 font-medium' : 'text-gray-500'
            }`}>
              <Calendar className="w-3 h-3" />
              <span>
                {isOverdue ? 'Overdue' : daysUntilDeadline === 0 ? 'Today' : daysUntilDeadline === 1 ? 'Tomorrow' : `${daysUntilDeadline}d`}
              </span>
            </div>
          </div>
        </div>
        
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button
            variant="ghost"
            size="sm"
            className="h-7 w-7 p-0"
            onClick={() => onEdit(task)}
          >
            <Edit3 className="w-3.5 h-3.5 text-gray-500" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="h-7 w-7 p-0"
            onClick={() => onDelete(task.id)}
          >
            <Trash2 className="w-3.5 h-3.5 text-red-500" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default TaskItem;