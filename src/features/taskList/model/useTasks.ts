// features/taskList/model/useTasks.ts
import { useState, useMemo, useCallback } from 'react';
import type { Task } from 'entities/task/model/types';

export type Filter = 'all' | 'completed' | 'incomplete';

const initialTasks: Task[] = [
  { id: '1', title: 'Сделать домашнюю работу 1', completed: true },
  { id: '2', title: 'Сделать PR домашней работы 1', completed: false },
  { id: '3', title: 'Получить 12 баллов', completed: false },
  { id: '4', title: 'Радоваться', completed: false },
];

export function useTasks(initial: Task[] = initialTasks): {
  tasks: Task[];
  filter: Filter;
  setFilter: (f: Filter) => void;
  removeTask: (id: string) => void;
} {
  const [tasks, setTasks] = useState<Task[]>(initial);
  const [filter, setFilter] = useState<Filter>('all');

  const filteredTasks = useMemo(() => {
    if (filter === 'completed') return tasks.filter((task) => task.completed);
    if (filter === 'incomplete') return tasks.filter((task) => !task.completed);
    return tasks;
  }, [tasks, filter]);

  const removeTask = useCallback((id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }, []);

  return {
    tasks: filteredTasks,
    filter,
    setFilter,
    removeTask,
  };
}
