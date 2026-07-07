const Data = [
  {
    id: 1,
    name: "Men's Casual Cotton T-Shirt ",
    category: "men's clothing",
    price: 799,
    description: "Soft premium cotton t-shirt designed for all-day comfort and breathability. Perfect for casual outings, daily wear, and easy pairing with jeans or shorts.",
    image: "https://plus.unsplash.com/premium_photo-1688497831040-753ea826d174?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjV8fE1lbidzJTIwQ2FzdWFsJTIwQ290dG9uJTIwVC1TaGlydCUyMGx1eHVyeXxlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    id: 2,
    name: "Men's Slim Fit Jeans",
    category: "men's clothing",
    price: 1599,
    description: "Stretchable slim-fit denim jeans made with durable, high-quality fabric. Offers a modern look, excellent comfort, and flexibility for everyday wear.",
    image: "https://images.unsplash.com/photo-1602293589930-45aad59ba3ab?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8TWVuJ3MlMjBTbGltJTIwRml0JTIwSmVhbnN8ZW58MHx8MHx8fDA%3D"
  },
  {
    id: 3,
    name: "Men's Formal Shirt",
    category: "men's clothing",
    price: 1299,
    description: "Premium cotton formal shirt tailored for office meetings and special occasions. Features a comfortable fit with a clean, elegant design that never goes out of style.",
    image: "https://images.unsplash.com/photo-1642764873654-9eef0467b342?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8TWVuJ3MlMjBGb3JtYWwlMjBTaGlydCUyMGx1eHVyeXxlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    id: 4,
    name: "Men's Running Shoes",
    category: "men's clothing",
    price: 2499,
    description: "Lightweight running shoes with breathable mesh fabric and cushioned soles. Designed to provide superior comfort, grip, and support during workouts or daily walks.",
    image: "https://images.unsplash.com/photo-1709258228137-19a8c193be39?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8TWVuJ3MlMjBSdW5uaW5nJTIwU2hvZXMlMjBsdXh1cnl8ZW58MHx8MHx8fDA%3D"
  },
  {
    id: 5,
    name: "Women's Floral Dress",
    category: "women's clothing",
    price: 1899,
    description: "Elegant floral dress crafted from soft, lightweight fabric for maximum comfort. Ideal for summer outings, brunch dates, vacations, and casual evening events.",
    image: "https://images.unsplash.com/photo-1765269303556-b53ff8bd8a8a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8V29tZW4ncyUyMEZsb3JhbCUyMERyZXNzJTIwbHV4dXJ5fGVufDB8fDB8fHww"
  },
  {
    id: 6,
    name: "Women's Oversized Hoodie",
    category: "women's clothing",
    price: 1699,
    description: "Warm fleece oversized hoodie designed to keep you cozy in colder weather. Features a relaxed fit, soft inner lining, and stylish modern look for everyday wear.",
    image: "https://images.unsplash.com/photo-1516195851888-6f1a981a862e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8V29tZW4ncyUyME92ZXJzaXplZCUyMEhvb2RpZSUyMHByZW1pdW18ZW58MHx8MHx8fDA%3D"
  },
  {
    id: 7,
    name: "Women's High Waist Jeans",
    category: "women's clothing",
    price: 1499,
    description: "Comfortable high-waist stretch denim jeans that provide a flattering fit. Perfect for casual styling with tops, hoodies, or jackets throughout the year.",
    image: "https://plus.unsplash.com/premium_photo-1673977134363-c86a9d5dcafa?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8V29tZW4ncyUyMEhpZ2glMjBXYWlzdCUyMEplYW5zJTIwcHJlbWl1bXxlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    id: 8,
    name: "Women's White Sneakers",
    category: "women's clothing",
    price: 2299,
    description: "Stylish white sneakers designed for everyday comfort and versatile fashion. Features a durable sole, cushioned insole, and clean minimalist design.",
    image: "https://images.unsplash.com/photo-1585591359088-e144e8a61170?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fFdvbWVuJ3MlMjBXaGl0ZSUyMFNuZWFrZXJzJTIwcHJlbWl1bXxlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    id: 9,
    name: "Gold Plated Necklace",
    category: "jewelery",
    price: 3499,
    description: "Elegant gold-plated necklace crafted with a timeless design for every special occasion. Adds a touch of sophistication and pairs beautifully with both traditional and modern outfits.",
    image: "https://images.unsplash.com/photo-1722410180687-b05b50922362?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8R29sZCUyMFBsYXRlZCUyME5lY2tsYWNlJTIwbHV4dXJ5fGVufDB8fDB8fHww"
  },
  {
    id: 10,
    name: "Diamond Stud Earrings",
    category: "jewelery",
    price: 5999,
    description: "Sparkling diamond stud earrings designed to enhance your everyday elegance. Crafted with precision to deliver lasting shine and a luxurious appearance.",
    image: "https://images.unsplash.com/photo-1693212793204-bcea856c75fe?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8RGlhbW9uZCUyMFN0dWQlMjBFYXJyaW5ncyUyMGx1eHVyeXxlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    id: 11,
    name: "Silver Bracelet",
    category: "jewelery",
    price: 1999,
    description: "925 sterling silver bracelet featuring a sleek and modern design. Lightweight, durable, and perfect for daily wear or gifting on special occasions.",
    image: "https://images.unsplash.com/photo-1724896728449-fae038f93e59?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fFNpbHZlciUyMEJyYWNlbGV0JTIwbHV4dXJ5fGVufDB8fDB8fHww"
  },
  {
    id: 12,
    name: "Wireless Bluetooth Headphones",
    category: "electronics",
    price: 3499,
    description: "Wireless Bluetooth headphones with advanced noise cancellation and up to 30 hours of battery life. Deliver crystal-clear sound quality for music, gaming, and calls.",
    image: "https://plus.unsplash.com/premium_photo-1679865289918-b21aae5a9559?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8V2lyZWxlc3MlMjBCbHVldG9vdGglMjBIZWFkcGhvbmVzJTIwbHV4dXJ5fGVufDB8fDB8fHww"
  },
  {
    id: 13,
    name: "Smart Watch",
    category: "electronics",
    price: 7999,
    description: "Fitness smartwatch featuring a vibrant AMOLED display and advanced health tracking. Monitor heart rate, workouts, sleep, and notifications directly from your wrist.",
    image: "https://images.unsplash.com/photo-1660844817855-3ecc7ef21f12?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8c21hcnQlMjB3YXRjaHxlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    id: 14,
    name: "Gaming Mouse",
    category: "electronics",
    price: 1499,
    description: "High-performance RGB gaming mouse with adjustable DPI settings for precise control. Ergonomic design ensures comfort during long gaming or work sessions.",
    image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8R2FtaW5nJTIwTW91c2UlMjBwcmVtaXVtfGVufDB8fDB8fHww"
  },
  {
    id: 15,
    name: "Mechanical Keyboard",
    category: "electronics",
    price: 3999,
    description: "Premium mechanical keyboard with tactile blue switches and customizable RGB lighting. Built for fast typing, gaming performance, and long-lasting durability.",
    image: "https://images.unsplash.com/photo-1625130694338-4110ba634e59?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fE1lY2hhbmljYWwlMjBLZXlib2FyZHxlbnwwfHwwfHx8MA%3D%3D"
  }
];

export default Data;

export function GetProduct(id){
  return Data.find((p) => p.id === Number(id))
}