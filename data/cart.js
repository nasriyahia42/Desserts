import { displayAddToCart , updateQuantityHTML} from "../scripts/items.js";

export let cart = [];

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
  }
};

export function getCartItem(itemId) {
  return cart.find(cartItem => itemId === cartItem.itemId);
};

export function increaseQuantity(itemId) {
  const cartItem = getCartItem(itemId);
  cartItem.quantity++;
  updateQuantityHTML(itemId,cartItem.quantity);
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
}

function deleteCartItem(itemId) {
  cart = cart.filter(cartItem => cartItem.quantity!=0);
}