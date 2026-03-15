import { cart } from "../data/cart.js";

let cartItemsHTML = '';

cart.forEach(cartItem => {
  cartItemsHTML += `
    <div class="cart-item">
      <div class="cart-item-info">
        <div class="cart-item-name">Waffle with Berries</div>
        <div class="cart-item-pricing">
          <div class="cart-item-quantity">1x</div>
          <div class="cart-item-price">@ $5.50</div>
          <div class="cart-item-total-price">$5.50</div>
        </div>
      </div>
      <img class="remove-item-button" src="Assets/assets/images/icon-remove-item.svg">
    </div>
  `;
});

document.querySelector('.js-cart-items-container').innerHTML = cartItemsHTML;