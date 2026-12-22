const { useState, useEffect, useRef } = React;

const CHAT_KEY = 'chat_messages';

const DEFAULT_MESSAGES = [
  {
    id: 1,
    from: 'bot',
    text: 'Здравствуйте! Я консультант магазина «Товар и точка». Чем могу помочь?',
  },
];

const AUTO_REPLIES = [
  'Спасибо за вопрос! Подскажите, какой инструмент вас интересует?',
  'Уточните, пожалуйста, бюджет и предпочтения по цвету — подберём лучший вариант.',
  'Да, этот товар есть в наличии. Доставка по Москве занимает 1–2 дня.',
  'Вы можете оформить заказ через кнопку «Заказать» в карточке товара.',
  'Если хотите, я помогу сравнить несколько моделей.',
];

function readMessages() {
  try {
    const saved = JSON.parse(localStorage.getItem(CHAT_KEY) || 'null');
    if (Array.isArray(saved) && saved.length > 0) return saved;
    return DEFAULT_MESSAGES;
  } catch {
    return DEFAULT_MESSAGES;
  }
}

function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState(readMessages);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const bodyRef = useRef(null);

  useEffect(() => {
    localStorage.setItem(CHAT_KEY, JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [messages, typing, open]);

  const sendMessage = (e) => {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;

    const userMsg = {
      id: Date.now(),
      from: 'user',
      text,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setTyping(true);

    const reply = AUTO_REPLIES[Math.floor(Math.random() * AUTO_REPLIES.length)];

    window.setTimeout(() => {
      setTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          from: 'bot',
          text: reply,
        },
      ]);
    }, 900);
  };

  return (
    <>
      <button
        type="button"
        className="chat-toggle"
        onClick={() => setOpen((v) => !v)}
        aria-label="Открыть чат с консультантом"
        title="Чат с консультантом"
      >
        {open ? '✕' : '💬'}
      </button>

      {open && (
        <div className="chat-window">
          <div className="chat-header">
            <span>Консультант</span>
            <button
              type="button"
              className="chat-close"
              onClick={() => setOpen(false)}
              aria-label="Закрыть чат"
            >
              ✕
            </button>
          </div>

          <div className="chat-body" ref={bodyRef}>
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`chat-msg ${msg.from === 'user' ? 'chat-msg--user' : 'chat-msg--bot'}`}
              >
                {msg.text}
              </div>
            ))}

            {typing && (
              <div className="chat-msg chat-msg--bot chat-msg--typing">
                Консультант печатает…
              </div>
            )}
          </div>

          <form className="chat-form" onSubmit={sendMessage}>
            <input
              type="text"
              className="chat-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Напишите сообщение..."
            />
            <button type="submit" className="btn btn-primary btn-sm">
              Отправить
            </button>
          </form>
        </div>
      )}
    </>
  );
}
function mountChatWidget() {
  if (document.getElementById('chat-widget-root')) return;

  if (!document.body) {
    requestAnimationFrame(mountChatWidget);
    return;
  }

  const root = document.createElement('div');
  root.id = 'chat-widget-root';
  document.body.appendChild(root);

  ReactDOM.createRoot(root).render(<ChatWidget />);
}

mountChatWidget();