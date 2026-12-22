const { useState, useEffect } = React;

function Favorites() {
  const [items, setItems] = useState(readFavorites);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(items));
  }, [items]);

  const removeFavorite = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
    if (selected?.id === id) setSelected(null);
  };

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

  const isFavorite = (id) => items.some((item) => item.id === id);

  const toggleFavorite = (product) => {
    setItems((prev) => {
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

  if (items.length === 0) {
    return (
      <div className="text-center py-5">
        <p className="fs-4 mb-3">В избранном пока пусто</p>
        <a href="catalog.html" className="btn btn-primary px-4">
          Перейти в каталог
        </a>
      </div>
    );
  }

  return (
    <>
      <div className="row g-4 fs-4">
        {items.map((item) => {
          const product = PRODUCTS.find((p) => p.id === item.id) || item;
          return (
            <div className="col-12 col-md-6 col-lg-6" key={item.id}>
              <div className="card h-100">
                <img
                  src={product.img}
                  className="card-img-top product-card__image--fit"
                  alt={product.title}
                />
                <div className="card-body">
                  <h5 className="card-title">{product.title}</h5>
                  <p className="card-text text-muted">{product.price}</p>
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
                      className="btn btn-danger"
                      onClick={() => removeFavorite(product.id)}
                      title="Убрать из избранного"
                    >
                      ♥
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

const root = document.getElementById('favorites-root');
ReactDOM.createRoot(root).render(<Favorites />);