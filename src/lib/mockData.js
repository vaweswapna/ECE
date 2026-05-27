const careIcons = { wash: "🧺", dry: "☀️", iron: "♨️", bleach: "🚫" };
const defaultCare = ["wash", "dry", "iron"];

const baseProducts = {
  sarees: [
    { id: "s1", name: "Silk Saree", price: 2499, priceLabel: "₹2,499", discount: 20, colors: ["#C41E3A", "#1E3A8A", "#065F46"], sizes: ["One Size"], fabric: "Silk", care: ["wash", "dry", "iron"], coupon: "FESTIVE20" },
    { id: "s2", name: "Banarasi Saree", price: 3999, priceLabel: "₹3,999", discount: 15, colors: ["#7C2D12", "#4C1D95", "#0F766E"], sizes: ["One Size"], fabric: "Silk", care: ["wash", "dry"], coupon: "FESTIVE20" },
    { id: "s3", name: "Cotton Saree", price: 1299, priceLabel: "₹1,299", colors: ["#FEF3C7", "#ECFDF5", "#FCE7F3"], sizes: ["One Size"], fabric: "Cotton", care: ["wash", "dry", "iron"], coupon: "FESTIVE20" },
    { id: "s4", name: "Chiffon Saree", price: 1799, priceLabel: "₹1,799", discount: 10, colors: ["#F472B6", "#A78BFA", "#2DD4BF"], sizes: ["One Size"], fabric: "Chiffon", care: ["wash", "dry"], coupon: "FESTIVE20" },
    { id: "s5", name: "Kanjivaram Saree", price: 5499, priceLabel: "₹5,499", discount: 12, colors: ["#B91C1C", "#1E3A8A", "#065F46"], sizes: ["One Size"], fabric: "Silk", care: ["wash", "dry"], coupon: "FESTIVE20" },
  ],
  shirts: [
    { id: "sh1", name: "Cotton Shirt", price: 899, priceLabel: "₹899", discount: 25, colors: ["#FFFFFF", "#1F2937", "#6B7280"], sizes: ["S", "M", "L", "XL"], fabric: "Cotton", care: ["wash", "dry", "iron"], coupon: "FESTIVE20" },
    { id: "sh2", name: "Formal Shirt", price: 1199, priceLabel: "₹1,199", colors: ["#F3F4F6", "#1E3A8A", "#374151"], sizes: ["S", "M", "L", "XL"], fabric: "Cotton", care: ["wash", "dry", "iron"], coupon: "FESTIVE20" },
    { id: "sh3", name: "Linen Shirt", price: 1499, priceLabel: "₹1,499", discount: 10, colors: ["#FEF3C7", "#ECFDF5", "#78716C"], sizes: ["M", "L", "XL"], fabric: "Linen", care: ["wash", "dry", "iron"], coupon: "FESTIVE20" },
    { id: "sh4", name: "Casual Shirt", price: 749, priceLabel: "₹749", colors: ["#FCA5A5", "#93C5FD", "#86EFAC"], sizes: ["S", "M", "L"], fabric: "Cotton", care: ["wash", "dry"], coupon: "FESTIVE20" },
    { id: "sh5", name: "Checked Shirt", price: 999, priceLabel: "₹999", discount: 18, colors: ["#FEF3C7", "#78716C", "#1F2937"], sizes: ["S", "M", "L", "XL"], fabric: "Cotton", care: ["wash", "dry", "iron"], coupon: "FESTIVE20" },
  ],
  fabrics: [
    { id: "f1", name: "Designer Fabric", price: 1299, priceLabel: "₹1,299", discount: 5, colors: ["#A78BFA", "#F472B6", "#34D399"], sizes: ["2 m", "3 m", "5 m"], fabric: "Blend", care: ["wash", "dry"], coupon: "FESTIVE20" },
    { id: "f2", name: "Cotton Fabric", price: 599, priceLabel: "₹599", colors: ["#FEF3C7", "#D1FAE5", "#E0E7FF"], sizes: ["2 m", "3 m"], fabric: "Cotton", care: ["wash", "dry", "iron"], coupon: "FESTIVE20" },
    { id: "f3", name: "Silk Fabric", price: 2199, priceLabel: "₹2,199", colors: ["#FDE68A", "#C4B5FD", "#5EEAD4"], sizes: ["2 m", "3 m", "5 m"], fabric: "Silk", care: ["wash", "dry"], coupon: "FESTIVE20" },
    { id: "f4", name: "Linen Fabric", price: 899, priceLabel: "₹899", colors: ["#D6D3D1", "#A8A29E", "#78716C"], sizes: ["2 m", "3 m"], fabric: "Linen", care: ["wash", "dry", "iron"], coupon: "FESTIVE20" },
    { id: "f5", name: "Chiffon Fabric", price: 749, priceLabel: "₹749", discount: 8, colors: ["#FCE7F3", "#E0E7FF", "#FEF3C7"], sizes: ["2 m", "3 m"], fabric: "Chiffon", care: ["wash", "dry"], coupon: "FESTIVE20" },
  ],
  "kids-wear": [
    { id: "k1", name: "Kids T-Shirt", price: 499, priceLabel: "₹499", discount: 20, colors: ["#F472B6", "#60A5FA", "#34D399"], sizes: ["2-4Y", "4-6Y", "6-8Y"], fabric: "Cotton", care: ["wash", "dry", "iron"], coupon: "FESTIVE20" },
    { id: "k2", name: "Kids Frock", price: 699, priceLabel: "₹699", colors: ["#F9A8D4", "#C4B5FD", "#FDE047"], sizes: ["2-4Y", "4-6Y", "6-8Y"], fabric: "Cotton", care: ["wash", "dry"], coupon: "FESTIVE20" },
    { id: "k3", name: "Kids Shorts", price: 399, priceLabel: "₹399", colors: ["#93C5FD", "#86EFAC", "#FCD34D"], sizes: ["2-4Y", "4-6Y"], fabric: "Cotton", care: ["wash", "dry", "iron"], coupon: "FESTIVE20" },
    { id: "k4", name: "Kids Jumpsuit", price: 899, priceLabel: "₹899", discount: 15, colors: ["#A78BFA", "#5EEAD4", "#FCA5A5"], sizes: ["2-4Y", "4-6Y", "6-8Y"], fabric: "Cotton", care: ["wash", "dry"], coupon: "FESTIVE20" },
    { id: "k5", name: "Kids Ethnic Set", price: 1099, priceLabel: "₹1,099", discount: 22, colors: ["#F472B6", "#34D399", "#FDE047"], sizes: ["2-4Y", "4-6Y", "6-8Y"], fabric: "Cotton", care: ["wash", "dry", "iron"], coupon: "FESTIVE20" },
  ],
};

