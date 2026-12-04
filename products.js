/**
 * ============================================================
 * NIVIS SHORT KURTIS - STORE & PRODUCT CONFIGURATION
 * ============================================================
 * Edit this single file to:
 *   1. Update your WhatsApp number, store name, or Instagram link
 *   2. Change prices, sizes, or stock status
 *   3. Add new products in the future (just copy & paste a block!)
 * git push -f origin main
 */

const STORE_CONFIG = {
  siteName: "Nivis Short Kurtis",
  tagline: "Trendy • Stylish • Unique",
  instagramHandle: "@nivisshortkurtis",
  instagramUrl: "https://www.instagram.com/nivisshortkurtis/",

  // IMPORTANT: Replace with your real WhatsApp number!
  // Format: Country code + 10-digit number (NO '+' sign, NO spaces).
  // Example for India (+91 98765 43210): "919876543210"
  whatsappNumber: "7305194306",

  currency: "₹",
  announcementText: "Order directly via WhatsApp • Easy Pan-India Delivery",
};

/**
 * HOW TO ADD A NEW PRODUCT IN THE FUTURE:
 * 1. Put the product photo inside the "images/" folder (e.g. "images/pink-kurti.jpg").
 * 2. Copy one of the { ... } blocks below, paste it at the top or bottom of PRODUCTS,
 *    and update id, name, category, price, originalPrice (optional), sizes,
 *    sizePrices (optional), sizeOriginalPrices (optional), image, and description.
 * 3. Offer / Discount Pricing:
 *    - Set "originalPrice" higher than "price" to show a struck-through price & % OFF badge.
 *    - To charge different prices per size, set "sizePrices" and "sizeOriginalPrices".
 *    - Any size not listed in sizePrices / sizeOriginalPrices uses "price" / "originalPrice".
 * 4. Any new category name you add (e.g. "Kurti Sets" or "Jhumkas") will
 *    automatically appear as a filter tab on the website!
 */
const PRODUCTS = [
  {
    id: "nsk-001",
    name: "Black Paisley Lace Short Kurti",
    category: "Short Kurtis",
    badge: "Bestseller",
    price: 300,
    originalPrice: 500,
    sizes: ["S", "M", "L", "XL", "XXL"],
    sizePrices: {
      S: 270,
      M: 270,
      L: 270,
      XL: 299,
      XXL: 299,
    },
    sizeOriginalPrices: {
      S: 499,
      M: 499,
      L: 499,
      XL: 600,
      XXL: 600,
    },
    inStock: true,
    image: "images/black-lace-kurti.jpg",
    description:
      "Classic black cotton short kurti with white paisley block print, finished with delicate crochet lace along the neckline and 3/4 sleeves.",
  },
  {
    id: "nsk-002",
    name: "Ivory Criss-Cross Back Short Kurti",
    category: "Short Kurtis",
    badge: "New Arrival",
    price: 649,
    originalPrice: 799,
    sizes: ["S", "M", "L", "XL", "XXL"],
    sizePrices: {
      S: 270,
      M: 270,
      L: 270,
      XL: 300,
      XXL: 300,
    },
    sizeOriginalPrices: {
      S: 499,
      M: 499,
      L: 499,
      XL: 600,
      XXL: 600,
    },
    inStock: true,
    image: "images/ivory-tieback-kurti.jpg",
    description:
      "Breezy ivory printed short kurti with a flattering square neckline, full sleeves, and a stylish criss-cross dori tie-back detail.",
  },

{
    id: "nsk-003",
    name: "brown color Short Kurti ",
    category: "Short Kurtis",
    badge: "New Arrival",
    price: 649,
    originalPrice: 799,
    sizes: ["S", "M", "L", "XL", "XXL"],
    sizePrices: {
      S: 270,
      M: 270,
      L: 270,
      XL: 300,
      XXL: 300,
    },
    sizeOriginalPrices: {
      S: 499,
      M: 499,
      L: 499,
      XL: 600,
      XXL: 600,
    },
    inStock: true,
    image: "images/brown color Short Kurti .jpeg",
    description:
      "Breezy ivory printed short kurti with a flattering square neckline, full sleeves, and a stylish criss-cross dori tie-back detail.",
  },

{
    id: "nsk-004",
    name: "green Short kurtis ",
    category: "Short Kurtis",
    badge: "New Arrival",
    price: 649,
    originalPrice: 799,
    sizes: ["S", "M", "L", "XL", "XXL"],
    sizePrices: {
      S: 270,
      M: 270,
      L: 270,
      XL: 300,
      XXL: 300,
    },
    sizeOriginalPrices: {
      S: 499,
      M: 499,
      L: 499,
      XL: 600,
      XXL: 600,
    },
    inStock: true,
    image: "images/green Short kurtis.jpeg",
    description:
      "Breezy ivory printed short kurti with a flattering square neckline, full sleeves, and a stylish criss-cross dori tie-back detail.",
  },
{
    id: "nsk-005",
    name: "blue short kurti",
    category: "Short Kurtis",
    badge: "New Arrival",
    price: 649,
    originalPrice: 799,
    sizes: ["S", "M", "L", "XL", "XXL"],
    sizePrices: {
      S: 270,
      M: 270,
      L: 270,
      XL: 300,
      XXL: 300,
    },
    sizeOriginalPrices: {
      S: 499,
      M: 499,
      L: 499,
      XL: 600,
      XXL: 600,
    },
    inStock: true,
    image: "images/blue short kurti.jpeg",
    description:
      "Breezy ivory printed short kurti with a flattering square neckline, full sleeves, and a stylish criss-cross dori tie-back detail.",
  },

  {
    id: "nsk-006",
    name: "Sky Blue Short kurthi",
    category: "Short Kurtis",
    badge: "New Arrival",
    price: 649,
    originalPrice: 799,
    sizes: ["S", "M", "L", "XL", "XXL"],
    sizePrices: {
      S: 270,
      M: 270,
      L: 270,
      XL: 300,
      XXL: 300,
    },
    sizeOriginalPrices: {
      S: 499,
      M: 499,
      L: 499,
      XL: 600,
      XXL: 600,
    },
    inStock: true,
    image: "images/Sky Blue Short kurthi.jpeg",
    description:
      "Breezy ivory printed short kurti with a flattering square neckline, full sleeves, and a stylish criss-cross dori tie-back detail.",
  },

  {
    id: "nsk-007",
    name: "Golden Crescent Moon Stud Earrings",
    category: "Earrings",
    badge: "Trending",
    price: 99,
    originalPrice: 199,
    sizes: ["Free Size"],
    inStock: true,
    image: "images/moon-earrings.jpg",
    description:
      "Dainty gold-toned crescent moon stud earrings studded with sparkling stones. Lightweight everyday sparkle that pairs with any kurti.",
  },
];


