import React from 'react';
import { useDrag } from 'react-dnd';
import { Badge } from './ui/badge';
import { Calendar, Flag, Trash2, GripVertical, Edit } from 'lucide-react';
import { Button } from './ui/button';

const priorityConfig = {
  high: { color: 'bg-red-100 text-red-700 border-red-200' },
  medium: { color: 'bg-amber-100 text-amber-700 border-amber-200' },
  low: { color: 'bg-blue-100 text-blue-700 border-blue-200' }
};

const DraggableTask = ({ task, project, onDelete, onEdit }) => {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: 'TASK',
    item: { id: task.id, status: task.status },
    collect: (monitor) => ({
      isDragging: monitor.isDragging()
    })
  }), [task.id, task.status]);

  const isOverdue = new Date(task.deadline) < new Date() && task.status !== 'done';
  const daysUntilDeadline = Math.ceil((new Date(task.deadline) - new Date()) / (1000 * 60 * 60 * 24));
  
  return (
    <div
      ref={drag}
      className={`group p-3 rounded-lg border bg-white transition-all duration-200 hover:shadow-md cursor-move ${
        isDragging ? 'opacity-50 rotate-2 scale-95' : 'opacity-100'
      }`}
    >
      <div className="flex items-start gap-2">
        <GripVertical className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <h3 className="font-medium text-sm text-gray-900">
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
            <p className="text-xs text-gray-600 mb-2 line-clamp-2">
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
            onClick={(e) => {
              e.stopPropagation();
              onEdit(task);
            }}
          >
            <Edit className="w-3.5 h-3.5 text-blue-500" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="h-7 w-7 p-0"
            onClick={(e) => {
              e.stopPropagation();
              onDelete(task.id);
            }}
          >
            <Trash2 className="w-3.5 h-3.5 text-red-500" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default DraggableTask;