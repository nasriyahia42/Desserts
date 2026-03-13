import { items } from "../data/items.js";
import { formatCurrency } from "./utils/money/money.js";

let itemsHTML = '';

items.forEach(item => {
  itemsHTML += `
    <div class="item">
      <img class="item-image" src="${item.image}">
      <div class="add-to-cart-button">
        <img src="Assets/assets/images/icon-add-to-cart.svg">
        <div>Add to Cart</div>
      </div>
      <div class="item-header">${item.category}</div>
      <div class="item-description">${item.name}</div>
      <div class="item-price">$${formatCurrency(item.priceCents)}</div>
    </div>
  `;
})

document.querySelector('.js-items-grid').innerHTML = itemsHTML;