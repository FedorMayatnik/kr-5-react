const { useState } = React;

function Marquee({
  items = [
    '🎹 Только отечественные бренды',
    '🚚 Бесплатная доставка по Москве',
    '⭐ Честные цены без посредников',
    '🛠 Контроль качества каждого инструмента',
    '🎁 Скидка 10% на первый заказ',
  ],
  speed = 18,
}) {
  return (
    <div className="marquee">
      <div
        className="marquee__inner"
        style={{ animationDuration: `${speed}s` }}
      >
        {[...items, ...items].map((text, i) => (
          <span key={i}>{text}</span>
        ))}
      </div>
    </div>
  );
}

const root = document.getElementById('marquee-root');
if (root) {
  ReactDOM.createRoot(root).render(<Marquee />);
}