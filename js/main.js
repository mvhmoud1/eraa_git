const products = [
  {
    id: 1,
    slug: "galaxy-s24-ultra",
    title: "Samsung Galaxy S24 Ultra",
    description: "6.8-inch AMOLED display, Snapdragon 8 Gen 3, 200MP camera.",
    image: "../imgs/SamsungGalaxyS24Ultra_TOP-1080x608.jpeg ",
    old_price: 1499,
    price_after_sale: 1299,
    currency: "USD"
  },
  {
    id: 2,
    slug: "iphone-15-pro-max",
    title: "Apple iPhone 15 Pro Max",
    description: "A17 Pro chip, titanium design, 48MP camera, long battery life.",
    image: "../imgs/Apple-iPhone-15-Pro-lineup-color-lineup-geo-230912_big.jpg.large.jpg",
    old_price: 1599,
    price_after_sale: 1499,
    currency: "USD"
  },
  {
    id: 3,
    slug: "macbook-air-m3",
    title: "MacBook Air M3",
    description: "13-inch Retina display, M3 chip, 8GB RAM, 256GB SSD.",
    image: "../imgs/macbook air m3.jpg",
    old_price: 1399,
    price_after_sale: 1249,
    currency: "USD"
  },
  {
    id: 4,
    slug: "lenovo-legion-7",
    title: "Lenovo Legion 7",
    description: "AMD Ryzen 9, RTX 4070, 32GB RAM, 1TB SSD, 16-inch QHD display.",
    image: "../imgs/Lenovo-Legion-7-16ACHg6-Ryzen-7-5800H-16GB-1TB-RTX-3070-Win11-2.png",
    old_price: 2199,
    price_after_sale: 1999,
    currency: "USD"
  },
  {
    id: 5,
    slug: "anker-powercore-20000",
    title: "Anker PowerCore 20000mAh Power Bank",
    description: "High-capacity portable charger with fast charging.",
    image: "../imgs/618zKD+tgaL._AC_UF350,350_QL80_.jpg",
    old_price: 69,
    price_after_sale: 49,
    currency: "USD"
  },
  {
    id: 6,
    slug: "sony-wh-1000xm5",
    title: "Sony WH-1000XM5 Headphones",
    description: "Industry-leading noise-canceling wireless headphones.",
    image: "../imgs/1717744762-Sonyheadphonescolors.jpg",
    old_price: 399,
    price_after_sale: 349,
    currency: "USD"
  },
  {
    id: 7,
    slug: "logitech-mx-master-3s",
    title: "Logitech MX Master 3S Mouse",
    description: "Ergonomic wireless mouse with precision tracking and fast scrolling.",
    image: "../imgs/mx-master-3s-business-product-callout.webp",
    old_price: 119,
    price_after_sale: 99,
    currency: "USD"
  },
  {
    id: 8,
    slug: "apple-airpods-pro-2",
    title: "Apple AirPods Pro (2nd Gen)",
    description: "Active noise cancellation, personalized spatial audio, USB-C case.",
    image: "../imgs/CMC_3690.webp",
    old_price: 299,
    price_after_sale: 269,
    currency: "USD"
  }
];

const cards =document.querySelector(".cards")


for (let i = 0; i < products.length; i++){
  cards.innerHTML += `<div class="card" id="1">
        <img src="${products[i].image}" alt="image">
        <h3>${products[i].title}</h3>
        <p>${products[i].description}</p>
        <span class="rp">${products[i].price_after_sale}$</span>
        <span class="wp"><div class="line"></div> ${products[i].old_price}$</span>
        <div class="action">
          <button class="adding">
            <img src="icons/cart.svg" alt="cart">
            </i>
            Add to cart
          </button>
          <button class="emotion">
            <img src="icons/Favorite.svg" alt="like">
          </i></button>
        </div>
      </div>`
}
