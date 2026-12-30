import React, { useState, useEffect, useActionState } from 'react';
import {
  subscribeWizardAction,
  initialWizardState,
} from '../model/subscribeAction';
import styles from './NewsletterWizard.module.css';

export const NewsletterWizard: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [state, formAction, isPending] = useActionState(
    subscribeWizardAction,
    initialWizardState,
  );

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  if (!isOpen) {
    return (
      <div className={styles.triggerWrapper}>
        <button
          type='button'
          onClick={() => setIsOpen(true)}
          className={styles.openButton}
        >
          Оформить подписку на новости
        </button>
      </div>
    );
  }

  return (
    <div
      className={styles.overlay}
      role='dialog'
      aria-modal='true'
      aria-labelledby='wizard-title'
    >
      <div className={styles.modal}>
        <form action={formAction} noValidate className={styles.wizard}>
          <div className={styles.header}>
            <h2 id='wizard-title' className={styles.title}>
              Подписка на новости
            </h2>
            <div className={styles.headerRight}>
              <span className={styles.stepBadge}>Шаг {state.step} из 2</span>
              <button
                type='button'
                onClick={() => setIsOpen(false)}
                className={styles.closeButton}
                aria-label='Закрыть окно'
              >
                ✕
              </button>
            </div>
          </div>

          {state.step === 1 && (
            <>
              <label htmlFor='wizard-email' className={styles.label}>
                Ваш Email
                <input
                  id='wizard-email'
                  name='email'
                  type='email'
                  defaultValue={state.email}
                  placeholder='example@mail.com'
                  className={styles.input}
                  disabled={isPending}
                />
              </label>

              <button
                type='submit'
                disabled={isPending}
                className={styles.primaryButton}
              >
                Далее →
              </button>
            </>
          )}

          {state.step === 2 && state.status !== 'success' && (
            <>
              <p className={styles.confirmText}>
                Подтвердите оформление подписки на адрес{' '}
                <strong>{state.email}</strong>.
              </p>

              <div className={styles.actions}>
                <button
                  type='submit'
                  name='intent'
                  value='back'
                  disabled={isPending}
                  className={styles.secondaryButton}
                >
                  ← Назад
                </button>
                <button
                  type='submit'
                  name='intent'
                  value='confirm'
                  disabled={isPending}
                  className={styles.primaryButton}
                >
                  {isPending ? 'Отправка...' : 'Подтвердить подписку'}
                </button>
              </div>
            </>
          )}

          {state.status === 'error' && (
            <div role='alert' className={styles.errorBox}>
              {state.message}
            </div>
          )}

          {state.status === 'success' && (
            <div role='status' className={styles.successBox}>
              {state.message}
            </div>
          )}
        </form>
      </div>
    </div>
  );
};
