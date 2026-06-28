// listing.js - Renders the product listing page

export async function renderListing(container) {
  container.innerHTML = `
        <div class="loader-container">
            <div class="spinner"></div>
        </div>
    `;

  try {
    const response = await fetch("https://dummyjson.com/products?limit=194");
    if (!response.ok) throw new Error("Failed to fetch products");

    const data = await response.json();
    const products = data.products;

    let html = `
            <h1 class="page-title">Featured Products</h1>
            <div class="product-grid">
        `;

    products.forEach((product) => {
      html += `
                <div class="product-card" onclick="window.location.hash='#/product/${product.id}'">
                    <div class="product-img-container">
                        <img src="${product.thumbnail}" alt="${product.title}" loading="lazy">
                    </div>
                    <div class="product-info">
                        <div class="product-brand">${product.brand || product.category}</div>
                        <div class="product-title">${product.title}</div>
                        <div class="product-price">$${product.price.toFixed(2)}</div>
                    </div>
                </div>
            `;
    });

    html += `</div>`;
    container.innerHTML = html;
  } catch (error) {
    console.error("Error rendering listing:", error);
    container.innerHTML = `
            <div class="empty-state">
                <i class="ph ph-warning-circle"></i>
                <h2>Failed to load products</h2>
                <p style="margin: 1rem 0;">Please try again later.</p>
                <button class="btn-primary" onclick="window.location.reload()">Retry</button>
            </div>
        `;
  }
}
