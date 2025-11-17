import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { registerStart, registerSuccess, registerFailure } from '../store/slices/authSlice';

function RegisterPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(registerStart());

    setTimeout(() => {
      if (email && password) {
        const userData = { id: 2, email };
        dispatch(registerSuccess(userData));
        navigate('/');
      } else {
        dispatch(registerFailure('Ошибка регистрации'));
      }
    }, 1000);
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card">
            <div className="card-header">
              <h2 className="text-center">Регистрация</h2>
            </div>
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="regEmail" className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    id="regEmail"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="regPassword" className="form-label">Пароль</label>
                  <input
                    type="password"
                    className="form-control"
                    id="regPassword"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
                <button type="submit" className="btn btn-success w-100">Зарегистрироваться</button>
              </form>
              <div className="mt-3 text-center">
                <Link to="/login">Уже есть аккаунт? Войти</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RegisterPage;