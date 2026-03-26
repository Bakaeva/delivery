const modalFunc = () => {
  const overlay = document.querySelector('.cart-modal__overlay');
  const cartBtn = document.getElementById('cart-button');

  const openModal = () => {
    overlay.classList.add('open');
  };

  const closeModal = () => {
    overlay.classList.remove('open');
  };

  cartBtn.addEventListener('click', () => {
    openModal();
  });

  overlay.addEventListener('click', (event) => {
    if (event.target.classList.contains('cart-modal__overlay') ||
      event.target.closest('.cart-modal__header--close') ||
      event.target.classList.contains('btn-outline')) {
      closeModal();
    };
  });
};

modalFunc();