export interface WizardState {
  step: 1 | 2;
  email: string;
  status: 'idle' | 'error' | 'success';
  message: string;
}

export const initialWizardState: WizardState = {
  step: 1,
  email: '',
  status: 'idle',
  message: '',
};

export async function subscribeWizardAction(
  prevState: WizardState,
  formData: FormData,
): Promise<WizardState> {
  const intent = formData.get('intent');

  if (intent === 'back') {
    return {
      ...prevState,
      step: 1,
      status: 'idle',
      message: '',
    };
  }

  // Шаг 1: Проверка email
  if (prevState.step === 1) {
    const email = String(formData.get('email') || '').trim();

    if (!email) {
      return {
        ...prevState,
        status: 'error',
        message: 'Введите email для подписки',
      };
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return {
        ...prevState,
        email,
        status: 'error',
        message: 'Некорректный формат email (должен содержать @ и домен)',
      };
    }

    return {
      step: 2,
      email,
      status: 'idle',
      message: '',
    };
  }

  // Шаг 2: Подтверждение подписки (имитация запроса для демонстрации pending)
  await new Promise((resolve) => setTimeout(resolve, 1000));

  return {
    step: 2,
    email: prevState.email,
    status: 'success',
    message: `Подписка для ${prevState.email} успешно оформлена!`,
  };
}
