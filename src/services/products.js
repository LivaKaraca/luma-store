import rawData from "../data/products.json";

const productsData = Array.isArray(rawData.products) ? rawData.products : [];

// Mevcut servisler
export async function fetchAllProducts(limit = 12, skip = 0) {
  const sliced = productsData.slice(skip, skip + limit);
  return { products: sliced, total: productsData.length };
}

export async function fetchProductsByCategory(category, limit = 12, skip = 0) {
  const filtered =
    category === "all"
      ? productsData
      : productsData.filter(p => p.category === category);
  const sliced = filtered.slice(skip, skip + limit);
  return { products: sliced, total: filtered.length };
}

export async function searchProducts(query, limit = 12, skip = 0) {
  const filtered = productsData.filter(p =>
    p.name.toLowerCase().includes(query.toLowerCase())
  );
  const sliced = filtered.slice(skip, skip + limit);
  return { products: sliced, total: filtered.length };
}

export async function fetchCategories() {
  const categories = [...new Set(productsData.map(p => p.category))];
  return ["all", ...categories];
}

// -------------------------
// Ortalama fiyat hesaplama
// -------------------------
export function parsePrice(priceStr) {
  const numberStr = priceStr.replace(/\./g, "").replace(",", ".").replace(" TL", "");
  return parseFloat(numberStr);
}

export function getAveragePriceByCategory(products = productsData) {
  const categoryMap = {};

  products.forEach(product => {
    const price = parsePrice(product.price);

    if (!categoryMap[product.category]) {
      categoryMap[product.category] = { total: 0, count: 0 };
    }

    categoryMap[product.category].total += price;
    categoryMap[product.category].count += 1;
  });

  return Object.keys(categoryMap).map(category => ({
    category,
    averagePrice: categoryMap[category].total / categoryMap[category].count
  }));
}
