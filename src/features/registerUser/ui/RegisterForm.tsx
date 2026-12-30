import React from 'react';
import {
  Formik,
  Form,
  Field,
  ErrorMessage,
  FieldArray,
  type FormikHelpers,
} from 'formik';
import { toast } from 'react-toastify';
import type { RegisterFormValues } from '../model/types';
import { initialValues, validationSchema } from '../model/validationSchema';
import styles from './RegisterForm.module.css';

export const RegisterForm: React.FC = () => {
  const handleSubmit = async (
    values: RegisterFormValues,
    { setSubmitting, resetForm }: FormikHelpers<RegisterFormValues>,
  ) => {
    try {
      console.log('Данные регистрации:', values);

      toast.success(`Пользователь ${values.username} успешно зарегистрирован!`);
      resetForm();
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : 'Ошибка при регистрации. Попробуйте ещё раз.';
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={handleSubmit}
    >
      {({ values, isSubmitting }) => (
        <Form noValidate className={styles.form}>
          <div className={styles.fieldGroup}>
            <label htmlFor='username' className={styles.label}>
              Имя пользователя
              <Field
                id='username'
                name='username'
                type='text'
                placeholder='Введите имя'
                className={styles.input}
              />
            </label>
            <ErrorMessage
              name='username'
              component='div'
              className={styles.error}
            />
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor='email' className={styles.label}>
              Email
              <Field
                id='email'
                name='email'
                type='email'
                placeholder='example@mail.com'
                className={styles.input}
              />
            </label>
            <ErrorMessage
              name='email'
              component='div'
              className={styles.error}
            />
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor='password' className={styles.label}>
              Пароль
              <Field
                id='password'
                name='password'
                type='password'
                placeholder='Минимум 6 символов'
                className={styles.input}
              />
            </label>
            <ErrorMessage
              name='password'
              component='div'
              className={styles.error}
            />
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor='confirmPassword' className={styles.label}>
              Подтверждение пароля
              <Field
                id='confirmPassword'
                name='confirmPassword'
                type='password'
                placeholder='Повторите пароль'
                className={styles.input}
              />
            </label>
            <ErrorMessage
              name='confirmPassword'
              component='div'
              className={styles.error}
            />
          </div>

          <FieldArray name='socialLinks'>
            {({ push, remove }) => (
              <div className={styles.linksSection}>
                <span className={styles.sectionTitle}>Социальные ссылки</span>

                {values.socialLinks.map((_, index) => (
                  <div key={index} className={styles.linkItem}>
                    <div className={styles.linkRow}>
                      <Field
                        id={`socialLinks.${index}`}
                        name={`socialLinks.${index}`}
                        type='url'
                        aria-label={`Социальная ссылка ${index + 1}`}
                        placeholder='https://github.com'
                        className={styles.input}
                      />
                      <button
                        type='button'
                        onClick={() => remove(index)}
                        className={styles.removeButton}
                        aria-label={`Удалить ссылку ${index + 1}`}
                        title='Удалить ссылку'
                      >
                        ✕
                      </button>
                    </div>
                    <ErrorMessage
                      name={`socialLinks.${index}`}
                      component='div'
                      className={styles.error}
                    />
                  </div>
                ))}

                <button
                  type='button'
                  onClick={() => push('')}
                  className={styles.addButton}
                >
                  + Добавить ссылку
                </button>
              </div>
            )}
          </FieldArray>

          <button
            type='submit'
            disabled={isSubmitting}
            className={styles.submitButton}
          >
            {isSubmitting ? 'Регистрация...' : 'Зарегистрироваться'}
          </button>
        </Form>
      )}
    </Formik>
  );
};
