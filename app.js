// app.js - Main Application Logic

import { renderListing } from "./components/listing.js";
import { renderProduct } from "./components/product.js";
import { renderCart } from "./components/cart.js";

// Global State
export const state = {
  cart: JSON.parse(localStorage.getItem("cart")) || [],
};

// Save cart to localStorage
export function saveCart() {
  localStorage.setItem("cart", JSON.stringify(state.cart));
  updateCartBadge();
}

// Add to Cart
export function addToCart(product, quantity = 1) {
  const existing = state.cart.find((item) => item.id === product.id);
  if (existing) {
    existing.quantity += quantity;
  } else {
    state.cart.push({ ...product, quantity });
  }
  saveCart();
}

// Update Cart Quantity
export function updateCartQuantity(productId, quantity) {
  const item = state.cart.find((item) => item.id === productId);
  if (item) {
    item.quantity = Math.max(1, quantity);
    saveCart();
  }
}

// Remove from Cart
export function removeFromCart(productId) {
  state.cart = state.cart.filter((item) => item.id !== productId);
  saveCart();
}

// Update Cart Badge in Header
function updateCartBadge() {
  const badge = document.getElementById("cart-badge");
  if (badge) {
    const totalItems = state.cart.reduce((sum, item) => sum + item.quantity, 0);
    badge.textContent = totalItems;
    // Simple scale animation on change
    badge.style.transform = "scale(1.2)";
    setTimeout(() => (badge.style.transform = "scale(1)"), 200);
  }
}

// Simple Hash Router
const appRoot = document.getElementById("app-root");

function showLoader() {
  appRoot.innerHTML = `
        <div class="loader-container">
            <div class="spinner"></div>
        </div>
    `;
}

async function router() {
  const hash = window.location.hash || "#/";

  showLoader();

  try {
    if (hash === "#/") {
      await renderListing(appRoot);
    } else if (hash.startsWith("#/product/")) {
      const id = hash.split("/")[2];
      await renderProduct(appRoot, id);
    } else if (hash === "#/cart") {
      await renderCart(appRoot);
    } else {
      appRoot.innerHTML = `
                <div class="empty-state">
                    <i class="ph ph-warning-circle"></i>
                    <h2>Page Not Found</h2>
                    <p style="margin: 1rem 0;">The page you are looking for does not exist.</p>
                    <a href="#/" class="btn-primary">Return Home</a>
                </div>
            `;
    }
  } catch (error) {
    console.error("Routing error:", error);
    appRoot.innerHTML = `
            <div class="empty-state">
                <i class="ph ph-bug"></i>
                <h2>Something went wrong</h2>
                <p style="margin: 1rem 0;">Failed to load the page.</p>
                <a href="#/" class="btn-primary">Return Home</a>
            </div>
        `;
  }
}

// Initialization
window.addEventListener("hashchange", router);
window.addEventListener("DOMContentLoaded", () => {
  updateCartBadge();
  router();
});
