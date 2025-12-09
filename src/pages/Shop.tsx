import { useSearchParams } from "react-router-dom";
import Header from "@/components/Header";
import ProductGrid from "@/components/ProductGrid";
import Footer from "@/components/Footer";

export default function Shop() {
  const [searchParams] = useSearchParams();
  const category = searchParams.get("category") || "All Products";

  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="pt-32">
        {/* Page Header */}
        <section className="py-12 bg-muted">
          <div className="container text-center">
            <h1 className="text-4xl font-display font-bold mb-4">Shop</h1>
            <p className="text-muted-foreground">
              Home / Shop {category !== "All Products" && `/ ${category}`}
            </p>
          </div>
        </section>

        <ProductGrid initialCategory={category} />
      </main>

      <Footer />
    </div>
  );
}
