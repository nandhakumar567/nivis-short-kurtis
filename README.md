# Nivis Short Kurtis — Simple Storefront & WhatsApp Ordering

A clean, lightweight, mobile-friendly shopping website for **Nivis Short Kurtis** (`@nivisshortkurtis`). Customers can browse your short kurtis and earrings, choose sizes, add items to their bag, and send their complete order directly to your WhatsApp.

## 1. Set Your Real WhatsApp Number & Prices

Open `products.js` in any text editor and update:
- `whatsappNumber`: Enter your country code + phone number with **no `+` and no spaces** (e.g., `"919876543210"` for India `+91 98765 43210`).
- `price` & `originalPrice`: `price` is the selling/offer price; set `originalPrice` higher than `price` to show a struck-through original price and `% OFF` offer badge.
- `sizePrices` & `sizeOriginalPrices`: Optional per-size pricing (for example, `sizePrices: { S: 549, M: 599, L: 649 }` and `sizeOriginalPrices: { S: 699, M: 749, L: 799 }`). Any size not listed falls back to `price` / `originalPrice`.

## 2. How to Add More Products in the Future

You do **not** need to touch `index.html`, `styles.css`, or `app.js` to add new products:
1. Save your new product photo into the `images/` folder (for example, `images/floral-kurti.jpg`).
2. Open `products.js` and add a new object inside `PRODUCTS`:

```js
  {
    id: "nsk-004",
    name: "Rose Pink Cotton Short Kurti",
    category: "Short Kurtis", // Or any new category like "Jhumkas" or "Kurti Sets"
    badge: "New Arrival",
    price: 629,
    sizes: ["S", "M", "L", "XL"],
    inStock: true,
    image: "images/floral-kurti.jpg",
    description: "Soft breathable cotton short kurti for everyday wear.",
  },
```

Any new `category` name you enter automatically creates a filter tab on the site.

## 3. Free Ways to Put Your Website Online

Because this site uses pure HTML, CSS, and JavaScript (no server needed), you can host it for free by dragging and dropping the `nivis-short-kurtis` folder onto **Netlify Drop** (`app.netlify.com/drop`), **Vercel**, or **GitHub Pages**.
