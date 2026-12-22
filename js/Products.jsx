const PRODUCTS = [
  {
    id: 'woodenPiano',
    title: 'Пианино деревянное',
    modalTitle: 'Пианино деревянное «Ладога»',
    price: '1,9 млн. рублей',
    img: 'images/popular_1.jpg',
    desc: 'Эксклюзивный винтажный инструмент с богатой историей и теплым, бархатистым звучанием. Корпус из массива ценных пород дерева не только радует глаз благородной текстурой, но и обеспечивает превосходную акустику. Идеальный выбор для ценителей классики и коллекционеров.',
    specs: [
      ['Размер', '178 × 150 см'],
      ['Дека', 'Цельная ель'],
    ],
  },
  {
    id: 'blackPiano',
    title: 'Пианино чёрное',
    modalTitle: 'Пианино чёрное «Север»',
    price: '500 тыс. рублей',
    img: 'images/popular_2.jpg',
    desc: 'Классическое акустическое пианино с ярким и чистым звуком. Отличный выбор для домашнего музицирования и обучения. Компактные размеры позволяют удобно разместить инструмент даже в небольшой комнате.',
    specs: [
      ['Цвет', 'Чёрный глянец'],
      ['Размер', '150 × 60 см'],
      ['Дека', 'Многослойная ель'],
    ],
  },
  {
    id: 'blackRoyale',
    title: 'Рояль чёрный',
    modalTitle: 'Рояль чёрный «Волга»',
    price: '1 млн. рублей',
    img: 'images/royale_1.jpg',
    desc: 'Роскошный концертный рояль с глубоким, объемным звучанием и идеально отзывчивой механикой. Безупречный выбор для профессиональных пианистов и ценителей классического звука. Отличается элегантным дизайном, кристально чистым звуком и долговечностью сборки.',
    specs: [
      ['Цвет', 'Чёрный глянец'],
      ['Размер', '178 × 150 см'],
      ['Дека', 'Цельная ель'],
    ],
  },
  {
    id: 'whiteRoyale',
    title: 'Акустический рояль «Белый»',
    modalTitle: 'Акустический рояль «Белый»',
    price: '1,9 млн. рублей',
    img: 'images/royale_2.webp',
    desc: 'Элегантный белый рояль, который станет жемчужиной любого интерьера. Обладает мощным, насыщенным звуком и превосходной механикой. Идеально подходит для концертных залов и ценителей прекрасного.',
    specs: [
      ['Цвет', 'Белый глянец'],
      ['Размер', '178 × 150 см'],
      ['Дека', 'Цельная ель'],
    ],
  },
  {
    id: 'synth',
    title: 'Синтезатор оранжевый',
    modalTitle: 'Синтезатор «Заря»',
    price: '6 390 ₽',
    img: 'images/sintez.jpg',
    desc: 'Компактный цифровой синтезатор для начинающих и опытных музыкантов. Включает в себя 61 клавишу, встроенные тембры и ритмы, а также режим обучения. Идеально подходит для создания музыки дома или в студии.',
    specs: [
      ['Цвет', 'Оранжевый'],
      ['Клавиши', '61'],
      ['Питание', 'От сети или батареек'],
    ],
  },
  {
    id: 'synth2',
    title: 'Синтезатор «Ритм»',
    modalTitle: 'Синтезатор «Ритм»',
    price: '20 000 ₽',
    img: 'images/synth2.webp',
    desc: 'Профессиональный цифровой синтезатор с 61 клавишей и расширенными возможностями звукорежиссуры. Оснащён большим сенсорным экраном, качественной механикой и богатой библиотекой тембров — от классических фортепиано до современных электронных звуков. Подходит для сцены, студии и обучения. Компактный корпус делает инструмент удобным для транспортировки.',
    specs: [
      ['Цвет', 'Чёрный'],
      ['Клавиши', '61'],
      ['Питание', 'От сети или батареек'],
    ],
  },
  {
    id: 'synth3',
    title: 'Синтезатор «Мелодия» с подставкой для нотного стана',
    modalTitle: 'Синтезатор «Мелодия»',
    price: '21 000 ₽',
    img: 'images/synth3.webp',
    desc: 'Портативный цифровой синтезатор с 61 динамической клавишей. Оснащён новым генератором звука, который обеспечивает чистое и детализированное звучание 622 тембров, включая реалистичные звуки струнных и духовых инструментов. Поддерживает функцию автоаккомпанемента на 205 стилей, режим обучения и подключение к компьютеру через USB. Отличный выбор для начинающих музыкантов и тех, кто хочет расширить свои навыки.',
    specs: [
      ['Цвет', 'Чёрный'],
      ['Клавиши', '61'],
      ['Питание', 'От сети или батареек'],
    ],
  },
  {
    id: 'synth4',
    title: 'Синтезатор «Гармония»',
    modalTitle: 'Синтезатор «Гармония»',
    price: '30 000 ₽',
    img: 'images/synth4.webp',
    desc: 'Портативный цифровой синтезатор с 61 полноразмерной чувствительной к нажатию клавиатурой. Оснащён богатой библиотекой из 566 предустановленных тембров, включая реалистичные звуки фортепиано, органа и ударных. Поддерживает 140 ритмов, функцию автоаккомпанемента и режим микшера для управления каждым MIDI-каналом. Отличный выбор для обучения, домашнего музицирования и создания собственных аранжировок.',
    specs: [
      ['Цвет', 'Белый'],
      ['Клавиши', '61'],
      ['Питание', 'От сети или батареек'],
    ],
  },
];

