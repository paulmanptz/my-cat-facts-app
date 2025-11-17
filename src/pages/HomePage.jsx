import { useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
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
    // В реальном приложении здесь бы был dispatch logout action
    // и очистка токена из localStorage и т.п.
    navigate('/login');
  };

  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-12">
          <h1 className="mb-4">Главная страница</h1>
          {isAuthenticated ? (
            <div className="alert alert-info">
              <p>Привет, {user.email}!</p>
              <button onClick={handleLogout} className="btn btn-outline-secondary">Выйти</button>
            </div>
          ) : (
            <div className="alert alert-warning">
              <p>Вы не авторизованы. <Link to="/login" className="alert-link">Войти</Link> или <Link to="/register" className="alert-link">Зарегистрироваться</Link></p>
            </div>
          )}
          <div className="card mb-4">
            <div className="card-header">
              <h2>Интересный факт о кошках</h2>
            </div>
            <div className="card-body">
              <button
                onClick={fetchFact}
                disabled={loading}
                className="btn btn-primary mb-3"
              >
                {loading ? 'Загружаем...' : 'Получить факт'}
              </button>
              {error && <ErrorComponent errorMessage={error} />}
              {fact && <CatFactComponent fact={fact} />}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;