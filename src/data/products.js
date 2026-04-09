export const products = [
  {
    id: 1,
    title: "HP Spectre x360 14 Convertible Laptop",
    price: 1499,
    image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500",
    category: "laptops",
    rating: 4.8,
    reviews: 120,
    specs: {
      cpu: "Intel Core Ultra 7",
      ram: "16GB",
      storage: "1TB SSD",
      screen: "14\" OLED Touch"
    }
  },
  {
    id: 2,
    title: "HP Omen 16 Gaming Laptop",
    price: 1899,
    image: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=500",
    category: "gaming",
    rating: 4.7,
    reviews: 89,
    specs: {
      cpu: "AMD Ryzen 9",
      ram: "32GB",
      storage: "2TB SSD",
      gpu: "NVIDIA RTX 4080"
    }
  },
  {
    id: 3,
    title: "HP Envy x360 15",
    price: 1099,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500",
    category: "laptops",
    rating: 4.6,
    reviews: 156,
    specs: {
      cpu: "Intel Core i7",
      ram: "16GB",
      storage: "512GB SSD",
      screen: "15.6\" FHD Touch"
    }
  },
  {
    id: 4,
    title: "HP Pavilion Aero 13",
    price: 799,
    image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=500",
    category: "laptops",
    rating: 4.5,
    reviews: 203,
    specs: {
      cpu: "AMD Ryzen 7",
      ram: "16GB",
      storage: "512GB SSD",
      weight: "2.2 lbs"
    }
  },
  {
    id: 5,
    title: "HP EliteBook 840 G9",
    price: 1299,
    image: "https://www.hp.com/wcsstore/hpusstore/Treatment/mdps/Q2FY23_EBSeriesG10/Upgrade.png",
    category: "business",
    rating: 4.9,
    reviews: 67,
    specs: {
      cpu: "Intel Core i7",
      ram: "32GB",
      storage: "1TB SSD",
      screen: "14\" 2.8K"
    }
  },
  {
    id: 6,
    title: "HP HyperX Cloud Alpha Wireless Headset",
    price: 199,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
    category: "accessories",
    rating: 4.8,
    reviews: 456,
    specs: {
      battery: "300 hours",
      connection: "Wireless 2.4GHz",
      mic: "Detachachable"
    }
  },
  {
    id: 7,
    title: "HP 27 Inch 4K UHD Monitor",
    price: 399,
    image: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=500",
    category: "monitors",
    rating: 4.7,
    reviews: 189,
    specs: {
      size: "27\"",
      resolution: "4K UHD (3840x2160)",
      refresh: "60Hz",
      panel: "IPS"
    }
  },
  {
    id: 8,
    title: "HP LaserJet Pro Printer",
    price: 199,
    image: "https://in-media.apjonlinecdn.com/catalog/product/cache/b3b166914d87ce343d4dc5ec5117b502/c/z/cz186a_front.png",
    category: "printers",
    rating: 4.6,
    reviews: 112,
    specs: {
      type: "Laser",
      print_speed: "40 ppm",
      connectivity: "USB, Ethernet, Wireless",
      duty_cycle: "80,000 pages/month"
    }
  },
  {
    id: 9,
    title: "HP Wireless Mouse 650",
    price: 339,
    image: "https://au-media.apjonlinecdn.com/catalog/product/cache/b3b166914d87ce343d4dc5ec5117b502/4/r/4r016aa_frontview.png",
    category: "accessories",
    rating: 4.7,
    reviews: 789,
    specs: {
      connection: "Bluetooth 5.0",
      battery: "2 years",
      buttons: "6 programmable",
      sensor: "40K DPI"
    }
  }
]

export const categories = [
  { id: 1, name: 'Laptops', slug: 'laptops', image: 'laptop-hero.jpg' },
  { id: 2, name: 'Gaming', slug: 'gaming', image: 'gaming-hero.jpg' },
  { id: 3, name: 'Accessories', slug: 'accessories', image: 'accessories-hero.jpg' },
  { id: 4, name: 'Business', slug: 'business', image: 'business-hero.jpg' },
  { id: 5, name: 'Monitors', slug: 'monitors', image: 'monitor-hero.jpg' },
]
