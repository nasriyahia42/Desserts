import { cart , getItem , calculateCartQuantity , getCartItem , calculateOrderTotal , deleteCartItem } from "../data/cart.js";
import { formatCurrency } from "./utils/money/money.js";
import { displayAddToCart } from "./items.js";
import { confirmOrder } from "./confirmedCard.js";

let cartHTML = `      
  <div class="cart-header js-cart-header">Your Cart (${calculateCartQuantity()})</div>
  <div class="empty-cart-container js-empty-cart hidden">
    <img class="empty-cart-img" src="Assets/assets/images/illustration-empty-cart.svg">
    <div class="empty-cart-message">Your added items will appear here</div>
  </div>
  <div class="cart-items-container js-cart-items-container hidden">
  </div>
  <div class="cart-total js-cart-total">
    <div class="cart-total-label">Order Total</div>
    <div class="cart-total-price js-cart-total-price">$${calculateOrderTotal()}</div>
  </div>
  <div class="carbon-neutral">
    <img class="carbon-neutral-image" src="Assets/assets/images/icon-carbon-neutral.svg">
    <div class="carbon-neutral-label">This is a <strong> carbon-neutral </strong> delivery</div>
  </div>  
  <button class="confirm-order-button js-confirm-order-button">Confirm Order</button>`;
document.querySelector('.js-cart').innerHTML = cartHTML;
updateCartPanelUI();

document.querySelector('.js-cart-items-container').addEventListener('click', e=> {
  if (e.target.matches('.js-remove-item-button')) {
    const itemId = e.target.dataset.itemId;
    deleteCartItem(itemId);
    updateCartPanelUI();
    displayAddToCart(itemId);
    updateCartQuantityUI();
  }
});

document.querySelector('.js-confirm-order-button').addEventListener('click' ,() => {
  confirmOrder()
})

export function updateCartPanelUI() {
  if (cart.length === 0) {
    document.querySelector('.js-cart-items-container').classList.add('hidden');
    document.querySelector('.js-cart-total').classList.add('hidden');
    document.querySelector('.js-empty-cart').classList.remove('hidden');

  } else {  
    document.querySelector('.js-empty-cart').classList.add('hidden');
    document.querySelector('.js-cart-items-container').classList.remove('hidden');
        document.querySelector('.js-cart-total').classList.remove('hidden');
    updateCartItems();
  }
}
function updateCartItems() {
  let cartItemsHTML = '';

  cart.forEach(cartItem => {
    cartItemsHTML += generateCartItemHTML(cartItem.itemId);
  });

  document.querySelector('.js-cart-items-container').innerHTML = cartItemsHTML;
};
function generateCartItemHTML(itemId) {
  const cartItem = getCartItem(itemId);
  const item = getItem(cartItem.itemId);
  const quantity = cartItem.quantity;
  const itemPrice = formatCurrency(item.priceCents);
  const itemTotalPrice = (itemPrice * quantity).toFixed(2);

  return  `
    <div class="cart-item js-cart-item-${item.id}">
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}s</div>
        <div class="cart-item-pricing">
          <div class="cart-item-quantity js-cart-item-quantity-${item.id}">${quantity}x</div>
          <div class="cart-item-price">@ $${itemPrice}</div>
          <div class="cart-item-total-price js-cart-item-total-${item.id}">$${itemTotalPrice}</div>
        </div>
      </div>
      <img class="remove-item-button js-remove-item-button" data-item-id="${item.id}" src="Assets/assets/images/icon-remove-item.svg">
    </div>
    `;
};

export function addCartItem(itemId) {
  document.querySelector('.js-cart-items-container').innerHTML = generateCartItemHTML(itemId);
}

function updateCartQuantityUI() {
  document.querySelector('.js-cart-header').textContent = `Your Cart (${calculateCartQuantity()})`;
}
function updateItemQuantityUI(itemId) {
  const cartItem = getCartItem(itemId);

  if (!cartItem) {
    return;
  };

  const item = getItem(itemId);
  const quantity = cartItem.quantity;

  document.querySelector(`.js-cart-item-quantity-${itemId}`).innerHTML = `${quantity}x`;
  document.querySelector(`.js-cart-item-total-${itemId}`).innerHTML = `$${formatCurrency(item.priceCents * quantity)}`; 
}   

export function updateOrderTotalUI() {
  document.querySelector('.js-cart-total-price').textContent = `$${calculateOrderTotal()}`;
} 

export function updateCartUI(itemId) {
  updateCartQuantityUI();
  updateItemQuantityUI(itemId);
  updateOrderTotalUI();
};

