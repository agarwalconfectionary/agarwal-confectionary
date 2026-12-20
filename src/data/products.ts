export type ProductCategory =
  | 'all'
  | 'biscuits'
  | 'confectionery'
  | 'noodles-pasta'
  | 'ketchup'
  | 'dairy-ghee'
  | 'home-care';

export interface Product {
  sno: number;
  name: string;
  quantity: string;
  carton: number;
  price: number;
  mrp: number;
  category: Exclude<ProductCategory, 'all'>;
  brand: string;
  image?: string;
}

const POSTER_SNOS = new Set([
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16,
  18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32,
  35, 38, 39, 40,
]);

export const CATEGORIES: {
  id: ProductCategory;
  labelEn: string;
  labelHi: string;
}[] = [
  { id: 'all', labelEn: 'All Products', labelHi: 'सभी उत्पाद' },
  { id: 'biscuits', labelEn: 'Biscuits', labelHi: 'बिस्कुट' },
  { id: 'confectionery', labelEn: 'Toffees & Jars', labelHi: 'टॉफी और जार' },
  { id: 'noodles-pasta', labelEn: 'Noodles & Pasta', labelHi: 'नूडल्स और पास्ता' },
  { id: 'ketchup', labelEn: 'Ketchup', labelHi: 'केचप' },
  { id: 'dairy-ghee', labelEn: 'Dairy & Ghee', labelHi: 'डेयरी और घी' },
  { id: 'home-care', labelEn: 'Home & Care', labelHi: 'होम केयर' },
];

export const BRANDS = [
  'Toffeeman',
  'Lotus',
  'SiL',
  'Dairy Krishna',
  'Enzo',
  'Glimmer',
  'New Guard',
];

