// Высота закреплённой шапки: фильтр должен прилипать под ней, а не уходить под неё.
const siteHeader = document.querySelector('.site-header');

if (siteHeader) {
  const syncHeaderHeight = () => {
    document.documentElement.style.setProperty('--header-height', siteHeader.offsetHeight + 'px');
  };

  syncHeaderHeight();
  window.addEventListener('resize', syncHeaderHeight);
}
// Фильтр каталога: отбирает карточки по цене и категории без перезагрузки страницы.

// Получаем форму фильтров.
const filterForm = document.querySelector('.catalog-filters__form');

// Получаем поля цены «От» и «До».
const priceFromInput = document.getElementById('price-from');
const priceToInput = document.getElementById('price-to');

// Получаем все флажки категорий.
const categoryInputs = Array.from(document.querySelectorAll('input[name="category"]'));

// Получаем все карточки товаров каталога.
const productCards = Array.from(document.querySelectorAll('.catalog-products .product-card'));

// Получаем строку состояния и сообщение о пустом результате.
const statusText = document.getElementById('catalog-status');
const emptyMessage = document.getElementById('catalog-empty');

// Собираем отмеченные категории.
function getSelectedCategories() {
  return categoryInputs
    .filter((input) => input.checked && input.value !== 'all')
    .map((input) => input.value);
}

// Применяем фильтр к карточкам.
function applyFilter() {
  // Пустое поле означает «без ограничения».
  const minPrice = priceFromInput.value === '' ? 0 : Number(priceFromInput.value);
  const maxPrice = priceToInput.value === '' ? Infinity : Number(priceToInput.value);
  const selectedCategories = getSelectedCategories();

  let visibleCount = 0;

  productCards.forEach((card) => {
    const price = Number(card.dataset.price);
    const category = card.dataset.category;

    const matchesPrice = price >= minPrice && price <= maxPrice;
    const matchesCategory = selectedCategories.length === 0
      || selectedCategories.includes(category);

    const isVisible = matchesPrice && matchesCategory;

    // Атрибут hidden убирает карточку из сетки и из озвучивания скринридером.
    card.hidden = !isVisible;

    if (isVisible) {
      visibleCount += 1;
    }
  });

  statusText.textContent = `Показано ${visibleCount} из ${productCards.length} товаров`;
  emptyMessage.hidden = visibleCount !== 0;
}

// Отменяем отправку формы, иначе страница перезагружается и фильтр сбрасывается.
filterForm.addEventListener('submit', (event) => {
  event.preventDefault();
  applyFilter();
});

// Флажки категорий синхронизируются сразу, а сам фильтр применяется
// только по кнопке «Применить».
categoryInputs.forEach((input) => {
  input.addEventListener('change', () => {
    // «Все товары» несовместим с отдельными категориями.
    if (input.value === 'all' && input.checked) {
      categoryInputs.forEach((other) => {
        if (other !== input) {
          other.checked = false;
        }
      });
    }

    // При выборе конкретной категории снимаем флажок «Все товары».
    if (input.value !== 'all' && input.checked) {
      categoryInputs.forEach((other) => {
        if (other.value === 'all') {
          other.checked = false;
        }
      });
    }
  });
});

// После сброса формы возвращаем полный список.
// Значения очищаем сами, потому что браузер сбрасывает поля после события reset.
filterForm.addEventListener('reset', (event) => {
  event.preventDefault();

  [priceFromInput, priceToInput].forEach((input) => {
    input.value = '';
  });

  categoryInputs.forEach((input) => {
    input.checked = false;
  });

  applyFilter();
});

// Показываем полный список при загрузке страницы.
applyFilter();
