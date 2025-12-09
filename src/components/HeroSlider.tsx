import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    id: 1,
    subtitle: "Women Collection 2024",
    title: "NEW SEASON",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1920&h=1080&fit=crop",
    link: "/shop?category=Women",
  },
  {
    id: 2,
    subtitle: "Men New-Season",
    title: "JACKETS & COATS",
    image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=1920&h=1080&fit=crop",
    link: "/shop?category=Men",
  },
  {
    id: 3,
    subtitle: "Men Collection 2024",
    title: "NEW ARRIVALS",
    image: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1920&h=1080&fit=crop",
    link: "/shop",
  },
];

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const goToSlide = (index: number) => setCurrentSlide(index);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);

  return (
    <section className="relative h-screen min-h-[600px] overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            <div className="absolute inset-0 bg-foreground/20" />
          </div>
          
          <div className="relative h-full container flex items-center">
            <div className={`max-w-xl transition-all duration-700 ${
              index === currentSlide ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}>
              <p className="text-foreground/80 text-lg mb-2 animate-slide-up" style={{ animationDelay: "0.2s" }}>
                {slide.subtitle}
              </p>
              <h1 className="text-5xl md:text-7xl font-display font-bold text-foreground mb-8 animate-slide-up" style={{ animationDelay: "0.4s" }}>
                {slide.title}
              </h1>
              <Link
                to={slide.link}
                className="btn-shop animate-slide-up"
                style={{ animationDelay: "0.6s" }}
              >
                SHOP NOW
              </Link>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-background/80 hover:bg-background rounded-full transition-colors"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-background/80 hover:bg-background rounded-full transition-colors"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentSlide ? "bg-accent w-8" : "bg-background/50 hover:bg-background"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
