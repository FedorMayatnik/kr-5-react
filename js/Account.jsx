const { useState, useEffect } = React;

const PROFILE_KEY = 'profile';

function readProfile() {
  try {
    return (
      JSON.parse(localStorage.getItem(PROFILE_KEY) || 'null') || {
        name: '',
        email: '',
        phone: '',
      }
    );
  } catch {
    return { name: '', email: '', phone: '' };
  }
}

function Account() {
  const [profile, setProfile] = useState(readProfile);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  }, [profile]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
    setSaved(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
    setSaved(true);
  };

  const handleLogout = () => {
    localStorage.removeItem(PROFILE_KEY);
    setProfile({ name: '', email: '', phone: '' });
    setSaved(false);
  };

  return (
    <div className="row g-4">
      <div className="col-12 col-lg-6">
        <div className="card shadow-sm p-4">
          <h3 className="mb-4">Профиль</h3>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="account-name" className="form-label">Имя</label>
              <input
                type="text"
                className="form-control"
                id="account-name"
                name="name"
                value={profile.name}
                onChange={handleChange}
                placeholder="Введите ваше имя"
              />
            </div>

            <div className="mb-3">
              <label htmlFor="account-email" className="form-label">E-mail</label>
              <input
                type="email"
                className="form-control"
                id="account-email"
                name="email"
                value={profile.email}
                onChange={handleChange}
                placeholder="example@mail.ru"
              />
            </div>

            <div className="mb-3">
              <label htmlFor="account-phone" className="form-label">Телефон</label>
              <input
                type="tel"
                className="form-control"
                id="account-phone"
                name="phone"
                value={profile.phone}
                onChange={handleChange}
                placeholder="+7 (900) 000-00-00"
              />
            </div>

            <div className="d-flex gap-2">
              <button type="submit" className="btn btn-primary">
                Сохранить
              </button>
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={handleLogout}
              >
                Выйти
              </button>
            </div>

            {saved && (
              <div className="alert alert-success mt-3 mb-0" role="alert">
                Данные сохранены
              </div>
            )}
          </form>
        </div>
      </div>

      <div className="col-12 col-lg-6">
        <div className="card shadow-sm p-4 h-100">
          <h3 className="mb-4">Быстрые ссылки</h3>
          <div className="d-flex flex-column gap-2">
            <a href="favorites.html" className="btn btn-outline-dark text-start">
              ♥ Избранное
            </a>
            <a href="cart.html" className="btn btn-outline-dark text-start">
              🛒 Корзина
            </a>
            <a href="catalog.html" className="btn btn-outline-dark text-start">
              🎹 Перейти в каталог
            </a>
          </div>

          <hr className="my-4" />

          <h5 className="mb-3">Сводка</h5>
          <p className="mb-1">
            <strong>Избранное:</strong>{' '}
            {(JSON.parse(localStorage.getItem('favorites') || '[]')).length} товаров
          </p>
          <p className="mb-0">
            <strong>Корзина:</strong>{' '}
            {(JSON.parse(localStorage.getItem('cart') || '[]')).length} позиций
          </p>
        </div>
      </div>
    </div>
  );
}

const root = document.getElementById('account-root');
if (root) {
  ReactDOM.createRoot(root).render(<Account />);
}