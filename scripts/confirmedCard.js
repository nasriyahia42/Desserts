import { cart, getItem , calculateOrderTotal, emptyCart } from "../data/cart.js";
import { formatCurrency } from "./utils/money/money.js";

let orderConfirmed = JSON.parse(localStorage.getItem('orderConfirmed')) || false;

if (orderConfirmed) {
  confirmOrder();
}

function renderConfirmedCard() {
  let confirmedCardHTML = `  
    <div class="confirmed-card js-confirmed-card">
      <img class="confirmed-icon" src="Assets/assets/images/icon-order-confirmed.svg">
      <div class="title">Order Confirmed</div>
      <div class="subtitle">We hope you enjoy your food!</div>
      <div class="order">
        <div class="order-items">
          ${generateOrderItemsHTML()}
        </div>
        <div class="order-total">
          <div class="order-total-label">Order Total</div>
          <div class="order-total-price">$${calculateOrderTotal()}</div>
        </div>
      </div>
      <button class="new-order-button js-new-order-button">Start New Order</button>
    </div>`;

  document.body.innerHTML += confirmedCardHTML;
  const overLay = document.querySelector('.js-overlay');

  overLay.classList.remove('hidden');

  function generateOrderItemsHTML() {
    let orderItemsHTML = '';

    cart.forEach(cartItem => {
      const item = getItem(cartItem.itemId);
      const quantity = cartItem.quantity;
      const price = formatCurrency(item.priceCents);
      const totalPrice = formatCurrency(item.priceCents * quantity);

      orderItemsHTML += `
        <div class="order-item">
          <div class="order-item-info">
            <img class="order-item-image" src="${item.image}">
            
            <div class="order-item-details">
              <div class="order-item-name">${item.name}</div>
              <div class="order-item-pricing">
                <div class="order-item-quantity">${quantity}x</div>
                <div class="order-item-price">@ $${price}</div>
              </div>
            </div>
          </div>
          <div class="order-item-total">$${totalPrice}</div>
        </div>`
    });
    console.log(orderItemsHTML);
    return orderItemsHTML;
  };

  document.querySelector('.js-new-order-button').addEventListener('click',() => {
    emptyCart();
    document.querySelector('.js-confirmed-card').classList.add('hidden');
    overLay.classList.add('hidden');
    window.location.reload();
  });
}

export function confirmOrder() {
  if (cart.length === 0) {
    return;
  };

  renderConfirmedCard();
  localStorage.setItem("orderConfirmed",true);
}

//  renderConfirmedCard();