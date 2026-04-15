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
      "https://img.freepik.com/free-photo/modern-wireless-headphones_23-2148695303.jpg",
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
      "https://img.freepik.com/free-photo/black-t-shirt-with-copy-space_23-2148887518.jpg",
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
    image: "https://img.freepik.com/free-photo/smart-watch_23-2148174209.jpg",
    description: "Track your fitness, calls, and notifications.",
  },
];

const filterProduct = products.filter(product => product.title === "Smart Watch Series",);
// this search needs the exact match with the value further we can apply the partial search with includes


const filterProductIncludes = products.filter(product => product.title.includes("Smart Watch Series"));

console.log("exact match", filterProduct)
console.log("partial seatch", filterProductIncludes)
// but also this includes search have problem that is its now exactly act like real life search in real life apps 

const searchquery = "Smart -6"
const searchQueryWords = searchquery.toLowerCase().split(/[\s-]+/) //using regex because sometimes we want to clear space, -, +

// \s → space
// - → hyphen
// + → one or more
console.log('====================================');
console.log(searchQueryWords);
console.log('====================================');
const realAppSearch = products.filter(product => 
   searchQueryWords.every(word => product.title.toLocaleLowerCase().includes(word))
);
console.log('====================================');
console.log('reallife search', realAppSearch);
console.log('====================================');