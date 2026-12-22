const { useState, useEffect } = React;

const POPULAR_IDS = ['woodenPiano', 'blackPiano', 'whiteRoyale'];

function Popular() {
  const [selected, setSelected] = useState(null);
  const [favorites, setFavorites] = useState(readFavorites);

  useEffect(() => {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  }, [favorites]);

  const addToCart = (product) => {
    const cart = readCart();
    const existing = cart.find((item) => item.id === product.id);
    if (existing) {
      existing.qty = (existing.qty || 1) + 1;
    } else {
      cart.push({
        id: product.id,
        title: product.title,
        price: product.price,
        img: product.img,
        qty: 1,
      });
    }
    localStorage.setItem(CART_KEY, JSON.stringify(cart));

    showCartToast(`«${product.title}» добавлен в корзину`);
  };

    const [compare, setCompare] = useState(() => {
    try {
        return JSON.parse(localStorage.getItem('compare') || '[]');
    } catch {
        return [];
    }
    });

    useEffect(() => {
    localStorage.setItem('compare', JSON.stringify(compare));
    }, [compare]);

    const isCompared = (id) => compare.includes(id);

    const toggleCompare = (id) => {
    setCompare((prev) =>
        prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
    };

  const isFavorite = (id) => favorites.some((item) => item.id === id);

  const toggleFavorite = (product) => {
    setFavorites((prev) => {
      const exists = prev.some((item) => item.id === product.id);
      if (exists) return prev.filter((item) => item.id !== product.id);
      return [
        ...prev,
        {
          id: product.id,
          title: product.title,
          price: product.price,
          img: product.img,
          modal: product.id,
        },
      ];
    });
  };

  const popular = PRODUCTS.filter((p) => POPULAR_IDS.includes(p.id));

  return (
    <>
      <p className="text-center fw-bold border-bottom pb-2">Популярные продукты</p>
      <div className="row g-4 fs-4">
        {popular.map((product) => {
          const fav = isFavorite(product.id);
          return (
            <div className="col-4" key={product.id}>
              <div className="card h-100 shadow-sm">
                <img
                  src={product.img}
                  className="popular-img"
                  alt={product.title}
                />
                <div className="card-body">
                  <p>{product.title}</p>
                  <div className="d-flex gap-2">
                    <button
                      type="button"
                      className="btn btn-outline-dark"
                      onClick={() => setSelected(product)}
                    >
                      Подробнее
                    </button>
                    <button
                      type="button"
                      className={`btn ${fav ? 'btn-danger' : 'btn-outline-danger'}`}
                      onClick={() => toggleFavorite(product)}
                      title={fav ? 'Убрать из избранного' : 'Добавить в избранное'}
                    >
                      {fav ? '♥' : '♡'}
                    </button>
                    <button
                    type="button"
                    className={`btn ${isCompared(product.id) ? 'btn-info' : 'btn-outline-info'}`}
                    onClick={() => toggleCompare(product.id)}
                    title={isCompared(product.id) ? 'Убрать из сравнения' : 'Добавить к сравнению'}
                    >
                    ⇄
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <ProductModal
        product={selected}
        onClose={() => setSelected(null)}
        isFavorite={selected ? isFavorite(selected.id) : false}
        onToggleFavorite={toggleFavorite}
        onAddToCart={addToCart}
      />
    </>
  );
}

const root = document.getElementById('popular-root');
ReactDOM.createRoot(root).render(<Popular />);