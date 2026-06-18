import { fetchProducts } from "./api.js";
import { renderProducts } from "./render.js";

const app = document.getElementById("app");
const searchInput = document.getElementById("search");
const status = document.getElementById("status");

let allProducts = [];

// load products
async function init() {
  status.textContent = "Loading products...";

  allProducts = await fetchProducts();

  status.textContent = "";
  renderProducts(allProducts, app);
}

init();

// search functionality
searchInput.addEventListener("input", (e) => {
  const value = e.target.value.toLowerCase();

  const filtered = allProducts.filter(product =>
    product.title.toLowerCase().includes(value)
  );

  renderProducts(filtered, app);
});