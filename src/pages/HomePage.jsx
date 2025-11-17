import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import CatFactComponent from '../components/CatFactComponent';
import ErrorComponent from '../components/ErrorComponent';

function HomePage() {
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  const [fact, setFact] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchFact = async () => {
    setLoading(true);
    setError(null);
    setFact(null);

    try {
      const response = await fetch('https://catfact.ninja/facts');
      if (!response.ok) {
        throw new Error(`Ошибка сети: ${response.status} ${response.statusText}`);
      }
      const data = await response.json();
      setFact(data.data[0].fact);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    // Диспатчим logout action из authSlice
    // В реальном приложении также нужно очистить токен из localStorage и т.п.
    navigate('/login');
  };

  return (
    <div>
      <h1>Главная страница</h1>
      {isAuthenticated ? (
        <div>
          <p>Привет, {user.email}!</p>
          <button onClick={handleLogout}>Выйти</button>
        </div>
      ) : (
        <p>Вы не авторизованы. <a href="/login">Войти</a> или <a href="/register">Зарегистрироваться</a></p>
      )}
      <h2>Интересный факт о кошках</h2>
      <button onClick={fetchFact} disabled={loading}>
        {loading ? 'Загружаем...' : 'Получить факт'}
      </button>
      {error && <ErrorComponent errorMessage={error} />}
      {fact && <CatFactComponent fact={fact} />}
    </div>
  );
}

export default HomePage;