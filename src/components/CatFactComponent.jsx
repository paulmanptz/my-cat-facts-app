function CatFactComponent({ fact }) {
  if (!fact) {
    return <div className="alert alert-secondary">Факт пока не загружен</div>;
  }

  return (
    <div className="alert alert-success">
      {fact}
    </div>
  );
}

export default CatFactComponent;