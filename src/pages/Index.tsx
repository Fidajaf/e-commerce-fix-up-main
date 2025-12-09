import Header from "@/components/Header";
import HeroSlider from "@/components/HeroSlider";
import CategoryBanners from "@/components/CategoryBanners";
import ProductGrid from "@/components/ProductGrid";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      
      <main>
        <HeroSlider />
        <CategoryBanners />
        
        {/* Product Overview Section */}
        <section className="py-16">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
                Product Overview
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Discover our curated collection of premium fashion items
              </p>
            </div>
          </div>
        </section>
        
        <ProductGrid limit={8} />

        {/* Features Section */}
        <section className="py-16 bg-muted">
          <div className="container">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div className="p-6">
                <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center rounded-full bg-background">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                  </svg>
                </div>
                <h3 className="font-display font-bold text-lg mb-2">Free Delivery</h3>
                <p className="text-muted-foreground text-sm">
                  Free shipping on all orders over ₹5,000
                </p>
              </div>
              <div className="p-6">
                <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center rounded-full bg-background">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                </div>
                <h3 className="font-display font-bold text-lg mb-2">90 Days Return</h3>
                <p className="text-muted-foreground text-sm">
                  If goods have problems, easy 90 day returns
                </p>
              </div>
              <div className="p-6">
                <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center rounded-full bg-background">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <h3 className="font-display font-bold text-lg mb-2">Secure Payment</h3>
                <p className="text-muted-foreground text-sm">
                  100% secure payment methods
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
