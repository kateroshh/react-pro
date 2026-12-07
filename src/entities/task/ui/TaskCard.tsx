import { memo } from 'react';
import type { Task } from '../model/types';
import styles from './TaskCard.module.css';

type Props = {
  task: Task;
  onRemove?: (id: string) => void;
};

export const TaskCard = memo(function TaskCard({ task, onRemove }: Props) {
  console.log('Render TaskCard:', task.id);
  return (
    <div className={`${styles.card} ${task.completed ? styles.completed : ''}`}>
      <div className={styles.content}>
        <span className={styles.indicator} />
        <p className={styles.title}>{task.title}</p>
      </div>

      <div className={styles.actions}>
        <span className={styles.badge}>
          {task.completed ? 'Выполнено' : 'В процессе'}
        </span>

        {onRemove && (
          <button
            type='button'
            className={styles.deleteBtn}
            onClick={() => onRemove(task.id)}
            aria-label='Удалить задачу'
            title='Удалить'
          >
            ✕
          </button>
        )}
      </div>
    </div>
  );
});
