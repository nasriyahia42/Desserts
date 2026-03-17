import { items } from "../data/items.js";
import { formatCurrency } from "./utils/money/money.js";
import { addToCart } from "../data/cart.js";
import { increaseQuantity , decreaseQuantity } from "../data/cart.js";
import { getCartItem } from "../data/cart.js";
import { updateCartUI , addCartItem , updateCartPanelUI , updateOrderTotalUI } from "./cart.js";
import { removeCartItemHTML } from "./utils/cartUIupdater.js";

let itemsHTML = '';

items.forEach(item => {
  
  itemsHTML += `
    <div class="item js-item" data-item-id="${item.id}">
      <img class="item-image" src="${item.image}">
      <div class="add-to-cart-button js-add-to-cart-button-${item.id} hidden" data-item-id="${item.id}">
        <img src="Assets/assets/images/icon-add-to-cart.svg">
        <div>Add to Cart</div>
      </div>
      <div class="added-to-cart js-added-to-cart-${item.id} hidden">
        <img class="decrease-quantity-icon" data-item-id="${item.id}" src="Assets/assets/images/icon-decrement-quantity.svg">
        <div class="item-quantity js-item-quantity-${item.id}">1</div>
        <img class="increase-quantity-icon" data-item-id="${item.id}" src="Assets/assets/images/icon-increment-quantity.svg">
      </div> 
      <div class="item-header">${item.category}</div>
      <div class="item-description">${item.name}</div>
      <div class="item-price">$${formatCurrency(item.priceCents)}</div>
    </div>
  `
});

document.querySelector('.js-items-grid').innerHTML = itemsHTML;

document.querySelectorAll('.js-item').forEach(item => {
  const itemId = item.dataset.itemId;
  const cartItem = getCartItem(itemId);

  if (cartItem) {
      displayAddedToCart(itemId);
      updateQuantityHTML(itemId,cartItem.quantity);
  } else {
    displayAddToCart(itemId);
  }

});

document.querySelectorAll('.add-to-cart-button').forEach(button => {
  const itemId = button.dataset.itemId; 
  button.addEventListener('click',() => {
    addToCart(itemId);
    displayAddedToCart(itemId);
    updateQuantityHTML(itemId , getCartItem(itemId).quantity);
    addCartItem(itemId);
    updateCartPanelUI();
    updateOrderTotalUI();
  });
});

document.querySelectorAll('.decrease-quantity-icon').forEach(button => {
  const itemId = button.dataset.itemId; 
  button.addEventListener('click',() => {
    decreaseQuantity(itemId);
    updateCartUI(itemId);
  });
});

document.querySelectorAll('.increase-quantity-icon').forEach(button => {
  button.addEventListener('click',() => {
    const itemId = button.dataset.itemId;
    increaseQuantity(itemId);
    updateCartUI(itemId);
  });
});

export function displayAddToCart(itemId) {
  document.querySelector(`.js-added-to-cart-${itemId}`).classList.add('hidden');
  document.querySelector(`.js-add-to-cart-button-${itemId}`).classList.remove('hidden');
}
export function displayAddedToCart(itemId) {
  document.querySelector(`.js-add-to-cart-button-${itemId}`).classList.add('hidden');
  document.querySelector(`.js-added-to-cart-${itemId}`).classList.remove('hidden');
}
export function updateQuantityHTML(itemId , quantity) {
  document.querySelector(`.js-item-quantity-${itemId}`).innerHTML = quantity;
};