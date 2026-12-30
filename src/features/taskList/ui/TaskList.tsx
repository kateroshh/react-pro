import { FilterButton } from 'shared/ui/FilterButton';
import { TaskCard } from 'entities/task';
import { useTasks, type Filter } from '../model/useTasks';
import styles from './TaskList.module.css';

const FILTERS: { value: Filter; label: string }[] = [
  { value: 'all', label: 'Все' },
  { value: 'completed', label: 'Выполненные' },
  { value: 'incomplete', label: 'Незавершенные' },
];

export function TaskList() {
  const { tasks, filter, setFilter, removeTask, isLoading, error } = useTasks();

  if (isLoading) {
    return <p className={styles.empty}>Загрузка задач...</p>;
  }

  if (error) {
    return <p className={styles.empty}>Не удалось загрузить задачи</p>;
  }

  return (
    <div className={styles.container}>
      <div className={styles.filters}>
        {FILTERS.map((item) => (
          <FilterButton
            key={item.value}
            active={filter === item.value}
            onClick={() => setFilter(item.value)}
          >
            {item.label}
          </FilterButton>
        ))}
      </div>

      {tasks.length > 0 ? (
        <div className={styles.list}>
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} onRemove={removeTask} />
          ))}
        </div>
      ) : (
        <p className={styles.empty}>Задач в этой категории нет</p>
      )}
    </div>
  );
}
