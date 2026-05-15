export type Product = {
  id: string;
  slug: string;
  title: string;
  image: string;
  price: string;
  oldPrice: string;
  discount: string;
  category: string;
  description?: string;
  rating: number;
  affiliateUrl: string;
  tag?: string;
  specs?: {
    display?: string;
    processor?: string;
    camera?: string;
    battery?: string;
    os?: string;
  };
};

export const products: Product[] = [
  {
    id: "1",
    slug: "samsung-galaxy-s26-ultra",
    title: "Samsung Galaxy S26 Ultra",
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?q=80&w=1000&auto=format&fit=crop",
    price: "₹1,24,999",
    oldPrice: "₹1,49,999",
    discount: "16% OFF",
    category: "Smartphones",
    rating: 4.9,
    affiliateUrl: "https://www.amazon.in/shop/its_imran_notty1",
    tag: "High-Fidelity Pick",
    specs: {
      display: "6.8\" Dynamic AMOLED 2X, 144Hz",
      processor: "Snapdragon 8 Gen 5",
      camera: "200MP + 50MP + 12MP + 10MP",
      battery: "5000mAh, 45W charging",
      os: "Android 16, One UI 8"
    }
  },
  {
    id: "2",
    slug: "iphone-17-pro-max",
    title: "iPhone 17 Pro Max",
    image: "https://images.unsplash.com/photo-1632661674596-df8be070a5c5?q=80&w=1000&auto=format&fit=crop",
    price: "₹1,59,900",
    oldPrice: "₹1,69,900",
    discount: "6% OFF",
    category: "Smartphones",
    rating: 4.8,
    affiliateUrl: "https://www.amazon.in/shop/its_imran_notty1",
    tag: "Premium Ecosystem",
    specs: {
      display: "6.7\" LTPO Super Retina XDR OLED",
      processor: "A19 Bionic Pro",
      camera: "48MP + 48MP + 48MP + LiDAR",
      battery: "4850mAh, 35W charging",
      os: "iOS 19"
    }
  },
  {
    id: "3",
    slug: "google-pixel-10-pro",
    title: "Google Pixel 10 Pro",
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?q=80&w=1000&auto=format&fit=crop",
    price: "₹1,09,999",
    oldPrice: "₹1,19,999",
    discount: "8% OFF",
    category: "Smartphones",
    rating: 4.7,
    affiliateUrl: "https://www.amazon.in/shop/its_imran_notty1",
    tag: "AI Diagnostic Leader",
    specs: {
      display: "6.7\" LTPO OLED, 120Hz",
      processor: "Google Tensor G5",
      camera: "50MP + 48MP + 48MP + 3D ToF",
      battery: "5050mAh, 30W charging",
      os: "Android 16"
    }
  },
  {
    id: "4",
    slug: "asus-zenbook-pro-duo",
    title: "ASUS Zenbook Pro Duo",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=1000&auto=format&fit=crop",
    price: "₹1,89,999",
    oldPrice: "₹2,19,999",
    discount: "14% OFF",
    category: "Laptops",
    rating: 4.6,
    affiliateUrl: "https://www.amazon.in/shop/its_imran_notty1",
    tag: "Workstation Node",
    specs: {
      display: "14.5\" 2.8K OLED + 12.7\" ScreenPad Plus",
      processor: "Intel Core i9-14900H",
      camera: "FHD IR WebCam",
      battery: "76Wh, 180W Adapter",
      os: "Windows 11 Pro"
    }
  },
  {
    id: "5",
    slug: "digital-fridge",
    title: "Samsung Digital Inverter Refrigerator",
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=1000&auto=format&fit=crop",
    price: "₹18,490",
    oldPrice: "₹24,990",
    discount: "26% OFF",
    category: "Appliances",
    description: "Digital Inverter technology with 207 liters capacity. Perfect for modern spaces.",
    rating: 4.7,
    affiliateUrl: "https://www.amazon.in/shop/its_imran_notty1",
    tag: "Energy Efficient"
  },
  {
    id: "6",
    slug: "air-cooler",
    title: "Symphony Portable Air Cooler",
    image: "https://images.unsplash.com/photo-1585338107521-729906d04261?q=80&w=1000&auto=format&fit=crop",
    price: "₹6,999",
    oldPrice: "₹9,999",
    discount: "30% OFF",
    category: "Appliances",
    description: "High-performance portable air cooler with i-Pure technology.",
    rating: 4.2,
    affiliateUrl: "https://www.amazon.in/shop/its_imran_notty1",
    tag: "Summer Essential"
  },
  {
    id: "7",
    slug: "stand-mixer",
    title: "Professional Stand Mixer",
    image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=1000&auto=format&fit=crop",
    price: "₹12,999",
    oldPrice: "₹19,999",
    discount: "35% OFF",
    category: "Mixers",
    description: "Heavy-duty motor with planetary mixing action for perfect results.",
    rating: 4.5,
    affiliateUrl: "https://www.amazon.in/shop/its_imran_notty1",
    tag: "Chef's Choice"
  },
  {
    id: "8",
    slug: "gas-stove",
    title: "Premium 3-Burner Gas Stove",
    image: "https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?q=80&w=1000&auto=format&fit=crop",
    price: "₹4,499",
    oldPrice: "₹7,999",
    discount: "43% OFF",
    category: "Stoves",
    description: "Toughened glass top with high-efficiency brass burners.",
    rating: 4.4,
    affiliateUrl: "https://www.amazon.in/shop/its_imran_notty1",
    tag: "Modern Kitchen"
  }
];
