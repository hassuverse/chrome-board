import React from 'react';
import { useDrop } from 'react-dnd';
import DraggableTask from './DraggableTask';
import { getProjectById } from '../mockData';

const columnConfig = {
  'todo': {
    title: 'To Do',
    color: 'bg-slate-100',
    headerColor: 'bg-slate-200',
    icon: '📋'
  },
  'in-progress': {
    title: 'In Progress',
    color: 'bg-blue-50',
    headerColor: 'bg-blue-100',
    icon: '⚡'
  },
  'done': {
    title: 'Done',
    color: 'bg-emerald-50',
    headerColor: 'bg-emerald-100',
    icon: '✓'
  }
};

const DroppableColumn = ({ status, tasks, onDrop, onDeleteTask, onEditTask }) => {
  const [{ isOver }, drop] = useDrop(() => ({
    accept: 'TASK',
    drop: (item) => onDrop(item.id, status),
    collect: (monitor) => ({
      isOver: monitor.isOver()
    })
  }), [status, onDrop]);

  const config = columnConfig[status];

  return (
    <div className="flex flex-col h-full">
      <div className={`${config.headerColor} px-3 py-2 rounded-t-lg`}>
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-sm text-gray-800">
            <span className="mr-2">{config.icon}</span>
            {config.title}
          </h3>
          <span className="text-xs font-medium text-gray-600 bg-white px-2 py-0.5 rounded-full">
            {tasks.length}
          </span>
        </div>
      </div>
      
      <div
        ref={drop}
        className={`flex-1 ${config.color} p-2 rounded-b-lg transition-all duration-200 overflow-y-auto ${
          isOver ? 'ring-2 ring-blue-400 ring-opacity-50' : ''
        }`}
      >
        <div className="space-y-2 min-h-[200px]">
          {tasks.length === 0 ? (
            <div className="flex items-center justify-center h-32 text-gray-400 text-xs">
              Drop tasks here
            </div>
          ) : (
            tasks.map((task) => (
              <DraggableTask
                key={task.id}
                task={task}
                project={getProjectById(task.projectId)}
                onDelete={onDeleteTask}
                onEdit={onEditTask}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default DroppableColumn;