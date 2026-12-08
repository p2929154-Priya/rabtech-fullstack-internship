// Task-05: REST API Client

const API_URL = "https://fakestoreapi.com/products";

// Fetch products from public REST API
async function fetchProducts() {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error("Failed to fetch products from API");
    }

    const products = await response.json();

    // Cache products in localStorage
    localStorage.setItem("productsCache", JSON.stringify(products));

    return products;
  } catch (error) {
    console.error("API Error:", error);

    // Use cached data if available
    const cachedProducts = localStorage.getItem("productsCache");

    if (cachedProducts) {
      return JSON.parse(cachedProducts);
    }

    throw error;
  }
}
Add async REST API client with localStorage caching
