export type ProductCondition = "NEW" | "USED_CONTRACT";
export type StockStatus = "IN_STOCK" | "ORDER" | "RESERVED" | "SOLD";
export type PriceStatus = "CURRENT" | "CONFIRMATION_REQUIRED";
export type Side = "LEFT" | "RIGHT" | "PAIR" | null;

export type VehicleRef = {
  make: string;
  model?: string;
  generation?: string;
  modification?: string;
  yearFrom?: number;
  yearTo?: number;
  engine?: string;
  bodyType?: string;
};

export type Product = {
  id: string;
  externalId: string;
  legacyUrl?: string;
  slug: string;
  name: string;
  sku: string;
  oemNumbers: string[];
  crossNumbers?: string[];
  description?: string;
  sellerComment?: string;
  condition: ProductCondition;
  price: number;
  priceStatus: PriceStatus;
  stock: StockStatus;
  location: string;
  brand: string;
  manufacturer?: string;
  marking?: string;
  engine?: string;
  side?: Side;
  originCountry?: string;
  images: string[];
  categoryId: string;
  donorCarId?: string;
  compatibility: VehicleRef[];
  createdAt: string;
  updatedAt: string;
};

export type Category = {
  id: string;
  slug: string;
  name: string;
  parentId?: string;
};

export type DonorCar = {
  id: string;
  slug: string;
  make: string;
  model: string;
  generation?: string;
  year?: number;
  vin?: string;
  engine?: string;
  transmission?: string;
  mileage?: number;
  images: string[];
  description?: string;
  productIds: string[];
};

export type VehicleNode = {
  slug: string;
  name: string;
  children?: VehicleNode[];
};

export type ProductFilters = {
  make?: string;
  model?: string;
  generation?: string;
  category?: string;
  condition?: ProductCondition | "ALL";
  stock?: StockStatus | "ALL";
  manufacturer?: string;
  side?: Side;
  priceFrom?: number;
  priceTo?: number;
  q?: string;
  donorCarId?: string;
};

export type ProductSort =
  | "popular"
  | "newest"
  | "price_asc"
  | "price_desc"
  | "availability";

export type CartItem = {
  productId: string;
  qty: number;
};

export type DeliveryMethod = "pickup" | "local_delivery" | "transport_company";
export type PaymentMethod = "on_receipt" | "card" | "bank_transfer" | "online";

export type OrderStatus =
  | "AWAITING_CONFIRMATION"
  | "CONFIRMED"
  | "READY"
  | "SHIPPED"
  | "COMPLETED"
  | "CANCELLED";

export type OrderCustomer = {
  name: string;
  phone: string;
  email?: string;
};

export type OrderItem = {
  productId: string;
  name: string;
  oem?: string;
  condition: ProductCondition;
  price: number;
  qty: number;
  image?: string;
};

export type Order = {
  id: string;
  number: string;
  customer: OrderCustomer;
  items: OrderItem[];
  subtotal: number;
  deliveryMethod: DeliveryMethod;
  deliveryAddress?: string;
  paymentMethod: PaymentMethod;
  status: OrderStatus;
  comment?: string;
  installRequested?: boolean;
  createdAt: string;
};

export type SelectedVehicle = {
  make: string;
  model?: string;
  generation?: string;
  modification?: string;
  label: string;
};
