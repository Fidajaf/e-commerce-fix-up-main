import { useState, useMemo } from "react";
import { Filter, SlidersHorizontal } from "lucide-react";
import { products, categories } from "@/data/products";
import ProductCard from "./ProductCard";

interface ProductGridProps {
  initialCategory?: string;
  showFilters?: boolean;
  limit?: number;
}

export default function ProductGrid({ 
  initialCategory = "All Products", 
  showFilters = true,
  limit
}: ProductGridProps) {
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [sortBy, setSortBy] = useState("default");
  const [showFilterPanel, setShowFilterPanel] = useState(false);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 15000]);

  const filteredProducts = useMemo(() => {
    let filtered = activeCategory === "All Products"
      ? products
      : products.filter((p) => p.category === activeCategory);

    // Price filter
    filtered = filtered.filter(
      (p) => p.price >= priceRange[0] && p.price <= priceRange[1]
    );

    // Sorting
    switch (sortBy) {
      case "price-low":
        filtered = [...filtered].sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        filtered = [...filtered].sort((a, b) => b.price - a.price);
        break;
      case "name":
        filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "rating":
        filtered = [...filtered].sort((a, b) => b.rating - a.rating);
        break;
    }

    if (limit) {
      filtered = filtered.slice(0, limit);
    }

    return filtered;
  }, [activeCategory, sortBy, priceRange, limit]);

  return (
    <section className="py-16">
      <div className="container">
        {showFilters && (
          <>
            {/* Category tabs */}
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`category-badge ${
                    activeCategory === category ? "category-badge-active" : ""
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Filter controls */}
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-border">
              <button
                onClick={() => setShowFilterPanel(!showFilterPanel)}
                className="flex items-center gap-2 text-sm hover:text-accent transition-colors"
              >
                <Filter className="w-4 h-4" />
                Filter
              </button>

              <div className="flex items-center gap-4">
                <span className="text-sm text-muted-foreground">
                  {filteredProducts.length} product{filteredProducts.length !== 1 ? "s" : ""}
                </span>
                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4 text-muted-foreground" />
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="text-sm bg-transparent border-none focus:outline-none cursor-pointer"
                  >
                    <option value="default">Default</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="name">Name: A-Z</option>
                    <option value="rating">Best Rating</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Filter panel */}
            {showFilterPanel && (
              <div className="mb-8 p-6 bg-muted rounded-lg animate-fade-in">
                <h3 className="font-medium mb-4">Price Range</h3>
                <div className="flex items-center gap-4">
                  <input
                    type="number"
                    value={priceRange[0]}
                    onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                    className="w-24 px-3 py-2 border border-border rounded bg-background"
                    placeholder="Min"
                  />
                  <span className="text-muted-foreground">-</span>
                  <input
                    type="number"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                    className="w-24 px-3 py-2 border border-border rounded bg-background"
                    placeholder="Max"
                  />
                  <button
                    onClick={() => setPriceRange([0, 15000])}
                    className="text-sm text-muted-foreground hover:text-accent"
                  >
                    Reset
                  </button>
                </div>
              </div>
            )}
          </>
        )}

        {/* Product grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No products found matching your criteria.</p>
          </div>
        )}
      </div>
    </section>
  );
}
