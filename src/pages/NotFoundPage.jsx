import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-8 text-center">
          <h2 className="text-danger">404 - Страница не найдена</h2>
          <p className="lead">К сожалению, запрашиваемая страница не существует.</p>
          <Link to="/" className="btn btn-primary">Вернуться на главную</Link>
        </div>
      </div>
    </div>
  );
}

export default NotFoundPage;