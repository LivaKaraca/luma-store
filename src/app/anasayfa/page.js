"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import CategoryFilter from "@/components/CategoryFilter";
import ProductCard from "@/components/ProductCard";
import CartModal from "@/components/CartModal";
import SearchInput from "@/components/SearchInput";
import PriceFilter from "@/components/PriceFilter";
import productsData from "@/data/products.json";

const mainCategories = [
  "Oturma Odası","Yemek Odası","Yatak Odası","Genç ve Bebek","Ev Tekstili",
  "Halı","Aydınlatma","Dolap & Antre","Mutfak","Bahçe Mobilyası",
  "Dekorasyon","Storish DEPPO","Düğün Paketleri"
];

export default function AnasayfaPage() {
  const router = useRouter();
  const [darkMode, setDarkMode] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState(null);
  const [page, setPage] = useState(1);
  const [cartItems, setCartItems] = useState([]);
  const [favoriteItems, setFavoriteItems] = useState([]);
  const [isShoppingMode, setIsShoppingMode] = useState(false);
  const [activeTab, setActiveTab] = useState("all");
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [priceRange, setPriceRange] = useState({ min: 0, max: Infinity });
  const [sortOrder, setSortOrder] = useState(""); // "asc" veya "desc"

  const limit = 12;

  // Filtreleme
  const filteredProducts = productsData.products.filter((p) => {
    const matchesCategory = category
      ? mainCategories.includes(category)
        ? p.category.startsWith(category)
        : p.category === category
      : true;

    const priceNumber = Number(
      p.price.replace(/\./g, "").replace(/,/g, ".").replace(" TL", "")
    );
    const matchesPrice = priceNumber >= priceRange.min && priceNumber <= priceRange.max;
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSearch && matchesPrice;
  });

  // Sıralama
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    const priceA = Number(a.price.replace(/\./g, "").replace(/,/g, ".").replace(" TL", ""));
    const priceB = Number(b.price.replace(/\./g, "").replace(/,/g, ".").replace(" TL", ""));
    if (sortOrder === "asc") return priceA - priceB;
    if (sortOrder === "desc") return priceB - priceA;
    return 0;
  });

  const total = sortedProducts.length;
  const totalPages = Math.ceil(total / limit);
  const paginatedProducts = sortedProducts.slice((page - 1) * limit, page * limit);

  // Sepete ekleme / çıkarma
  const handleProductClick = (product) => {
    if (cartItems.find((item) => item.name === product.name)) {
      setCartItems(cartItems.filter((item) => item.name !== product.name));
    } else {
      setCartItems([...cartItems, product]);
    }
  };

  // Favori ekleme / çıkarma
  const handleFavoriteClick = (product) => {
    if (favoriteItems.find((item) => item.name === product.name)) {
      setFavoriteItems(favoriteItems.filter((item) => item.name !== product.name));
    } else {
      setFavoriteItems([...favoriteItems, product]);
    }
  };

  const handleRemoveFromCart = (productName) => {
    setCartItems(cartItems.filter((item) => item.name !== productName));
  };

  const handleCheckout = () => {
    alert("Sepetiniz onaylandı!");
    setCartItems([]);
    setActiveTab("all");
    setIsCartOpen(false);
  };

  let displayedProducts;
  if (activeTab === "all") displayedProducts = paginatedProducts;
  else if (activeTab === "favorites") displayedProducts = favoriteItems;

  return (
    <div className="flex-1 p-4">
      {/* Alışveriş Modu ve Sepet */}
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setIsShoppingMode(!isShoppingMode)}
          className="shop-button relative group px-4 py-2 rounded-lg text-white overflow-hidden font-medium"
        >
          <span className="relative z-10">
            {isShoppingMode ? "Modu Kapat" : "Alışveriş Modu"}
          </span>
          <span className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#0ce39a] via-[#69007f] to-[#fc0987] blur-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"></span>
          <span className="absolute inset-0 rounded-lg bg-black/30 transition-opacity duration-300 group-hover:opacity-0"></span>
        </button>

        {/* Sepet Butonu */}
        <button
          onClick={() => setIsCartOpen(true)}
          className="px-4 py-2 text-white rounded"
          style={{ background: "#57425d" }}
        >
          Sepet ({cartItems.length})
        </button>
      </div>

      {/* Sekmeler */}
      <div className="flex border-b border-gray-700 mb-4">
        <button
          onClick={() => setActiveTab("all")}
          className={`px-4 py-2 -mb-px border-b-2 transition-colors ${
            activeTab === "all"
              ? "text-[#4E3672] border-[#d7b6e1]"
              : "border-transparent text-gray-400 hover:text-[#57425d]"
          }`}
        >
          Tüm Ürünler
        </button>
        <button
          onClick={() => setActiveTab("favorites")}
          className={`px-4 py-2 -mb-px border-b-2 transition-colors ${
            activeTab === "favorites"
              ? "text-[#4E3672] border-[#d7b6e1]"
              : "border-transparent text-gray-400 hover:text-[#57425d]"
          }`}
        >
          Favoriler
        </button>
      </div>

      {activeTab === "all" && (
        <>
          <SearchInput
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            sortOrder={sortOrder}
            setSortOrder={setSortOrder}
          />
          <CategoryFilter onSelect={(cat) => { setCategory(cat); setPage(1); }} />
          <PriceFilter onChange={(range) => setPriceRange(range)} />
        </>
      )}

      {activeTab !== "cart" && displayedProducts.length === 0 && (
        <p className="text-gray-700 mt-4">Ürün bulunamadı.</p>
      )}

      {activeTab !== "cart" && displayedProducts.length > 0 && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-4">
            {displayedProducts.map((product, index) => (
              <ProductCard
                key={`${product.name}-${index}`}
                product={product}
                isShoppingMode={isShoppingMode}
                onProductClick={handleProductClick}
                isSelected={cartItems.find((item) => item.name === product.name)}
                onFavoriteClick={handleFavoriteClick}
                isFavorite={favoriteItems.find((item) => item.name === product.name)}
              />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="flex justify-between mt-4 w-full">
              <button
                onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
                disabled={page === 1}
                className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50"
              >
                Önceki
              </button>
              <span>Sayfa {page} / {totalPages}</span>
              <button
                onClick={() => setPage((prev) => Math.min(prev + 1, totalPages))}
                disabled={page === totalPages}
                className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50"
              >
                Sonraki
              </button>
            </div>
          )}
        </>
      )}

      {/* Sepet Modal */}
      <CartModal
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onRemove={handleRemoveFromCart}
        onCheckout={handleCheckout}
        darkMode={darkMode}
      />
    </div>
  );
}
