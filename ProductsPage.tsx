// User types
export interface User {
  id: string;
  email: string;
  name: string;
  phone: string;
  role: 'admin' | 'user';
  companyName: string;
  address: string;
  state: string;
  gstin: string;
  pan: string;
  cin?: string;
  createdAt: Date;
  lastLogin?: Date;
}

// Category types
export interface Category {
  id: string;
  userId: string;
  name: string;
  color?: string;
  createdAt: Date;
}

// Product types
export interface Product {
  id: string;
  userId: string;
  categoryId: string;
  name: string;
  price: number;
  hsnCode: string;
  gstPercent: number;
  stockQuantity: number;
  sku: string;
  createdAt: Date;
  updatedAt: Date;
}

// Invoice types
export interface InvoiceItem {
  id: string;
  productId: string;
  productName: string;
  hsnCode: string;
  quantity: number;
  rate: number;
  discount: number;
  taxableValue: number;
  cgst: number;
  sgst: number;
  igst: number;
  totalValue: number;
  gstPercent: number;
}

export interface Invoice {
  id: string;
  userId: string;
  invoiceNumber: string;
  invoiceDate: Date;
  dueDate: Date;
  
  // Company logo
  logo?: string;
  
  // Seller details
  sellerName: string;
  sellerAddress: string;
  sellerState: string;
  sellerGstin: string;
  sellerPan: string;
  sellerCin?: string;
  sellerPhone: string;
  sellerEmail: string;
  
  // Buyer details
  buyerName: string;
  buyerAddress: string;
  buyerState: string;
  buyerGstin: string;
  buyerPan: string;
  
  // Invoice metadata
  ewayBill?: string;
  reverseCharge: boolean;
  transportMode?: string;
  vehicleNumber?: string;
  
  // Items
  items: InvoiceItem[];
  
  // Totals
  subtotal: number;
  totalCgst: number;
  totalSgst: number;
  totalIgst: number;
  totalTax: number;
  roundOff: number;
  grandTotal: number;
  
  // Status
  status: 'draft' | 'sent' | 'paid' | 'overdue' | 'cancelled';
  createdAt: Date;
  updatedAt: Date;
}

// Activity Log
export interface ActivityLog {
  id: string;
  userId: string;
  action: 'invoice_created' | 'invoice_edited' | 'invoice_deleted' | 'payment_updated' | 'product_added' | 'product_edited' | 'product_deleted' | 'category_added' | 'category_deleted' | 'login' | 'logout' | 'password_reset';
  description: string;
  metadata?: Record<string, any>;
  createdAt: Date;
}

// Analytics types
export interface RevenueData {
  date: string;
  revenue: number;
  invoiceCount: number;
}

export interface ProductPerformance {
  productId: string;
  productName: string;
  totalQuantity: number;
  totalRevenue: number;
}

export interface CategoryBreakdown {
  categoryId: string;
  categoryName: string;
  revenue: number;
  percentage: number;
}

export interface GstSummary {
  totalCgst: number;
  totalSgst: number;
  totalIgst: number;
  totalTax: number;
}

// Indian States
export const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand',
  'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
  'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
  'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
  'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Andaman and Nicobar Islands', 'Chandigarh', 'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi', 'Jammu and Kashmir', 'Ladakh', 'Lakshadweep', 'Puducherry'
] as const;

export type IndianState = typeof INDIAN_STATES[number];
