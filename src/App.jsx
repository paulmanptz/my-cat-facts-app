import { useState } from 'react';
import './App.css';
import CatFactComponent from './CatFactComponent';
import ErrorComponent from './ErrorComponent';

function App() {
  const [fact, setFact] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchFact = async () => {
    setLoading(true);
    setError(null); // Сброс ошибки при новом запросе
    setFact(null); // Сброс предыдущего факта

    try {
      //const response = await fetch('https://catfact.ninja/facts');
      const response = await fetch('https://catfact.ninja/fucks');
      // Проверяем, успешен ли запрос (код 2xx)
      if (!response.ok) {
        // Если статус не 2xx, выбрасываем ошибку
        throw new Error(`Ошибка сети: ${response.status} ${response.statusText}`);
      }
      const data = await response.json();
      // Берём первый факт из полученного массива
      setFact(data.data[0].fact);
    } catch (err) {
      // Устанавливаем сообщение ошибки
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <h1>Интересный факт о кошках</h1>
      <button onClick={fetchFact} disabled={loading}>
        {loading ? 'Загружаем...' : 'Получить факт'}
      </button>
      {/* Отображаем ErrorComponent только если есть ошибка */}
      {error && <ErrorComponent errorMessage={error} />}
      {/* Отображаем CatFactComponent только если есть факт */}
      {fact && <CatFactComponent fact={fact} />}
    </div>
  );
}

export default App;