import type { CartItem, Bill, Order, Product, WeightVariant } from '../context/AppContext';
import { API_BASE_URL } from '../config/api';

/** Turns backend records into the shapes the screens use. The backend sends paise; screens show rupees. */
const rupees = (paise: number) => paise / 100;

const SERVER_URL = API_BASE_URL.replace(/\/api\/?$/, '');
const imageUrl = (path: string) => (path.startsWith('http') ? path : SERVER_URL + path);

const dateTime = (iso: string) =>
  new Date(iso).toLocaleString('en-IN', {
    day: 'numeric',
    month: 'short',
    hour: 'numeric',
    minute: '2-digit',
  });

/** Such as "Sunday, 3 Jan". */
const deliveryDay = (iso?: string) =>
  iso &&
  new Date(iso).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'short' });

export function mapProduct(p: any): Product {
  const images: string[] = (p.images || []).map(imageUrl);
  const weightVariants: WeightVariant[] = (p.variants || []).map((v: any) => ({
    weight: v.weightGrams,
    label: v.label,
    price: rupees(v.price),
    compareAtPrice: v.compareAtPrice ? rupees(v.compareAtPrice) : undefined,
    sku: v.sku,
  }));
  return {
    id: p._id,
    name: p.name,
    category: p.categoryId?.name || 'Mutton',
    weight: weightVariants[0]?.label || '',
    price: weightVariants[0]?.price ?? 0,
    badge: p.badge || 'Fresh Cut',
    description: p.description || '',
    images,
    imageUri: images[0],
    weightVariants,
    nutritionalInfo: p.nutritionalInfo && { ...p.nutritionalInfo, per100g: true },
  };
}

const mapItem = (i: any): CartItem => ({
  sku: i.sku,
  quantity: i.quantity,
  weightGrams: i.weightGrams,
  product: {
    id: i.productId,
    name: i.name || 'Item no longer sold',
    weight: i.label || '',
    price: rupees(i.unitPrice || 0),
    imageUri: i.image && imageUrl(i.image),
  },
});

export function mapCart(c: any): { items: CartItem[]; bill: Bill } {
  const unavailable = c.unavailable.map((i: any) => ({
    ...mapItem(i),
    problem: i.stockQty ? `Only ${i.stockQty} left` : 'Not available',
  }));
  return {
    items: [...c.items.map(mapItem), ...unavailable],
    bill: {
      subtotal: rupees(c.subtotal),
      deliveryFee: rupees(c.deliveryFee),
      standardDeliveryFee: rupees(c.standardDeliveryFee ?? 0),
      freeDeliveryAbove: rupees(c.freeDeliveryAbove ?? 0),
      deliveryDay: deliveryDay(c.deliveryDate),
      discount: rupees(c.discount),
      total: rupees(c.total),
      couponCode: c.couponCode,
      couponError: c.couponError,
    },
  };
}

export const mapOrder = (o: any): Order => ({
  id: o._id,
  orderNumber: o.orderNumber,
  date: dateTime(o.createdAt),
  deliveryDay: deliveryDay(o.deliveryDate),
  items: o.items.map(mapItem),
  subtotal: rupees(o.subtotal),
  deliveryFee: rupees(o.deliveryFee),
  discount: rupees(o.discount),
  total: rupees(o.total),
  status: o.status,
  statusHistory: o.statusHistory.map((h: any) => ({ status: h.status, timestamp: dateTime(h.at) })),
  address: o.address,
  paymentMethod: o.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Paid online',
});
