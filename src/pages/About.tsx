import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function About() {
  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="pt-32">
        {/* Page Header */}
        <section className="py-12 bg-muted">
          <div className="container text-center">
            <h1 className="text-4xl font-display font-bold mb-4">About Us</h1>
            <p className="text-muted-foreground">Home / About</p>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-16">
          <div className="container">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-display font-bold mb-6">Our Story</h2>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  Founded in 2024, CozaStore began with a simple mission: to bring
                  high-quality, affordable fashion to everyone. What started as a
                  small online boutique has grown into a beloved destination for
                  fashion enthusiasts around India.
                </p>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  We believe that great style shouldn't come with a hefty price tag.
                  That's why we carefully curate our collection to offer the latest
                  trends at prices that won't break the bank.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Our team of dedicated fashion experts scours the globe to find
                  unique pieces that combine quality, style, and value. From casual
                  everyday wear to statement pieces for special occasions, we have
                  something for everyone.
                </p>
              </div>
              <div>
                <img
                  src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop"
                  alt="Our store"
                  className="w-full rounded-lg shadow-lg"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-16 bg-muted">
          <div className="container">
            <h2 className="text-3xl font-display font-bold text-center mb-12">Our Values</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center p-8 bg-background rounded-lg">
                <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center rounded-full bg-accent/10 text-accent">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="font-display font-bold text-lg mb-2">Quality First</h3>
                <p className="text-muted-foreground text-sm">
                  We never compromise on quality. Every product is carefully inspected
                  to meet our high standards.
                </p>
              </div>
              <div className="text-center p-8 bg-background rounded-lg">
                <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center rounded-full bg-accent/10 text-accent">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="font-display font-bold text-lg mb-2">Sustainability</h3>
                <p className="text-muted-foreground text-sm">
                  We're committed to reducing our environmental impact through
                  sustainable practices.
                </p>
              </div>
              <div className="text-center p-8 bg-background rounded-lg">
                <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center rounded-full bg-accent/10 text-accent">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <h3 className="font-display font-bold text-lg mb-2">Customer Love</h3>
                <p className="text-muted-foreground text-sm">
                  Your satisfaction is our priority. We go above and beyond to
                  ensure you have a great experience.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-16">
          <div className="container">
            <h2 className="text-3xl font-display font-bold text-center mb-12">Meet Our Team</h2>
            <div className="grid md:grid-cols-4 gap-8">
              {[
                { name: "Sarah Johnson", role: "Founder & CEO", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop" },
                { name: "Michael Chen", role: "Creative Director", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop" },
                { name: "Emily Davis", role: "Head of Design", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop" },
                { name: "David Wilson", role: "Operations Manager", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop" },
              ].map((member, index) => (
                <div key={index} className="text-center">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-32 h-32 mx-auto rounded-full object-cover mb-4"
                  />
                  <h3 className="font-display font-bold">{member.name}</h3>
                  <p className="text-muted-foreground text-sm">{member.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
