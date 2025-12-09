import { Link } from "react-router-dom";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useCart } from "@/context/CartContext";

export default function Cart() {
  const { state, removeItem, updateQuantity, totalPrice, clearCart } = useCart();

  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="pt-32">
        {/* Page Header */}
        <section className="py-12 bg-muted">
          <div className="container text-center">
            <h1 className="text-4xl font-display font-bold mb-4">Shopping Cart</h1>
            <p className="text-muted-foreground">Home / Shopping Cart</p>
          </div>
        </section>

        <section className="py-16">
          <div className="container">
            {state.items.length === 0 ? (
              <div className="text-center py-16">
                <ShoppingBag className="w-16 h-16 mx-auto text-muted-foreground mb-6" />
                <h2 className="text-2xl font-display font-bold mb-4">Your cart is empty</h2>
                <p className="text-muted-foreground mb-8">
                  Looks like you haven't added any items to your cart yet.
                </p>
                <Link to="/shop" className="btn-shop">
                  Continue Shopping
                </Link>
              </div>
            ) : (
              <div className="grid lg:grid-cols-3 gap-12">
                {/* Cart Items */}
                <div className="lg:col-span-2">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="border-b border-border">
                        <tr className="text-left">
                          <th className="pb-4 font-medium">Product</th>
                          <th className="pb-4 font-medium text-center">Price</th>
                          <th className="pb-4 font-medium text-center">Quantity</th>
                          <th className="pb-4 font-medium text-right">Total</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {state.items.map((item) => (
                          <tr key={`${item.product.id}-${item.size}-${item.color}`}>
                            <td className="py-6">
                              <div className="flex items-center gap-4">
                                <img
                                  src={item.product.image}
                                  alt={item.product.name}
                                  className="w-24 h-24 object-cover rounded-lg"
                                />
                                <div>
                                  <Link
                                    to={`/product/${item.product.id}`}
                                    className="font-medium hover:text-accent transition-colors"
                                  >
                                    {item.product.name}
                                  </Link>
                                  <p className="text-sm text-muted-foreground mt-1">
                                    Size: {item.size} / Color: {item.color}
                                  </p>
                                  <button
                                    onClick={() =>
                                      removeItem(item.product.id, item.size, item.color)
                                    }
                                    className="text-sm text-destructive hover:underline mt-2 flex items-center gap-1"
                                  >
                                    <Trash2 className="w-3 h-3" />
                                    Remove
                                  </button>
                                </div>
                              </div>
                            </td>
                            <td className="py-6 text-center">
                              ₹{item.product.price.toFixed(2)}
                            </td>
                            <td className="py-6">
                              <div className="flex items-center justify-center">
                                <div className="flex items-center border border-border rounded">
                                  <button
                                    onClick={() =>
                                      updateQuantity(
                                        item.product.id,
                                        item.size,
                                        item.color,
                                        item.quantity - 1
                                      )
                                    }
                                    className="p-2 hover:bg-muted transition-colors"
                                    aria-label="Decrease quantity"
                                  >
                                    <Minus className="w-4 h-4" />
                                  </button>
                                  <span className="w-10 text-center">{item.quantity}</span>
                                  <button
                                    onClick={() =>
                                      updateQuantity(
                                        item.product.id,
                                        item.size,
                                        item.color,
                                        item.quantity + 1
                                      )
                                    }
                                    className="p-2 hover:bg-muted transition-colors"
                                    aria-label="Increase quantity"
                                  >
                                    <Plus className="w-4 h-4" />
                                  </button>
                                </div>
                              </div>
                            </td>
                            <td className="py-6 text-right font-medium">
                              ₹{(item.product.price * item.quantity).toFixed(2)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="flex justify-between items-center mt-8 pt-8 border-t border-border">
                    <Link
                      to="/shop"
                      className="text-muted-foreground hover:text-foreground transition-colors"
                    >
                      ← Continue Shopping
                    </Link>
                    <button
                      onClick={clearCart}
                      className="text-destructive hover:underline"
                    >
                      Clear Cart
                    </button>
                  </div>
                </div>

                {/* Cart Summary */}
                <div className="lg:col-span-1">
                  <div className="bg-muted rounded-lg p-6">
                    <h2 className="text-xl font-display font-bold mb-6">Cart Total</h2>
                    
                    <div className="space-y-4 border-b border-border pb-6">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Subtotal</span>
                        <span className="font-medium">₹{totalPrice.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Shipping</span>
                        <span className="font-medium">
                          {totalPrice >= 5000 ? "Free" : "₹500.00"}
                        </span>
                      </div>
                    </div>

                    <div className="flex justify-between py-6 text-lg font-bold">
                      <span>Total</span>
                      <span>
                        ₹{(totalPrice + (totalPrice >= 5000 ? 0 : 500)).toFixed(2)}
                      </span>
                    </div>

                    {totalPrice < 5000 && (
                      <p className="text-sm text-muted-foreground mb-6">
                        Add ₹{(5000 - totalPrice).toFixed(2)} more to get free shipping!
                      </p>
                    )}

                    <Link
                      to="/checkout"
                      className="block w-full py-4 text-center bg-primary text-primary-foreground hover:bg-accent rounded-full transition-colors font-medium"
                    >
                      Proceed to Checkout
                    </Link>

                    {/* Coupon */}
                    <div className="mt-6 pt-6 border-t border-border">
                      <h3 className="font-medium mb-4">Have a coupon?</h3>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="Coupon code"
                          className="flex-1 px-4 py-2 border border-border rounded bg-background focus:outline-none focus:border-accent"
                        />
                        <button className="px-4 py-2 bg-primary text-primary-foreground hover:bg-accent rounded transition-colors">
                          Apply
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
