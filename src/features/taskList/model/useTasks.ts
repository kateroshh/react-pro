import { useState, useMemo, useCallback, useEffect, useRef } from 'react';
import type { Task } from 'entities/task/model/types';
import { useGetTasksQuery } from 'entities/task';

export type Filter = 'all' | 'completed' | 'incomplete';

export function useTasks() {
  const { data, isLoading, error } = useGetTasksQuery();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<Filter>('all');
  const isInitialized = useRef(false);

  // Копируем загруженные задачи в локальный стейт один раз через useEffect
  useEffect(() => {
    if (data && !isInitialized.current) {
      isInitialized.current = true;
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setTasks(data);
    }
  }, [data]);

  const filteredTasks = useMemo(() => {
    if (filter === 'completed') return tasks.filter((task) => task.completed);
    if (filter === 'incomplete') return tasks.filter((task) => !task.completed);
    return tasks;
  }, [tasks, filter]);

  const removeTask = useCallback((id: number) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }, []);

  return {
    tasks: filteredTasks,
    filter,
    setFilter,
    removeTask,
    isLoading,
    error,
  };
}
