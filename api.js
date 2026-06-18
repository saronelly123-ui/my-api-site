const BASE_URL = "https://dummyjson.com/products";

export async function fetchProducts() {
  try {
    const response = await fetch(BASE_URL);

    if (!response.ok) {
      throw new Error("Failed to fetch products");
    }

    const data = await response.json();
    return data.products; // dummyjson ibika products muri .products
  } catch (error) {
    console.error("API Error:", error);
    return [];
  }
}