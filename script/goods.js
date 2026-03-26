const goodsFunc = () => {
  const container = document.getElementById('products-container');

  const productsArray = [
    {
      id: 0,
      title: 'Ролл угорь стандарт',
      description: 'Рис, угорь, соус унаги, кунжут, водоросли нори.',
      price: 250,
      image: 'product-1.jpg'
    },
    {
      id: 1,
      title: 'Калифорния лосось стандарт',
      description: 'Рис, лосось, авокадо, огурец, майонез, икра масаго, водоросли нори.',
      price: 395,
      image: 'product-2.jpg'
    },
    {
      id: 2,
      title: 'Окинава стандарт',
      description: 'Рис, креветка отварная, сыр сливочный, лосось, огурец свежий.',
      price: 250,
      image: 'product-3.jpg'
    },
    {
      id: 3,
      title: 'Цезарь маки хl',
      description: 'Рис, куриная грудка копченая, икра масаго, томат, айсберг, соус цезарь.',
      price: 250,
      image: 'product-4.jpg'
    },
    {
      id: 4,
      title: 'Ясай маки стандарт 185 г',
      description: 'Рис, помидор свежий, перец болгарский, авокадо, огурец, айсберг.',
      price: 250,
      image: 'product-5.jpg'
    },
    {
      id: 5,
      title: 'Ролл с креветкой стандарт',
      description: 'Рис, водоросли нори, креветки отварные, сыр сливочный, огурцы.',
      price: 250,
      image: 'product-6.jpg'
    }
  ];

  const renderProducts = (arr) => {
    container.innerHTML = '';

    arr.forEach((card) => {
      container.insertAdjacentHTML('beforeend', `
        <div class="products-card">
            <div class="products-card__image">
                <img src="../images/goods/${card.image}" alt="product">
            </div>
            <div class="products-card__description">
                <h4 class="products-card__description-title">${card.title}</h4>
                <p class="products-card__description-text">${card.description}</p>
                <div class="products-card__description-controls">
                    <button class="btn btn-primary">
                        В корзину
                        <img src="../images/icons/shopping-cart-white.svg" alt="user">
                    </button>
                    <span class="products-card__description-controls--price">${card.price} ₽</span>
                </div>
            </div>
        </div>`);
    });
  };

  renderProducts(productsArray);
};

goodsFunc();