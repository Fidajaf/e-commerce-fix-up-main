import { useState } from "react";
import { Link } from "react-router-dom";
import { Heart, ShoppingCart, Eye } from "lucide-react";
import { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import ProductQuickView from "./ProductQuickView";
import { toast } from "sonner";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const { toggleItem, isInWishlist } = useWishlist();
  const [showQuickView, setShowQuickView] = useState(false);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      product,
      quantity: 1,
      size: product.sizes[0],
      color: product.colors[0].name,
    });
    toast.success(`${product.name} added to cart`);
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleItem(product);
    toast.success(
      isInWishlist(product.id)
        ? `${product.name} removed from wishlist`
        : `${product.name} added to wishlist`
    );
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setShowQuickView(true);
  };

  return (
    <>
      <div className="product-card animate-fade-in">
        <Link to={`/product/${product.id}`} className="block">
          <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-muted">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            
            {/* Badges */}
            <div className="absolute top-3 left-3 flex flex-col gap-2">
              {product.isNew && (
                <span className="px-3 py-1 bg-accent text-accent-foreground text-xs font-medium rounded-full">
                  NEW
                </span>
              )}
              {product.originalPrice && (
                <span className="px-3 py-1 bg-destructive text-destructive-foreground text-xs font-medium rounded-full">
                  SALE
                </span>
              )}
            </div>

            {/* Overlay with actions */}
            <div className="product-overlay">
              <div className="flex gap-2">
                <button
                  onClick={handleQuickAdd}
                  className="p-3 bg-background rounded-full hover:bg-accent hover:text-accent-foreground transition-colors"
                  aria-label="Add to cart"
                >
                  <ShoppingCart className="w-5 h-5" />
                </button>
                <button
                  onClick={handleToggleWishlist}
                  className={`p-3 bg-background rounded-full transition-colors ${
                    isInWishlist(product.id)
                      ? "text-destructive hover:bg-destructive hover:text-destructive-foreground"
                      : "hover:bg-accent hover:text-accent-foreground"
                  }`}
                  aria-label="Add to wishlist"
                >
                  <Heart className={`w-5 h-5 ${isInWishlist(product.id) ? "fill-current" : ""}`} />
                </button>
                <button
                  onClick={handleQuickView}
                  className="p-3 bg-background rounded-full hover:bg-accent hover:text-accent-foreground transition-colors"
                  aria-label="Quick view"
                >
                  <Eye className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </Link>

        <div className="mt-4 text-center">
          <Link to={`/product/${product.id}`}>
            <h3 className="font-medium hover:text-accent transition-colors">
              {product.name}
            </h3>
          </Link>
          <div className="mt-1 flex items-center justify-center gap-2">
            <span className="font-semibold">₹{product.price.toFixed(2)}</span>
            {product.originalPrice && (
              <span className="text-muted-foreground line-through text-sm">
                ₹{product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>
        </div>
      </div>

      <ProductQuickView
        product={product}
        isOpen={showQuickView}
        onClose={() => setShowQuickView(false)}
      />
    </>
  );
}
