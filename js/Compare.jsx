const { useState, useEffect } = React;

const COMPARE_KEY = 'compare';

function readCompare() {
  try {
    return JSON.parse(localStorage.getItem(COMPARE_KEY) || '[]');
  } catch {
    return [];
  }
}

function Compare() {
  const [ids, setIds] = useState(readCompare);

  useEffect(() => {
    localStorage.setItem(COMPARE_KEY, JSON.stringify(ids));
  }, [ids]);

  const items = PRODUCTS.filter((p) => ids.includes(p.id));

  const remove = (id) => setIds((prev) => prev.filter((x) => x !== id));

  const clearAll = () => setIds([]);

  if (items.length === 0) {
    return (
      <div className="text-center py-5">
        <p className="fs-4 mb-3">Пока нет товаров для сравнения</p>
        <a href="catalog.html" className="btn btn-primary px-4">
          Перейти в каталог
        </a>
      </div>
    );
  }

  const allSpecLabels = Array.from(
    new Set(items.flatMap((item) => item.specs.map(([label]) => label)))
  );

  return (
    <>
      <div className="table-responsive">
        <table className="table table-bordered align-middle">
          <thead>
            <tr>
              <th style={{ minWidth: '160px' }}>Характеристика</th>
              {items.map((item) => (
                <th key={item.id} className="text-center">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="img-fluid rounded-3 mb-2"
                    style={{ maxHeight: '120px', objectFit: 'cover' }}
                  />
                  <div className="fw-bold">{item.title}</div>
                  <div className="text-muted fs-6">{item.price}</div>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-danger mt-2"
                    onClick={() => remove(item.id)}
                  >
                    Убрать
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {allSpecLabels.map((label) => (
              <tr key={label}>
                <th>{label}</th>
                {items.map((item) => {
                  const spec = item.specs.find(([l]) => l === label);
                  return (
                    <td key={item.id} className="text-center">
                      {spec ? spec[1] : '—'}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="d-flex justify-content-end mt-3">
        <button type="button" className="btn btn-outline-secondary" onClick={clearAll}>
          Очистить сравнение
        </button>
      </div>
    </>
  );
}

const root = document.getElementById('compare-root');
if (root) {
  ReactDOM.createRoot(root).render(<Compare />);
}