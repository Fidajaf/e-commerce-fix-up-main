import { Link } from "react-router-dom";

const banners = [
  {
    id: 1,
    title: "Women",
    subtitle: "Spring 2024",
    image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&h=800&fit=crop",
    link: "/shop?category=Women",
  },
  {
    id: 2,
    title: "Men",
    subtitle: "Spring 2024",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=800&fit=crop",
    link: "/shop?category=Men",
  },
  {
    id: 3,
    title: "Accessories",
    subtitle: "New Trend",
    image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=600&h=800&fit=crop",
    link: "/shop?category=Watches",
  },
];

export default function CategoryBanners() {
  return (
    <section className="py-16">
      <div className="container">
        <div className="grid md:grid-cols-3 gap-8">
          {banners.map((banner) => (
            <Link
              key={banner.id}
              to={banner.link}
              className="group relative overflow-hidden rounded-lg aspect-[3/4]"
            >
              <img
                src={banner.image}
                alt={banner.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-background">
                <p className="text-sm opacity-80">{banner.subtitle}</p>
                <h3 className="text-2xl font-display font-bold mb-2">{banner.title}</h3>
                <span className="inline-block border-b border-background/50 pb-1 group-hover:border-background transition-colors">
                  Shop Now
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
