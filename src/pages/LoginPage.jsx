import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { loginStart, loginSuccess, loginFailure } from '../store/slices/authSlice';

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(loginStart());

    // Симуляция асинхронного запроса
    setTimeout(() => {
      // В реальном приложении здесь будет вызов API
      // и проверка данных
      if (email && password) {
        const userData = { id: 1, email }; // Пример данных
        dispatch(loginSuccess(userData));
        navigate('/'); // Переход на главную
      } else {
        dispatch(loginFailure('Неверный email или пароль'));
      }
    }, 1000);
  };

  return (
    <div>
      <h2>Вход</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Пароль"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Войти</button>
      </form>
    </div>
  );
}

export default LoginPage;