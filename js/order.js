// Форма заявки на отдельной странице: кнопка отправки активна,
// только когда отмечено согласие на обработку данных.

const orderPageForm = document.querySelector('.order-form');
const orderAgreement = document.getElementById('order-agreement');
const orderSubmit = document.getElementById('order-submit');
const orderSuccess = document.getElementById('order-success');

if (orderPageForm && orderAgreement && orderSubmit) {
  // 5-е состояние интерфейса: disabled, пока согласие не отмечено.
  const syncSubmit = () => {
    orderSubmit.disabled = !orderAgreement.checked;
  };

  orderAgreement.addEventListener('change', syncSubmit);
  syncSubmit();

  orderPageForm.addEventListener('submit', (event) => {
    event.preventDefault();

    Array.from(orderPageForm.elements).forEach((element) => {
      if (element.willValidate) {
        element.removeAttribute('aria-invalid');
      }
    });

    if (!orderPageForm.checkValidity()) {
      Array.from(orderPageForm.elements).forEach((element) => {
        if (element.willValidate && !element.checkValidity()) {
          element.setAttribute('aria-invalid', 'true');
        }
      });
      orderPageForm.reportValidity();
      return;
    }

    if (orderSuccess) {
      orderSuccess.hidden = false;
      orderSuccess.scrollIntoView({ block: 'center' });
    }

    orderPageForm.reset();
    syncSubmit();
  });
}
