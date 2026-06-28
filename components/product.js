// product.js - Renders the product detail page

import { addToCart } from "../app.js";

export async function renderProduct(container, id) {
  container.innerHTML = `
        <div class="loader-container">
            <div class="spinner"></div>
        </div>
    `;

  try {
    const response = await fetch(`https://dummyjson.com/products/${id}`);
    if (!response.ok) throw new Error("Failed to fetch product details");

    const product = await response.json();

    container.innerHTML = `
            <div class="product-detail-container">
                <div class="product-gallery">
                    <img src="${product.thumbnail}" alt="${product.title}">
                </div>
                <div class="product-meta">
                    <div>
                        <span class="badge">${product.category}</span>
                    </div>
                    <h1>${product.title}</h1>
                    <div class="price-section">$${product.price.toFixed(2)}</div>
                    <p class="product-desc">${product.description}</p>
                    
                    <div style="display: flex; gap: 1rem; align-items: center; margin-top: 1rem;">
                        <button class="btn-primary" id="add-to-cart-btn" style="flex: 1;">
                            <i class="ph ph-shopping-cart-simple"></i>
                            Add to Cart
                        </button>
                        <a href="#/" class="btn-secondary">
                            Back
                        </a>
                    </div>
                    
                    <div style="margin-top: 2rem; border-top: 1px solid var(--border-color); padding-top: 2rem; color: var(--text-secondary);">
                        <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem;">
                            <i class="ph ph-star" style="color: #fbbf24;"></i>
                            <span>${product.rating} / 5 Rating</span>
                        </div>
                        <div style="display: flex; align-items: center; gap: 0.5rem;">
                            <i class="ph ph-package"></i>
                            <span>${product.stock > 0 ? "In Stock (" + product.stock + ")" : "Out of Stock"}</span>
                        </div>
                    </div>
                </div>
            </div>
        `;

    // Attach event listener after rendering
    const addBtn = document.getElementById("add-to-cart-btn");
    if (addBtn) {
      addBtn.addEventListener("click", () => {
        addToCart(product, 1);

        // Visual feedback
        const originalText = addBtn.innerHTML;
        addBtn.innerHTML = '<i class="ph ph-check"></i> Added';
        addBtn.style.backgroundColor = "var(--success-color)";

        setTimeout(() => {
          addBtn.innerHTML = originalText;
          addBtn.style.backgroundColor = "var(--accent-color)";
        }, 2000);
      });
    }
  } catch (error) {
    console.error("Error rendering product:", error);
    container.innerHTML = `
            <div class="empty-state">
                <i class="ph ph-warning-circle"></i>
                <h2>Failed to load product details</h2>
                <a href="#/" class="btn-primary" style="margin-top: 1rem;">Back to Products</a>
            </div>
        `;
  }
}
