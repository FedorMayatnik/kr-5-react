document.addEventListener('DOMContentLoaded', () => {
  const headerHost = document.getElementById('site-header');
  if (headerHost) {
    headerHost.innerHTML = `
      <section class="bg-dark p-3 text-white mb-3 d-flex align-items-center site-header" aria-label="Шапка сайта">
        <div class="site-header__brand d-flex align-items-center gap-2">
          <img src="images/site-icon.jpg" class="site-header__logo" alt="Логотип магазина «Товар и точка»">
          <div>
            <h1 class="mb-0 fs-4 fw-bold">Товар и точка</h1>
            <nav aria-label="Основная навигация">
              <ul class="nav-list list-unstyled mb-0 site-header__nav site-header__nav--text">
                <li><a href="index.html" class="nav_link">Главная</a></li>
                <li><a href="catalog.html" class="nav_link">Каталог</a></li>
                <li><a href="contacts.html" class="nav_link">Контакты</a></li>
                <li><a href="about.html" class="nav_link">О нас</a></li>
              </ul>
            </nav>
          </div>
        </div>

        <div id="btn-night-shift-place" class="site-header__toggle"></div>

        <nav aria-label="Личные разделы">
          <ul class="nav-list list-unstyled mb-0 site-header__nav site-header__nav--icons">
            <li>
              <a href="favorites.html" class="nav_link fs-3" title="Избранное" aria-label="Избранное">
                <span aria-hidden="true">♥</span>
              </a>
            </li>
            <li>
              <a href="compare.html" class="nav_link fs-3" title="Сравнение" aria-label="Сравнение товаров">
                <span aria-hidden="true">⇄</span>
              </a>
            </li>
            <li>
              <a href="account.html" class="nav_link fs-3" title="Кабинет" aria-label="Личный кабинет">
                <span aria-hidden="true">☺</span>
              </a>
            </li>
            <li>
              <a href="cart.html" class="nav_link fs-3" title="Корзина" aria-label="Корзина">
                <span aria-hidden="true">⌸</span>
              </a>
            </li>
          </ul>
        </nav>
      </section>
    `;
  }

  const footerHost = document.getElementById('site-footer');
  if (footerHost) {
    footerHost.innerHTML = `
      <footer>
        <a class="btn btn-primary scroll_button rounded-circle" href="#top" aria-label="Наверх">^</a>
        <section class="bg-dark p-4 p-md-5 text-white fs-10 site-footer" aria-label="Подвал сайта">
          <div class="d-flex flex-row flex-wrap flex-lg-nowrap justify-content-between gap-4 footer-row">
            <div class="d-flex align-items-center gap-3 footer-brand">
              <img src="images/site-icon.jpg" class="footer-brand__logo" alt="Логотип магазина «Товар и точка»">
              <div>
                <h3 class="mb-0 fs-4">Товар и точка</h3>
                <p class="mt-1 mb-0">Магазин отечественных товаров</p>
              </div>
            </div>

            <div class="footer-col">
              <h3 class="fs-5">Навигация</h3>
              <nav aria-label="Навигация в подвале">
                <ul class="nav-list list-unstyled d-flex flex-column">
                  <li><a href="index.html" class="nav_link">Главная</a></li>
                  <li><a href="catalog.html" class="nav_link">Каталог</a></li>
                  <li><a href="about.html" class="nav_link">О нас</a></li>
                  <li><a href="contacts.html" class="nav_link">Контакты</a></li>
                </ul>
              </nav>
            </div>

            <div class="footer-col">
              <h3 class="fs-5">Контакты</h3>
              <ul class="list-unstyled">
                <li><strong>Местоположение: </strong>г. Москва, ул. Учебная, д. 1</li>
                <li><strong>Телефон: </strong><a href="tel:+79999999999">+7 999 999 99 99</a></li>
                <li><strong>Почта: </strong><a href="mailto:hello@domain.com">hello@example.com</a></li>
                <li><strong>Время работы: </strong>Пн–Пт с 9:00 до 18:00</li>
              </ul>
              <ul class="list-unstyled d-flex gap-2 mt-2">
                <li>
                  <a href="#" aria-label="ВКонтакте">
                    <img src="images/vk.png" class="contact-img" alt="ВКонтакте">
                  </a>
                </li>
                <li>
                  <a href="#" aria-label="MAX">
                    <img src="images/MAX.png" class="contact-img" alt="MAX">
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div class="footer-copy border-bottom pb-2 text-center">
            <p class="mb-0">© 2026 Товар и точка. Все права защищены.</p>
          </div>
        </section>
      </footer>
    `;
  }
});