const FAVORITES_KEY = 'favorites';
const CART_KEY = 'cart';

function readFavorites() {
  try {
    return JSON.parse(localStorage.getItem(FAVORITES_KEY) || '[]');
  } catch {
    return [];
  }
}

function readCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY) || '[]');
  } catch {
    return [];
  }
}

function ProductModal({ product, onClose, isFavorite, onToggleFavorite, onAddToCart }) {
  if (!product) return null;

  return (
    <div
      className="modal fade show"
      style={{ display: 'block', background: 'rgba(0,0,0,0.5)' }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
    >
      <div className="modal-dialog modal-lg modal-dialog-centered modal-fullscreen-sm-down">
        <div className="modal-content rounded-4">
          <div className="modal-header">
            <h5 id="product-modal-title" className="modal-title fs-4 fw-bold">
              {product.modalTitle}
            </h5>
            <button
              type="button"
              className="btn-close"
              onClick={onClose}
              aria-label="Закрыть окно товара"
            />
          </div>

          <div className="modal-body p-4">
            <div className="row">
              <div className="col-md-6 mb-3">
                <img
                  src={product.img}
                  className="img-fluid rounded-3 shadow-sm w-100"
                  alt={product.modalTitle}
                />
              </div>
              <div className="col-md-6">
                <h3 className="fs-3 fw-bold mb-3">{product.price}</h3>
                <p className="text-secondary mb-4">{product.desc}</p>
                <ul className="list-unstyled mb-0">
                  {product.specs.map(([label, value]) => (
                    <li className="mb-2" key={label}>
                      <strong className="text-dark">{label}:</strong> {value}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="modal-footer bg-light rounded-bottom-4">
            <button
              type="button"
              className="btn btn-outline-secondary"
              onClick={onClose}
            >
              Закрыть
            </button>

            {onToggleFavorite && (
              <button
                type="button"
                className={`btn ${isFavorite ? 'btn-danger' : 'btn-outline-danger'}`}
                onClick={() => onToggleFavorite(product)}
                title={isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'}
                aria-label={
                  isFavorite
                    ? `Убрать «${product.title}» из избранного`
                    : `Добавить «${product.title}» в избранное`
                }
              >
                <span aria-hidden="true">{isFavorite ? '♥' : '♡'}</span>{' '}
                {isFavorite ? 'В избранном' : 'В избранное'}
              </button>
            )}

            <button
              type="button"
              className="btn btn-primary px-4"
              onClick={() => {
                if (!onAddToCart) return;
                onAddToCart(product);
              }}
              aria-label={`Добавить «${product.title}» в корзину`}
            >
              Добавить в корзину
            </button>

            <button
              type="button"
              className="btn btn-primary mt-2"
              id="open-order-dialog"
              data-product={product.title}
              aria-label={`Заказать «${product.title}»`}
            >
              Заказать
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function showCartToast(text = 'Товар добавлен в корзину') {
  let toast = document.getElementById('cart-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'cart-toast';
    toast.className = 'cart-toast';
    document.body.appendChild(toast);
  }

  toast.textContent = text;
  toast.classList.add('show');

  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2500);
}