const RAW_PRODUCTS: Product[] = [
  { sno: 1, name: 'Glucose Biscuit', quantity: '40G', carton: 216, price: 2.6, mrp: 5.0, category: 'biscuits', brand: 'Biscuits' },
  { sno: 2, name: 'Butter Biscuit', quantity: '33G', carton: 180, price: 2.6, mrp: 5.0, category: 'biscuits', brand: 'Biscuits' },
  { sno: 3, name: 'Tea Time Biscuit', quantity: '33G', carton: 192, price: 2.6, mrp: 5.0, category: 'biscuits', brand: 'Biscuits' },
  { sno: 4, name: 'Butter Biscuit', quantity: '65G', carton: 90, price: 5.0, mrp: 10.0, category: 'biscuits', brand: 'Biscuits' },
  { sno: 5, name: 'Choco Vanilla Cream', quantity: '44.5G', carton: 144, price: 5.0, mrp: 10.0, category: 'biscuits', brand: 'Biscuits' },
  { sno: 6, name: 'SiL Noodles', quantity: '25G', carton: 240, price: 2.6, mrp: 5.0, category: 'noodles-pasta', brand: 'SiL' },
  { sno: 7, name: 'SiL Noodles', quantity: '55G', carton: 108, price: 5.0, mrp: 10.0, category: 'noodles-pasta', brand: 'SiL' },
  { sno: 8, name: 'SiL Noodles', quantity: '300G', carton: 24, price: 35.0, mrp: 55.0, category: 'noodles-pasta', brand: 'SiL' },
  { sno: 9, name: 'Toffeeman Coconut Bite', quantity: '50 x 3.3G', carton: 24, price: 25.0, mrp: 50.0, category: 'confectionery', brand: 'Toffeeman' },
  { sno: 10, name: 'Toffeeman Symphony', quantity: '50 x 4G', carton: 48, price: 25.0, mrp: 50.0, category: 'confectionery', brand: 'Toffeeman' },
  { sno: 11, name: 'Lotus Eclairs Classic Jar', quantity: '250 Piece', carton: 15, price: 120.0, mrp: 250.0, category: 'confectionery', brand: 'Lotus' },
  { sno: 12, name: 'Toffeeman Coffee Break Jar', quantity: '250 Piece', carton: 15, price: 120.0, mrp: 250.0, category: 'confectionery', brand: 'Toffeeman' },
  { sno: 13, name: 'Toffeeman Coconut Bite Jar', quantity: '250 Piece', carton: 15, price: 120.0, mrp: 250.0, category: 'confectionery', brand: 'Toffeeman' },
  { sno: 14, name: 'Toffeeman Symphony Jar', quantity: '250 Piece', carton: 15, price: 120.0, mrp: 250.0, category: 'confectionery', brand: 'Toffeeman' },
  { sno: 15, name: 'Lotus High 5', quantity: '48 Piece', carton: 12, price: 110.0, mrp: 240.0, category: 'confectionery', brand: 'Lotus' },
  { sno: 16, name: 'Lotus High 5', quantity: '24 Piece', carton: 12, price: 110.0, mrp: 240.0, category: 'confectionery', brand: 'Lotus' },
  { sno: 17, name: 'SiL Tomato Ketchup', quantity: '10G', carton: 400, price: 0.4, mrp: 1.0, category: 'ketchup', brand: 'SiL' },
  { sno: 18, name: 'SiL Tomato Ketchup', quantity: '90G', carton: 48, price: 9.0, mrp: 15.0, category: 'ketchup', brand: 'SiL' },
  { sno: 19, name: 'SiL Tomato Ketchup', quantity: '1.1KG', carton: 12, price: 65.0, mrp: 150.0, category: 'ketchup', brand: 'SiL' },
  { sno: 20, name: 'Enzo Detergent Powder', quantity: '85G', carton: 120, price: 6.0, mrp: 10.0, category: 'home-care', brand: 'Enzo' },
  { sno: 21, name: 'Enzo Detergent Powder', quantity: '500G', carton: 32, price: 32.5, mrp: 55.0, category: 'home-care', brand: 'Enzo' },
  { sno: 22, name: 'Enzo Detergent Powder', quantity: '1KG', carton: 16, price: 65.0, mrp: 110.0, category: 'home-care', brand: 'Enzo' },
  { sno: 23, name: 'SiL Durum Wheat Pasta', quantity: '475G', carton: 24, price: 25.0, mrp: 50.0, category: 'noodles-pasta', brand: 'SiL' },
  { sno: 24, name: 'SiL Durum Wheat Pasta', quantity: '850G', carton: 12, price: 50.0, mrp: 99.0, category: 'noodles-pasta', brand: 'SiL' },
  { sno: 25, name: 'SiL Vermicelli Plain', quantity: '450G', carton: 48, price: 24.0, mrp: 45.0, category: 'noodles-pasta', brand: 'SiL' },
  { sno: 26, name: 'SiL Vermicelli Plain', quantity: '875G', carton: 24, price: 48.0, mrp: 85.0, category: 'noodles-pasta', brand: 'SiL' },
  { sno: 27, name: 'Glimmer Rose Blush', quantity: '4 x 45G', carton: 90, price: 19.0, mrp: 40.0, category: 'home-care', brand: 'Glimmer' },
  { sno: 28, name: 'Glimmer Rose Blush', quantity: '5 x 100G', carton: 28, price: 55.0, mrp: 120.0, category: 'home-care', brand: 'Glimmer' },
  { sno: 29, name: 'Glimmer Jasmine Bloom', quantity: '4 x 45G', carton: 90, price: 19.0, mrp: 40.0, category: 'home-care', brand: 'Glimmer' },
  { sno: 30, name: 'Glimmer Jasmine Bloom', quantity: '5 x 100G', carton: 28, price: 55.0, mrp: 120.0, category: 'home-care', brand: 'Glimmer' },
  { sno: 31, name: 'Glimmer Lime Zest', quantity: '4 x 45G', carton: 90, price: 19.0, mrp: 40.0, category: 'home-care', brand: 'Glimmer' },
  { sno: 32, name: 'Glimmer Lime Zest', quantity: '5 x 100G', carton: 28, price: 55.0, mrp: 120.0, category: 'home-care', brand: 'Glimmer' },
  { sno: 33, name: 'Dairy Krishna Ghee', quantity: '200ML', carton: 75, price: 80.0, mrp: 135.0, category: 'dairy-ghee', brand: 'Dairy Krishna' },
  { sno: 34, name: 'Dairy Krishna Ghee', quantity: '500ML', carton: 30, price: 196.5, mrp: 295.0, category: 'dairy-ghee', brand: 'Dairy Krishna' },
  { sno: 35, name: 'Dairy Krishna Ghee', quantity: '1L', carton: 15, price: 390.0, mrp: 575.0, category: 'dairy-ghee', brand: 'Dairy Krishna' },
  { sno: 36, name: 'Dairy Krishna Ghee (Tin Jar)', quantity: '5L', carton: 4, price: 1965.0, mrp: 2875.0, category: 'dairy-ghee', brand: 'Dairy Krishna' },
  { sno: 37, name: 'Dairy Krishna Ghee', quantity: '15KG', carton: 1, price: 6225.0, mrp: 9150.0, category: 'dairy-ghee', brand: 'Dairy Krishna' },
  { sno: 38, name: 'New Guard NEO', quantity: '500ML', carton: 12, price: 70.0, mrp: 230.0, category: 'home-care', brand: 'New Guard' },
  { sno: 39, name: 'Toffeeman Rose Petals', quantity: '540G', carton: 16, price: 92.0, mrp: 150.0, category: 'confectionery', brand: 'Toffeeman' },
  { sno: 40, name: 'Toffeeman Delux', quantity: '630G', carton: 16, price: 92.0, mrp: 150.0, category: 'confectionery', brand: 'Toffeeman' },
];

// Bump this version whenever a poster image is replaced so repeat visitors fetch the new file
export const POSTER_ASSET_VERSION = '20261220b';

export const PRODUCTS: Product[] = RAW_PRODUCTS.map((p) => ({
  ...p,
  image: POSTER_SNOS.has(p.sno) ? `/products/${p.sno}.webp?v=${POSTER_ASSET_VERSION}` : undefined,
}));

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}
