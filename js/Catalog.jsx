const { useState, useEffect } = React;

function Catalog() {
  const [selected, setSelected] = useState(null);
  const [favorites, setFavorites] = useState(readFavorites);

  useEffect(() => {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  }, [favorites]);

  const isFavorite = (id) => favorites.some((item) => item.id === id);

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

  const toggleFavorite = (product) => {
    setFavorites((prev) => {
      const exists = prev.some((item) => item.id === product.id);
      if (exists) {
        return prev.filter((item) => item.id !== product.id);
      }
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

  return (
    <>
      <section className="row">
        <section className="container mt-3 col-4">
          <div className="card border shadow-sm rounded-4 sticky-top" style={{ top: '100px', zIndex: 1 }}>
            <h1 className="text-center">Фильтры</h1>

            <section className="mb-3">
              <h4 className="fs-5 fw-semibold mb-3">Тип инструмента</h4>
              <label className="form-check-label">
                <input type="checkbox" className="form-check" defaultChecked /> Рояли
              </label>
              <label className="form-check-label">
                <input type="checkbox" className="form-check" /> Пианино
              </label>
              <label className="form-check-label">
                <input type="checkbox" className="form-check" /> Цифровые фортепиано
              </label>
            </section>

            <section className="mb-3">
              <h4 className="fs-5 fw-semibold mb-3">Цвет</h4>
              <label className="form-check-label">
                <input type="checkbox" className="form-check" defaultChecked /> Чёрный
              </label>
              <label className="form-check-label">
                <input type="checkbox" className="form-check" /> Белый
              </label>
              <label className="form-check-label">
                <input type="checkbox" className="form-check" /> Дерево
              </label>
            </section>

            <section className="mb-3">
              <h4 className="fs-5 fw-semibold mb-3">Цена, ₽</h4>
              <section className="form-control">
                <input type="number" placeholder="от 100к" />
                <input type="number" placeholder="до 5млн" />
              </section>
            </section>

            <button className="mb-3 btn btn-primary w-10">Применить</button>
          </div>
        </section>

        <section className="container md-3 mt-3 col-8">
          <div className="row g-4">
            {PRODUCTS.map((product) => {
              const fav = isFavorite(product.id);
              return (
                <div className="col-12 col-md-6 col-lg-6" key={product.id}>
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
        </section>
      </section>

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

const root = document.getElementById('catalog-root');
ReactDOM.createRoot(root).render(<Catalog />);