export const CATEGORIES = [
  { id: "sarees", name: "Sarees", slug: "sarees" },
  { id: "shirts", name: "Shirts", slug: "shirts" },
  { id: "fabrics", name: "Fabrics", slug: "fabrics" },
  { id: "kids-wear", name: "Kids Wear", slug: "kids-wear" },
];

export const PRODUCTS_BY_CATEGORY = baseProducts;

// Dummy image URLs per category (remote placeholders)
export const CATEGORY_IMAGES = {
  sarees: "https://images.pexels.com/photos/6311572/pexels-photo-6311572.jpeg?auto=compress&cs=tinysrgb&w=600",
  shirts: "https://images.pexels.com/photos/7691063/pexels-photo-7691063.jpeg?auto=compress&cs=tinysrgb&w=600",
  fabrics: "https://images.pexels.com/photos/3738088/pexels-photo-3738088.jpeg?auto=compress&cs=tinysrgb&w=600",
  "kids-wear": "https://images.pexels.com/photos/3933289/pexels-photo-3933289.jpeg?auto=compress&cs=tinysrgb&w=600",
};

export const TRENDING_PRODUCTS = [
  { id: "1", name: "Silk Saree", priceLabel: "₹2,499", category: "sarees", image: "👗" },
  { id: "2", name: "Cotton Shirt", priceLabel: "₹899", category: "shirts", image: "👔" },
  { id: "3", name: "Designer Fabric", priceLabel: "₹1,299", category: "fabrics", image: "🧵" },
  { id: "4", name: "Kids T-Shirt", priceLabel: "₹499", category: "kids-wear", image: "👶" },
  { id: "5", name: "Banarasi Saree", priceLabel: "₹3,999", category: "sarees", image: "👗" },
  { id: "6", name: "Formal Shirt", priceLabel: "₹1,199", category: "shirts", image: "👔" },
];

const flatList = [];
Object.entries(baseProducts).forEach(([category, list]) => {
  list.forEach((p) => flatList.push({ ...p, category }));
});
export const ALL_PRODUCTS = flatList;

export function getProductById(id) {
  return ALL_PRODUCTS.find((p) => p.id === id) || null;
}

export const FILTER_OPTIONS = {
  fabrics: ["Cotton", "Silk", "Linen", "Chiffon", "Blend"],
  colors: ["#C41E3A", "#1E3A8A", "#065F46", "#7C2D12", "#FEF3C7", "#FFFFFF", "#1F2937", "#F472B6", "#A78BFA", "#34D399", "#FDE68A", "#D6D3D1", "#F9A8D4", "#93C5FD"],
};

/** Code -> discount percent (e.g. FESTIVE20 = 20% off) */
export const COUPONS = {
  FESTIVE20: 20,
  WELCOME20: 20,
  SAVE10: 10,
  FLAT50: 50,
};
