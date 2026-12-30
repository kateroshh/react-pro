import React from 'react';
import { RegisterForm } from 'features/registerUser';
import { NewsletterWizard } from 'features/newsletterWizard';

export const RegisterPage: React.FC = () => {
  return (
    <main>
      <h1 style={{ textAlign: 'center' }}>Регистрация</h1>
      <RegisterForm />
      <NewsletterWizard />
    </main>
  );
};
