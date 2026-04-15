import express from "express";
import cors from "cors";

const app = express();
const port = process.env.PORT || 3000;
app.use(
  cors({
    origin: ["http://localhost:5173"],
  }),
);

app.get("/api/v1/products", (req, res) => {
  const products = [
    {
      id: 1,
      title: "Wireless Bluetooth Headphones",
      price: 1999,
      discountPrice: 1499,
      category: "Electronics",
      brand: "Sony",
      rating: 4.5,
      stock: 34,
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80",
      description: "High-quality wireless headphones with noise cancellation.",
    },
    {
      id: 2,
      title: "Men's Casual T-Shirt",
      price: 799,
      discountPrice: 499,
      category: "Fashion",
      brand: "H&M",
      rating: 4.2,
      stock: 120,
      image:
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80",
      description: "Comfortable cotton t-shirt for everyday wear.",
    },
    {
      id: 3,
      title: "Smart Watch Series 6",
      price: 4999,
      discountPrice: 3999,
      category: "Electronics",
      brand: "Apple",
      rating: 4.7,
      stock: 20,
      image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=500&q=80",
      description: "Track your fitness, calls, and notifications.",
    },
    {
      id: 4,
      title: "Gaming Mouse RGB",
      price: 999,
      discountPrice: 699,
      category: "Accessories",
      brand: "Logitech",
      rating: 4.4,
      stock: 50,
      image:
        "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&q=80",
      description: "Ergonomic gaming mouse with RGB lighting.",
    },
    {
      id: 13,
      title: "Wireless Mouse",
      price: 599,
      discountPrice: 399,
      category: "Accessories",
      brand: "Logitech",
      rating: 3,
      stock: 80,
      image:
        "https://images.unsplash.com/photo-1586920740099-e5e5e7c5b26d?w=500&q=80",
      description: "Compact wireless mouse for everyday use.",
    },
    {
      id: 13,
      title: "Wireless Mouse",
      price: 599,
      discountPrice: 399,
      category: "Accessories",
      brand: "Logitech",
      rating: 4.3,
      stock: 80,
      image:
        "https://images.unsplash.com/photo-1586920740099-e5e5e7c5b26d?w=500&q=80",
      description: "Compact wireless mouse for everyday use.",
    },
    {
      id: 5,
      title: "Running Shoes",
      price: 2999,
      discountPrice: 2199,
      category: "Footwear",
      brand: "Nike",
      rating: 4.6,
      stock: 60,
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80",
      description: "Lightweight and comfortable running shoes.",
    },
    {
      id: 6,
      title: "Laptop Backpack",
      price: 1499,
      discountPrice: 1099,
      category: "Bags",
      brand: "Skybags",
      rating: 4.3,
      stock: 75,
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80",
      description: "Durable backpack with laptop compartment.",
    },
    {
      id: 7,
      title: "Wireless Keyboard",
      price: 1299,
      discountPrice: 999,
      category: "Electronics",
      brand: "HP",
      rating: 4.1,
      stock: 40,
      image:
        "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&q=80",
      description: "Slim and silent wireless keyboard.",
    },
    {
      id: 14,
      title: "Mechanical Gaming Keyboard",
      price: 2499,
      discountPrice: 1999,
      category: "Electronics",
      brand: "Razer",
      rating: 4.7,
      stock: 30,
      image:
        "https://images.unsplash.com/photo-1595225476474-87563907a212?w=500&q=80",
      description: "RGB mechanical keyboard with tactile switches.",
    },
    {
      id: 8,
      title: "LED Desk Lamp",
      price: 899,
      discountPrice: 599,
      category: "Home",
      brand: "Philips",
      rating: 4.5,
      stock: 90,
      image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500&q=80",
      description: "Energy-efficient LED desk lamp.",
    },
    {
      id: 9,
      title: "Sunglasses UV Protection",
      price: 999,
      discountPrice: 699,
      category: "Fashion",
      brand: "RayBan",
      rating: 4.3,
      stock: 110,
      image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&q=80",
      description: "Stylish sunglasses with UV protection.",
    },
    {
      id: 10,
      title: "Bluetooth Speaker",
      price: 2499,
      discountPrice: 1899,
      category: "Electronics",
      brand: "JBL",
      rating: 4.6,
      stock: 25,
      image:
        "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&q=80",
      description: "Portable speaker with deep bass.",
    },
    {
      id: 11,
      title: "Office Chair",
      price: 6999,
      discountPrice: 5499,
      category: "Furniture",
      brand: "GreenSoul",
      rating: 4.4,
      stock: 15,
      image:
        "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=500&q=80",
      description: "Ergonomic chair for long working hours.",
    },
    {
      id: 12,
      title: "Water Bottle Stainless Steel",
      price: 599,
      discountPrice: 399,
      category: "Home",
      brand: "Milton",
      rating: 4.2,
      stock: 200,
      image:
        "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500&q=80",
      description: "Keeps water hot/cold for hours.",
    },
  ];

  if (req.query.search) {
    const searchWords = req.query.search
      .trim()
      .toLowerCase()
      .split(/[\s-]+/)
      .filter((word) => word.length > 1);
    console.log(searchWords);

    const filterProducts = products.filter((product) => {
      const productTitle = product.title.toLowerCase();
      // product.title.toLowerCase().trim().includes(req.query.search.trim().toLowerCase()),
      return searchWords.every((word) => productTitle.includes(word));
    });

    res.send(filterProducts);
    return;
  }

  setTimeout(() => {
    res.send(products);
  }, 3000);
});

app.listen(port, () => {
  console.log(`server running on port ${port}`);
});
