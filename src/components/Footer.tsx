import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter, Youtube, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container py-16">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Categories */}
          <div>
            <h3 className="font-display font-bold text-lg mb-6">Categories</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/shop?category=Women" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  Women
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Men" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  Men
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Shoes" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  Shoes
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Watches" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  Watches
                </Link>
              </li>
            </ul>
          </div>

          {/* Help */}
          <div>
            <h3 className="font-display font-bold text-lg mb-6">Help</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/help" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  Track Order
                </Link>
              </li>
              <li>
                <Link to="/help" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  Returns
                </Link>
              </li>
              <li>
                <Link to="/help" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  Shipping
                </Link>
              </li>
              <li>
                <Link to="/help" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display font-bold text-lg mb-6">Contact</h3>
            <ul className="space-y-3 text-primary-foreground/70">
              <li>Address: G269, 11th Cross Rd, Panampilly Nagar, Ernakulam, Kerala 682036, India</li>
              <li>Phone: +91 7994147534</li>
              <li>Email: official@cozastore.com</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-display font-bold text-lg mb-6">Newsletter</h3>
            <p className="text-primary-foreground/70 mb-4">
              Get updates on new arrivals and exclusive offers.
            </p>
            <form className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-2 bg-primary-foreground/10 border border-primary-foreground/20 rounded-l-full text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:border-primary-foreground/50"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-accent text-accent-foreground rounded-r-full hover:bg-accent/80 transition-colors"
              >
                <Mail className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-primary-foreground/20 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-primary-foreground/70 text-sm">
            © {new Date().getFullYear()} CozaStore. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="#" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="#" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
              <Youtube className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
