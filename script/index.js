const restsFunc = () => {
  const container = document.getElementById('rests-container');

  const restsArray = [
    {
      id: 0,
      title: 'Пицца плюс',
      time: 50,
      rating: 4.5,
      price: 900,
      category: 'Пицца',
      image: 'rest-1.jpg'
    },
    {
      id: 1,
      title: 'Тануки',
      time: 50,
      rating: 4.5,
      price: 900,
      category: 'Пицца',
      image: 'rest-2.jpg'
    },
    {
      id: 2,
      title: 'FoodBand',
      time: 50,
      rating: 4.5,
      price: 900,
      category: 'Пицца',
      image: 'rest-3.jpg'
    },
    {
      id: 3,
      title: 'Жадина-пицца',
      time: 50,
      rating: 4.5,
      price: 900,
      category: 'Пицца',
      image: 'rest-4.jpg'
    },
    {
      id: 4,
      title: 'Точка еды',
      time: 50,
      rating: 4.5,
      price: 900,
      category: 'Пицца',
      image: 'rest-5.jpg'
    },
    {
      id: 5,
      title: 'PizzaBurger',
      time: 50,
      rating: 4.5,
      price: 900,
      category: 'Пицца',
      image: 'rest-6.jpg'
    }
  ];

  // const loading = () => {
  //   container.innerHTML = '<span style="width:100%; text-align: center;">Загрузка...</span>';
  // };

  const renderRests = (arr) => {
    container.innerHTML = '';

    arr.forEach((card) => {
      container.insertAdjacentHTML('beforeend', `
        <a href="../goods.html?id=${card.id}" class="products-card">
            <div class= "products-card__image" >
                <img src="../images/rests/${card.image}" alt="restaurant">
            </div>
            <div class="products-card__description">
                <div class="products-card__description-header">
                    <h4 class="products-card__description-header--title">${card.title}</h4>
                    <div class="products-card__description-header--badge">${card.time} мин</div>
                </div>
                <div class="products-card__description-info">
                    <div class="products-card__description-info--rating rating">
                        <img src="../images/icons/star.svg" alt="star">
                        ${card.rating}
                    </div>
                    <div class="products-card__description-info--price price">От ${card.price} ₽</div>
                    <div class="products-card__description-info--category category">${card.category}</div>
                </div>
            </div>
        </a > `);
    });
  };

  // if (container) {
  //   loading();
  //   setTimeout(() => {
  //     renderRests(restsArray)
  //   }, 1000);
  // }

  renderRests(restsArray);
};

restsFunc();