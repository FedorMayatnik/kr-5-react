//формочка
document.addEventListener('DOMContentLoaded', () => {
  
  const dialog = document.getElementById('order-dialog');
  const openButtons = document.querySelectorAll('[data-product]');
  const closeButton = document.getElementById('close-order-dialog');
  const form = document.getElementById('order-form');
  const selectedProductInput = document.getElementById('selected-product-input');
  const successMessage = document.getElementById('success-message');

  openButtons.forEach(button => {
    button.addEventListener('click', () => {
      const productName = button.getAttribute('data-product');
      
      selectedProductInput.value = productName;
      
      dialog.showModal();
    });
  });

  closeButton.addEventListener('click', () => {
    dialog.close();
    successMessage.hidden = true;
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    successMessage.hidden = false;
    successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
    form.reset();
  });

  
});

document.addEventListener('click', (e) => {
  const btn = e.target.closest('.favorite-btn');
  if (!btn) return;

  const item = {
    id: btn.dataset.id,
    title: btn.dataset.title,
    price: btn.dataset.price,
    img: btn.dataset.img,
    modal: btn.dataset.modal,
  };

  const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
  const exists = favorites.some((f) => f.id === item.id);

  if (exists) {
    const filtered = favorites.filter((f) => f.id !== item.id);
    localStorage.setItem('favorites', JSON.stringify(filtered));
    btn.textContent = '♡';
    btn.classList.remove('btn-danger');
    btn.classList.add('btn-outline-danger');
  } else {
    favorites.push(item);
    localStorage.setItem('favorites', JSON.stringify(favorites));
    btn.textContent = '♥';
    btn.classList.remove('btn-outline-danger');
    btn.classList.add('btn-danger');
  }
});

document.addEventListener('DOMContentLoaded', () => {
  const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
  document.querySelectorAll('.favorite-btn').forEach((btn) => {
    if (favorites.some((f) => f.id === btn.dataset.id)) {
      btn.textContent = '♥';
      btn.classList.remove('btn-outline-danger');
      btn.classList.add('btn-danger');
    }
  });
});

document.addEventListener('click', (e) => {
  const orderBtn = e.target.closest('#open-order-dialog, [data-order]');
  if (!orderBtn) return;

  const dialog = document.getElementById('order-dialog');
  const productInput = document.getElementById('selected-product-input');

  if (productInput) {
    productInput.value = orderBtn.dataset.product || '';
  }

  if (dialog) {
    dialog.showModal();
  }
});
