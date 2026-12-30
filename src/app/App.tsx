import { useState } from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { TaskPage } from 'pages/home';
import { RegisterPage } from 'pages/register';
import './App.css';

function App() {
  const [page, setPage] = useState<'tasks' | 'register'>('register');

  return (
    <div>
      <header className='appHeader'>
        <div
          className='tabs'
          role='tablist'
          aria-label='Навигация по страницам'
        >
          <button
            type='button'
            role='tab'
            aria-selected={page === 'tasks'}
            className={`tab ${page === 'tasks' ? 'tabActive' : ''}`}
            onClick={() => setPage('tasks')}
          >
            Задачи
          </button>
          <button
            type='button'
            role='tab'
            aria-selected={page === 'register'}
            className={`tab ${page === 'register' ? 'tabActive' : ''}`}
            onClick={() => setPage('register')}
          >
            Регистрация
          </button>
        </div>
      </header>

      <main>{page === 'tasks' ? <TaskPage /> : <RegisterPage />}</main>

      <ToastContainer position='top-right' autoClose={3000} />
    </div>
  );
}

export default App;
