const API = "https://dummyjson.com/products";

let allProducts = [];

/* LOAD PRODUCTS */
async function loadProducts() {
  const res = await fetch(API);
  const data = await res.json();

  allProducts = data.products;

  renderProducts(allProducts);
  renderCategories(allProducts);
}

loadProducts();

/* RENDER PRODUCTS */
function renderProducts(products) {
  const container = document.getElementById("products");
  container.innerHTML = "";

  products.forEach(p => {
    const div = document.createElement("div");
    div.classList.add("card");

    div.innerHTML = `
      <img src="${p.thumbnail}" />
      <h4>${p.title}</h4>
      <p>$${p.price}</p>
      <small>⭐ ${p.rating}</small>
    `;

    div.onclick = () => openDetail(p);

    container.appendChild(div);
  });
}

/* CATEGORY LIST */
function renderCategories(products) {
  const categories = [...new Set(products.map(p => p.category))];

  const list = document.getElementById("categoryList");
  list.innerHTML = "";

  categories.forEach(cat => {
    const li = document.createElement("li");
    li.textContent = cat;

    li.onclick = () => {
      const filtered = allProducts.filter(p => p.category === cat);
      renderProducts(filtered);
    };

    list.appendChild(li);
  });
}

/* SEARCH */
document.getElementById("search").addEventListener("input", e => {
  const value = e.target.value.toLowerCase();

  const filtered = allProducts.filter(p =>
    p.title.toLowerCase().includes(value)
  );

  renderProducts(filtered);
});

/* DETAIL MODAL */
function openDetail(product) {
  document.getElementById("modal").classList.remove("hidden");

  document.getElementById("detail").innerHTML = `
    <img src="${product.thumbnail}" style="width:100%">
    <h2>${product.title}</h2>
    <p>${product.description}</p>
    <h3>$${product.price}</h3>
    <p>⭐ ${product.rating}</p>
  `;
}

document.getElementById("closeBtn").onclick = () => {
  document.getElementById("modal").classList.add("hidden");
};