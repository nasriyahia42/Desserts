import { displayAddToCart , updateQuantityHTML } from "../scripts/items.js";
import { items } from "./items.js";
import { formatCurrency } from "../scripts/utils/money/money.js";
import { removeCartItemHTML } from "../scripts/utils/cartUIupdater.js";

export let cart = JSON.parse(localStorage.getItem('cart')) || [];

export function emptyCart() {
  cart = []
  saveCart();
}

export function getItem(itemId) {
  return items.find(item => item.id === itemId);
}

function saveCart() {
  localStorage.setItem('cart',JSON.stringify(cart));
}

export function addToCart(itemId) {
  let matchingItem;

  cart.forEach(cartItem => {
    if (cartItem.itemId === itemId) {
      matchingItem = cartItem;
    }
  });

  if (!matchingItem) {
    cart.push({
      itemId,
      quantity: 1
    });
  } else {
    matchingItem.quantity++;
  };

  saveCart()
};

export function getCartItem(itemId) {
  return cart.find(cartItem => itemId === cartItem.itemId);
};

export function increaseQuantity(itemId) {
  const cartItem = getCartItem(itemId);
  cartItem.quantity++;
  updateQuantityHTML(itemId,cartItem.quantity);
  saveCart();
};

export function decreaseQuantity(itemId) {
  const cartItem = getCartItem(itemId);

  cartItem.quantity--;

  if (cartItem.quantity <= 0) {
    displayAddToCart(itemId);
    deleteCartItem(itemId); 
  } else {
    updateQuantityHTML(itemId,cartItem.quantity);
  }
  saveCart()
}
export function calculateCartQuantity() {
  let cartQuantity = 0;
  cart.forEach(cartItem => {
    cartQuantity += cartItem.quantity;
  });

  return cartQuantity;
};
export function deleteCartItem(itemId) {
  cart = cart.filter(cartItem => cartItem.itemId != itemId);
  removeCartItemHTML(itemId);

  saveCart();
};

export function calculateOrderTotal() {
  let orderTotal = 0;

  cart.forEach(cartItem => {
    orderTotal += cartItem.quantity * getItem(cartItem.itemId).priceCents
  });

  return formatCurrency(orderTotal);
};