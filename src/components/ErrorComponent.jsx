function ErrorComponent({ errorMessage }) {
  return (
    <div className="alert alert-danger">
      Ошибка: {errorMessage}
    </div>
  );
}

export default ErrorComponent;