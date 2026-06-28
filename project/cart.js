// cart.js - Renders the shopping cart page

import { state, updateCartQuantity, removeFromCart } from "../app.js";

export async function renderCart(container) {
  if (state.cart.length === 0) {
    container.innerHTML = `
            <div class="empty-state">
                <i class="ph ph-shopping-cart"></i>
                <h2>Your cart is empty</h2>
                <p style="margin: 1rem 0;">Looks like you haven't added anything to your cart yet.</p>
                <a href="#/" class="btn-primary">Start Shopping</a>
            </div>
        `;
    return;
  }

  const subtotal = state.cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const tax = subtotal * 0.1; // 10% tax for example
  const total = subtotal + tax;

  let itemsHtml = state.cart
    .map(
      (item) => `
        <div class="cart-item">
            <div class="cart-item-img">
                <img src="${item.thumbnail}" alt="${item.title}">
            </div>
            <div class="cart-item-info">
                <div class="cart-item-title">${item.title}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
            </div>
            <div class="cart-item-actions">
                <div class="qty-control">
                    <button class="qty-btn dec-btn" data-id="${item.id}">-</button>
                    <span style="font-weight: 600; width: 20px; text-align: center;">${item.quantity}</span>
                    <button class="qty-btn inc-btn" data-id="${item.id}">+</button>
                </div>
                <button class="remove-btn" data-id="${item.id}" title="Remove item">
                    <i class="ph ph-trash"></i>
                </button>
            </div>
        </div>
    `,
    )
    .join("");

  container.innerHTML = `
        <h1 class="page-title">Shopping Cart</h1>
        <div class="cart-layout">
            <div class="cart-items">
                ${itemsHtml}
            </div>
            <div class="bill-summary">
                <h2>Order Summary</h2>
                <div class="summary-row">
                    <span>Subtotal</span>
                    <span>$${subtotal.toFixed(2)}</span>
                </div>
                <div class="summary-row">
                    <span>Estimated Tax (10%)</span>
                    <span>$${tax.toFixed(2)}</span>
                </div>
                <div class="summary-row">
                    <span>Shipping</span>
                    <span>Free</span>
                </div>
                <div class="summary-row total">
                    <span>Total</span>
                    <span>$${total.toFixed(2)}</span>
                </div>
                
                <button class="btn-primary" style="width: 100%; margin-top: 2rem; font-size: 1.125rem;">
                    Proceed to Checkout
                </button>
            </div>
        </div>
    `;

  // Attach event listeners
  const decBtns = container.querySelectorAll(".dec-btn");
  const incBtns = container.querySelectorAll(".inc-btn");
  const removeBtns = container.querySelectorAll(".remove-btn");

  decBtns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const id = parseInt(e.target.dataset.id);
      const item = state.cart.find((i) => i.id === id);
      if (item && item.quantity > 1) {
        updateCartQuantity(id, item.quantity - 1);
        renderCart(container); // Re-render
      }
    });
  });

  incBtns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const id = parseInt(e.target.dataset.id);
      const item = state.cart.find((i) => i.id === id);
      if (item) {
        updateCartQuantity(id, item.quantity + 1);
        renderCart(container); // Re-render
      }
    });
  });

  removeBtns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      // Find closest remove-btn just in case we clicked the icon inside
      const button = e.target.closest(".remove-btn");
      const id = parseInt(button.dataset.id);
      removeFromCart(id);
      renderCart(container); // Re-render
    });
  });
}
