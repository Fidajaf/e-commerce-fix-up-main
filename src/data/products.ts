export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  images: string[];
  category: string;
  description: string;
  sizes: string[];
  colors: { name: string; hex: string }[];
  isNew?: boolean;
  isFeatured?: boolean;
  rating: number;
  reviews: number;
  inStock: boolean;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Esprit Ruffle Shirt",
    price: 1399,
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1598554747436-c9293d6a588f?w=600&h=800&fit=crop"
    ],
    category: "Women",
    description: "Elegant ruffle shirt perfect for both casual and formal occasions. Made from premium cotton blend fabric for ultimate comfort.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "White", hex: "#ffffff" },
      { name: "Pink", hex: "#ffc0cb" },
      { name: "Blue", hex: "#add8e6" }
    ],
    isNew: true,
    rating: 4.5,
    reviews: 128,
    inStock: true
  },
  {
    id: 2,
    name: "Herschel Supply Co.",
    price: 2999,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1547949003-9792a18a2601?w=600&h=800&fit=crop"
    ],
    category: "Bag",
    description: "Classic backpack with modern functionality. Features multiple compartments and durable water-resistant fabric.",
    sizes: ["One Size"],
    colors: [
      { name: "Black", hex: "#000000" },
      { name: "Navy", hex: "#000080" },
      { name: "Tan", hex: "#d2b48c" }
    ],
    rating: 4.8,
    reviews: 256,
    inStock: true
  },
  {
    id: 3,
    name: "Only Check Trouser",
    price: 2149,
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&h=800&fit=crop"
    ],
    category: "Women",
    description: "Stylish check pattern trousers with a comfortable fit. Perfect for office or casual wear.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Gray", hex: "#808080" },
      { name: "Brown", hex: "#8b4513" }
    ],
    rating: 4.2,
    reviews: 89,
    inStock: true
  },
  {
    id: 4,
    name: "Classic Trench Coat",
    price: 6249,
    originalPrice: 7899,
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1548624313-0396c75e4b1a?w=600&h=800&fit=crop"
    ],
    category: "Women",
    description: "Timeless trench coat in classic beige. Water-resistant fabric with elegant belt detail.",
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Beige", hex: "#f5f5dc" },
      { name: "Black", hex: "#000000" }
    ],
    isFeatured: true,
    rating: 4.9,
    reviews: 342,
    inStock: true
  },
  {
    id: 5,
    name: "Front Pocket Jumper",
    price: 2899,
    image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1578587018452-892bacefd3f2?w=600&h=800&fit=crop"
    ],
    category: "Men",
    description: "Cozy jumper with front pocket detail. Made from soft wool blend for warmth and comfort.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Gray", hex: "#808080" },
      { name: "Navy", hex: "#000080" },
      { name: "Burgundy", hex: "#800020" }
    ],
    isNew: true,
    rating: 4.4,
    reviews: 167,
    inStock: true
  },
  {
    id: 6,
    name: "Vintage Leather Watch",
    price: 7749,
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=600&h=800&fit=crop"
    ],
    category: "Watches",
    description: "Elegant vintage-style watch with genuine leather strap. Japanese quartz movement for precision.",
    sizes: ["One Size"],
    colors: [
      { name: "Brown", hex: "#8b4513" },
      { name: "Black", hex: "#000000" }
    ],
    isFeatured: true,
    rating: 4.7,
    reviews: 523,
    inStock: true
  },
  {
    id: 7,
    name: "Converse All Star Hi",
    price: 3249,
    image: "https://images.unsplash.com/photo-1607522370275-f14206abe5d3?w=600&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1607522370275-f14206abe5d3?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=600&h=800&fit=crop"
    ],
    category: "Shoes",
    description: "Iconic high-top sneakers that never go out of style. Canvas upper with rubber sole.",
    sizes: ["36", "37", "38", "39", "40", "41", "42", "43", "44"],
    colors: [
      { name: "White", hex: "#ffffff" },
      { name: "Black", hex: "#000000" },
      { name: "Red", hex: "#ff0000" }
    ],
    rating: 4.6,
    reviews: 892,
    inStock: true
  },
  {
    id: 8,
    name: "Denim Jacket",
    price: 4199,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1543076447-215ad9ba6923?w=600&h=800&fit=crop"
    ],
    category: "Men",
    description: "Classic denim jacket with vintage wash. Perfect layering piece for any season.",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Blue", hex: "#4169e1" },
      { name: "Black", hex: "#000000" }
    ],
    isNew: true,
    rating: 4.3,
    reviews: 234,
    inStock: true
  },
  {
    id: 9,
    name: "Mini Leather Bag",
    price: 4599,
    originalPrice: 5799,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600&h=800&fit=crop"
    ],
    category: "Bag",
    description: "Compact leather crossbody bag with adjustable strap. Perfect for everyday essentials.",
    sizes: ["One Size"],
    colors: [
      { name: "Tan", hex: "#d2b48c" },
      { name: "Black", hex: "#000000" },
      { name: "Red", hex: "#dc143c" }
    ],
    rating: 4.5,
    reviews: 178,
    inStock: true
  },
  {
    id: 10,
    name: "Linen Summer Dress",
    price: 3749,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=600&h=800&fit=crop"
    ],
    category: "Women",
    description: "Breathable linen dress perfect for warm weather. Relaxed fit with side pockets.",
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "White", hex: "#ffffff" },
      { name: "Beige", hex: "#f5f5dc" },
      { name: "Navy", hex: "#000080" }
    ],
    isFeatured: true,
    rating: 4.8,
    reviews: 445,
    inStock: true
  },
  {
    id: 11,
    name: "Minimalist Watch",
    price: 5399,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1434056886845-dbd39c1cc727?w=600&h=800&fit=crop"
    ],
    category: "Watches",
    description: "Sleek minimalist watch with mesh strap. Water-resistant up to 30m.",
    sizes: ["One Size"],
    colors: [
      { name: "Silver", hex: "#c0c0c0" },
      { name: "Gold", hex: "#ffd700" },
      { name: "Rose Gold", hex: "#b76e79" }
    ],
    rating: 4.6,
    reviews: 312,
    inStock: true
  },
  {
    id: 12,
    name: "Running Sneakers",
    price: 7099,
    originalPrice: 9149,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&h=800&fit=crop"
    ],
    category: "Shoes",
    description: "Lightweight running shoes with responsive cushioning. Breathable mesh upper.",
    sizes: ["36", "37", "38", "39", "40", "41", "42", "43", "44", "45"],
    colors: [
      { name: "Red", hex: "#ff0000" },
      { name: "Black", hex: "#000000" },
      { name: "White", hex: "#ffffff" }
    ],
    isNew: true,
    rating: 4.7,
    reviews: 678,
    inStock: true
  }
];

export const categories = ["All Products", "Women", "Men", "Bag", "Shoes", "Watches"];

export const getProductById = (id: number): Product | undefined => {
  return products.find(p => p.id === id);
};

export const getProductsByCategory = (category: string): Product[] => {
  if (category === "All Products") return products;
  return products.filter(p => p.category === category);
};
