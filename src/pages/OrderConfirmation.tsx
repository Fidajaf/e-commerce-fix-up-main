import { Link } from "react-router-dom";
import { CheckCircle } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function OrderConfirmation() {
  const orderNumber = `ORD-${Date.now().toString().slice(-8)}`;

  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="pt-32">
        <section className="py-16">
          <div className="container max-w-2xl text-center">
            <div className="bg-muted rounded-lg p-12">
              <CheckCircle className="w-20 h-20 mx-auto text-coza-success mb-6" />
              <h1 className="text-3xl font-display font-bold mb-4">
                Thank You for Your Order!
              </h1>
              <p className="text-muted-foreground mb-6">
                Your order has been placed successfully. We'll send you an email
                confirmation shortly.
              </p>
              <p className="text-lg font-medium mb-8">
                Order Number: <span className="text-accent">{orderNumber}</span>
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/shop"
                  className="btn-shop"
                >
                  Continue Shopping
                </Link>
                <Link
                  to="/"
                  className="px-8 py-3 border border-foreground text-foreground hover:bg-foreground hover:text-background rounded-full transition-colors"
                >
                  Back to Home
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
