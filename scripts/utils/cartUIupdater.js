export function removeCartItemHTML(itemId) {
  document.querySelector(`.js-cart-item-${itemId}`).remove();
}
