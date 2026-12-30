import * as Yup from 'yup';
import type { RegisterFormValues } from './types';

export const initialValues: RegisterFormValues = {
  username: '',
  email: '',
  password: '',
  confirmPassword: '',
  socialLinks: [''],
};

export const validationSchema: Yup.ObjectSchema<RegisterFormValues> =
  Yup.object({
    username: Yup.string().trim().required('Имя пользователя обязательно'),
    email: Yup.string()
      .email('Введите корректный email (должен содержать @)')
      .required('Email обязателен'),
    password: Yup.string()
      .min(6, 'Пароль должен содержать минимум 6 символов')
      .required('Пароль обязателен'),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref('password')], 'Пароли должны совпадать')
      .required('Подтверждение пароля обязательно'),
    socialLinks: Yup.array()
      .of(
        Yup.string()
          .url('Некорректный URL')
          .required('Введите ссылку или удалите пустое поле'),
      )
      .defined(),
  });
