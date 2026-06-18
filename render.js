// PRODUCT GRID
export function renderProducts(products, container) {
  container.innerHTML = "";

  if (!products.length) {
    container.innerHTML = `<p>No products found 😢</p>`;
    return;
  }

  products.forEach(p => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${p.thumbnail}" />
      <h3>${p.title}</h3>
      <p>$${p.price}</p>
      <button data-id="${p.id}">View Details</button>
    `;

    container.appendChild(card);
  });
}

// DETAIL VIEW
export function renderProductDetail(product, container) {
  container.innerHTML = `
    <div class="detail">
      <img src="${product.thumbnail}" />
      <h2>${product.title}</h2>
      <p>${product.description}</p>
      <h3>$${product.price}</h3>
      <button id="backBtn">⬅ Back</button>
    </div>
  `;
}