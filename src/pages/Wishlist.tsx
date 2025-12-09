import { Link } from "react-router-dom";
import { Heart, ShoppingCart, Trash2 } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";

export default function Wishlist() {
  const { state, removeItem } = useWishlist();
  const { addItem } = useCart();

  const handleAddToCart = (product: typeof state.items[0]) => {
    addItem({
      product,
      quantity: 1,
      size: product.sizes[0],
      color: product.colors[0].name,
    });
    toast.success(`${product.name} added to cart`);
  };

  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="pt-32">
        {/* Page Header */}
        <section className="py-12 bg-muted">
          <div className="container text-center">
            <h1 className="text-4xl font-display font-bold mb-4">My Wishlist</h1>
            <p className="text-muted-foreground">Home / Wishlist</p>
          </div>
        </section>

        <section className="py-16">
          <div className="container">
            {state.items.length === 0 ? (
              <div className="text-center py-16">
                <Heart className="w-16 h-16 mx-auto text-muted-foreground mb-6" />
                <h2 className="text-2xl font-display font-bold mb-4">Your wishlist is empty</h2>
                <p className="text-muted-foreground mb-8">
                  Save items you love by clicking the heart icon on products.
                </p>
                <Link to="/shop" className="btn-shop">
                  Start Shopping
                </Link>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {state.items.map((product) => (
                  <div key={product.id} className="group">
                    <Link to={`/product/${product.id}`} className="block">
                      <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-muted">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            removeItem(product.id);
                            toast.success(`${product.name} removed from wishlist`);
                          }}
                          className="absolute top-3 right-3 p-2 bg-background rounded-full text-destructive hover:bg-destructive hover:text-destructive-foreground transition-colors"
                          aria-label="Remove from wishlist"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </Link>
                    <div className="mt-4">
                      <Link to={`/product/${product.id}`}>
                        <h3 className="font-medium hover:text-accent transition-colors">
                          {product.name}
                        </h3>
                      </Link>
                      <div className="flex items-center justify-between mt-2">
                        <span className="font-semibold">₹{product.price.toFixed(2)}</span>
                        <button
                          onClick={() => handleAddToCart(product)}
                          className="p-2 bg-primary text-primary-foreground rounded-full hover:bg-accent transition-colors"
                          aria-label="Add to cart"
                        >
                          <ShoppingCart className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
