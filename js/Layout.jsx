document.addEventListener('DOMContentLoaded', () => {
    const headerHost = document.getElementById('site-header');
  if (headerHost) {
    headerHost.innerHTML = `
        <section class="bg-dark p-3 text-white mb-3 d-flex align-items-center site-header">
          <img src="images/site-icon.jpg" class="contact-img">
            <div class="site-header__brand">
            <h1 class="mb-0 fs-4 fw-bold">Товар и точка</h1>
            <ul class="nav-list list-unstyled mb-0 site-header__nav">
              <li><a href="index.html" class="nav_link">Главная</a></li>
              <li><a href="catalog.html" class="nav_link">Каталог</a></li>
              <li><a href="contacts.html" class="nav_link">Контакты</a></li>
              <li><a href="about.html" class="nav_link">О нас</a></li>
            </ul>
            </div>
            <div id="btn-night-shift-place" class="site-header__toggle"></div>
            <ul class="nav-list list-unstyled mb-0 site-header__nav">
            <li><a href="favorites.html" class="nav_link fs-1">♥</a></li>
            <li><a href="compare.html" class="nav_link fs-1">⇄</a></li>
            <li><a href="account.html" class="nav_link fs-1">☺ </a></li>
            <li><a href="cart.html" class="nav_link fs-1">⌸</a></li>
            </ul>
        </section>
        `;
  }

  const footerHost = document.getElementById('site-footer');
  if (footerHost) {
    footerHost.innerHTML = `
      <footer>
        <a class="btn btn-primary scroll_button rounded-circle" href="#top">^</a>
        <section class="bg-dark p-5 text-white fs-10">
          <div class="d-flex justify-content-between">
            <div class="d-flex justify-content-between gap-3">
              <img src="images/site-icon.jpg" class="contact-img">
              <div>
                <h3 class="mb-0">Товар и точка</h3>
                <p class="mt-0">Магазин отечественных товаров</p>
              </div>
            </div>
          <div>
            <h3>Навигация</h3>
            <ul class="nav-list list-unstyled d-flex flex-column">
              <li><a href="index.html" class="nav_link">Главная</a></li>
              <li><a href="catalog.html" class="nav_link">Каталог</a></li>
              <li><a href="about.html" class="nav_link">О нас</a></li>
              <li><a href="contacts.html" class="nav_link">Контакты</a></li>
            </ul>
          </div>
          <div>
            <h3>Контакты</h3>
            <ul class="list-unstyled">
              <li><strong>Местоположение: </strong><a>г. Москва, ул. Учебная, д. 1</a></li>
              <li><strong>Телефон: </strong><a href="tel:+79999999999">+7 999 999 99 99</a></li>
              <li><strong>Почта: </strong><a href="mailto:hello@domain.com">hello@example.com</a></li>
              <li><strong>Время работы: </strong><a>Пн–Пт с 9:00 до 18:00</a></li>
            </ul>
            <ul class="list-unstyled d-flex gap-2">
              <li><img src="images/vk.png" class="contact-img" alt="ВКонтакте"></li>
              <li><img src="images/MAX.png" class="contact-img" alt="MAX"></li>
            </ul>
          </div>
          </div>
          <div class="border-bottom pb-2 text-center">
          <p>© 2026 Товар и точка. Все права защищены.</p>
          </div>
        </section>
      </footer>
    `;
  }
});