function CatFactComponent({ fact }) {
  if (!fact) {
    return <div className="fact-box">Факт пока не загружен</div>;
  }

  return <div className="fact-box">{fact}</div>;
}

export default CatFactComponent;