const { useState, useEffect } = React;

const CART_KEY = 'cart';

function parsePrice(priceStr) {
  const cleaned = String(priceStr).replace(/[^\d]/g, '');
  return Number(cleaned) || 0;
}

function readCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY) || '[]');
  } catch {
    return [];
  }
}

function formatPrice(value) {
  return value.toLocaleString('ru-RU') + ' ₽';
}

function Cart() {
  const [items, setItems] = useState(readCart);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
  }, [items]);

  const changeQty = (id, delta) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, qty: Math.max(1, (item.qty || 1) + delta) } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const addToCart = (product) => {
  setItems((prev) => {
    const existing = prev.find((item) => item.id === product.id);
    if (existing) {
      return prev.map((item) =>
        item.id === product.id ? { ...item, qty: (item.qty || 1) + 1 } : item
      );
    }
    return [
      ...prev,
      {
        id: product.id,
        title: product.title,
        price: product.price,
        img: product.img,
        qty: 1,
      },
    ];
  });

  showCartToast(`«${product.title}» добавлен в корзину`);
};

  const removeItem = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCart = () => setItems([]);

  const total = items.reduce(
    (sum, item) => sum + parsePrice(item.price) * (item.qty || 1),
    0
  );

  if (items.length === 0) {
    return (
      <div className="text-center py-5">
        <p className="fs-4 mb-3">Корзина пуста</p>
        <a href="catalog.html" className="btn btn-primary px-4">
          Перейти в каталог
        </a>
      </div>
    );
  }

  return (
    <>
      <div className="d-flex flex-column gap-3">
        {items.map((item) => {
          const product = PRODUCTS.find((p) => p.id === item.id) || item;
          const qty = item.qty || 1;
          return (
            <div className="card shadow-sm p-3" key={item.id}>
              <div className="row align-items-center g-3">
                <div className="col-3 col-md-2">
                  <img
                    src={product.img}
                    className="img-fluid rounded-3"
                    alt={product.title}
                    style={{ maxHeight: '90px', objectFit: 'cover', width: '100%' }}
                  />
                </div>
                <div className="col-9 col-md-4">
                  <h5 className="mb-1">{product.title}</h5>
                  <p className="text-muted mb-0">{product.price}</p>
                </div>
                <div className="col-6 col-md-3 d-flex align-items-center gap-2">
                  <button
                    type="button"
                    className="btn btn-outline-secondary btn-sm"
                    onClick={() => changeQty(item.id, -1)}
                    disabled={qty <= 1}
                  >
                    −
                  </button>
                  <span className="fs-5">{qty}</span>
                  <button
                    type="button"
                    className="btn btn-outline-secondary btn-sm"
                    onClick={() => changeQty(item.id, 1)}
                  >
                    +
                  </button>
                </div>
                <div className="col-6 col-md-3 d-flex justify-content-end gap-2">
                  <button
                    type="button"
                    className="btn btn-outline-dark"
                    onClick={() => setSelected(product)}
                  >
                    Подробнее
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline-danger"
                    onClick={() => removeItem(item.id)}
                    title="Удалить из корзины"
                  >
                    ✕
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="d-flex justify-content-between align-items-center mt-4 flex-wrap gap-3">
        <button type="button" className="btn btn-outline-secondary" onClick={clearCart}>
          Очистить корзину
        </button>
        <div className="d-flex align-items-center gap-3">
          <span className="fs-4 fw-bold">Итого: {formatPrice(total)}</span>
          <button
            type="button"
            className="btn btn-primary px-4"
            id="open-order-dialog"
            data-product={`Корзина: ${items.map((i) => i.title).join(', ')}`}
          >
            Оформить заказ
          </button>
        </div>
      </div>

      <ProductModal
        product={selected}
        onClose={() => setSelected(null)}
        onAddToCart={addToCart}
        />
    </>
  );
}

const root = document.getElementById('cart-root');
if (root) {
  ReactDOM.createRoot(root).render(<Cart />);
}