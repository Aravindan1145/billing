import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, Category, Product, Invoice, ActivityLog } from './types';

interface AppState {
  // Auth
  currentUser: User | null;
  isAuthenticated: boolean;
  
  // Data
  users: User[];
  categories: Category[];
  products: Product[];
  invoices: Invoice[];
  activityLogs: ActivityLog[];
  
  // Actions - Auth
  login: (email: string, password: string, role: 'admin' | 'user') => boolean;
  logout: () => void;
  
  // Actions - Users
  addUser: (user: Omit<User, 'id' | 'createdAt'>) => void;
  updateUser: (id: string, data: Partial<User>) => void;
  resetUserPassword: (userId: string) => void;
  
  // Actions - Categories
  addCategory: (category: Omit<Category, 'id' | 'createdAt'>) => void;
  updateCategory: (id: string, data: Partial<Category>) => void;
  deleteCategory: (id: string) => void;
  
  // Actions - Products
  addProduct: (product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateProduct: (id: string, data: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  
  // Actions - Invoices
  addInvoice: (invoice: Omit<Invoice, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateInvoice: (id: string, data: Partial<Invoice>) => void;
  deleteInvoice: (id: string) => void;
  
  // Actions - Activity Logs
  logActivity: (log: Omit<ActivityLog, 'id' | 'createdAt'>) => void;
  
  // Getters
  getUserCategories: () => Category[];
  getUserProducts: () => Product[];
  getUserInvoices: () => Invoice[];
  getProductById: (id: string) => Product | undefined;
  getCategoryById: (id: string) => Category | undefined;
}

// Demo data
const demoAdmin: User = {
  id: 'admin-1',
  email: 'admin@billwise.com',
  name: 'System Administrator',
  phone: '+91 9876543210',
  role: 'admin',
  companyName: 'BillWise Solutions',
  address: '123 Tech Park, Bangalore',
  state: 'Karnataka',
  gstin: '29ABCDE1234F1Z5',
  pan: 'ABCDE1234F',
  createdAt: new Date('2024-01-01'),
  lastLogin: new Date(),
};

const demoUser: User = {
  id: 'user-1',
  email: 'demo@example.com',
  name: 'Rajesh Kumar',
  phone: '+91 9876543211',
  role: 'user',
  companyName: 'Kumar Electronics',
  address: '456 Market Street, Mumbai',
  state: 'Maharashtra',
  gstin: '27FGHIJ5678K2L6',
  pan: 'FGHIJ5678K',
  cin: 'U12345MH2020PTC123456',
  createdAt: new Date('2024-01-15'),
  lastLogin: new Date(),
};

const demoCategories: Category[] = [
  { id: 'cat-1', userId: 'user-1', name: 'Electronics', color: '#3B82F6', createdAt: new Date('2024-01-15') },
  { id: 'cat-2', userId: 'user-1', name: 'Accessories', color: '#10B981', createdAt: new Date('2024-01-15') },
  { id: 'cat-3', userId: 'user-1', name: 'Components', color: '#F59E0B', createdAt: new Date('2024-01-16') },
];

const demoProducts: Product[] = [
  { id: 'prod-1', userId: 'user-1', categoryId: 'cat-1', name: 'LED Television 55"', price: 45000, hsnCode: '8528', gstPercent: 18, stockQuantity: 25, sku: 'TV-LED-55', createdAt: new Date('2024-01-16'), updatedAt: new Date('2024-01-16') },
  { id: 'prod-2', userId: 'user-1', categoryId: 'cat-1', name: 'Washing Machine 7kg', price: 28000, hsnCode: '8450', gstPercent: 18, stockQuantity: 15, sku: 'WM-7KG', createdAt: new Date('2024-01-16'), updatedAt: new Date('2024-01-16') },
  { id: 'prod-3', userId: 'user-1', categoryId: 'cat-2', name: 'HDMI Cable 3m', price: 500, hsnCode: '8544', gstPercent: 18, stockQuantity: 100, sku: 'HDMI-3M', createdAt: new Date('2024-01-17'), updatedAt: new Date('2024-01-17') },
  { id: 'prod-4', userId: 'user-1', categoryId: 'cat-2', name: 'Wireless Mouse', price: 1200, hsnCode: '8471', gstPercent: 18, stockQuantity: 50, sku: 'MOUSE-WL', createdAt: new Date('2024-01-17'), updatedAt: new Date('2024-01-17') },
  { id: 'prod-5', userId: 'user-1', categoryId: 'cat-3', name: 'Capacitor Set', price: 350, hsnCode: '8532', gstPercent: 18, stockQuantity: 8, sku: 'CAP-SET', createdAt: new Date('2024-01-18'), updatedAt: new Date('2024-01-18') },
  { id: 'prod-6', userId: 'user-1', categoryId: 'cat-1', name: 'Refrigerator 320L', price: 35000, hsnCode: '8418', gstPercent: 18, stockQuantity: 12, sku: 'REF-320L', createdAt: new Date('2024-01-18'), updatedAt: new Date('2024-01-18') },
];

const demoInvoices: Invoice[] = [
  {
    id: 'inv-1',
    userId: 'user-1',
    invoiceNumber: 'INV/2412/00001',
    invoiceDate: new Date('2024-12-01'),
    dueDate: new Date('2024-12-15'),
    sellerName: 'Kumar Electronics',
    sellerAddress: '456 Market Street, Mumbai',
    sellerState: 'Maharashtra',
    sellerGstin: '27FGHIJ5678K2L6',
    sellerPan: 'FGHIJ5678K',
    sellerPhone: '+91 9876543211',
    sellerEmail: 'demo@example.com',
    buyerName: 'ABC Enterprises',
    buyerAddress: '789 Business Park, Mumbai',
    buyerState: 'Maharashtra',
    buyerGstin: '27KLMNO9012P3Q7',
    buyerPan: 'KLMNO9012P',
    reverseCharge: false,
    items: [
      { id: 'item-1', productId: 'prod-1', productName: 'LED Television 55"', hsnCode: '8528', quantity: 2, rate: 45000, discount: 1000, taxableValue: 89000, cgst: 8010, sgst: 8010, igst: 0, totalValue: 105020, gstPercent: 18 },
      { id: 'item-2', productId: 'prod-3', productName: 'HDMI Cable 3m', hsnCode: '8544', quantity: 4, rate: 500, discount: 0, taxableValue: 2000, cgst: 180, sgst: 180, igst: 0, totalValue: 2360, gstPercent: 18 },
    ],
    subtotal: 91000,
    totalCgst: 8190,
    totalSgst: 8190,
    totalIgst: 0,
    totalTax: 16380,
    roundOff: 0,
    grandTotal: 107380,
    status: 'paid',
    createdAt: new Date('2024-12-01'),
    updatedAt: new Date('2024-12-05'),
  },
  {
    id: 'inv-2',
    userId: 'user-1',
    invoiceNumber: 'INV/2412/00002',
    invoiceDate: new Date('2024-12-05'),
    dueDate: new Date('2024-12-20'),
    sellerName: 'Kumar Electronics',
    sellerAddress: '456 Market Street, Mumbai',
    sellerState: 'Maharashtra',
    sellerGstin: '27FGHIJ5678K2L6',
    sellerPan: 'FGHIJ5678K',
    sellerPhone: '+91 9876543211',
    sellerEmail: 'demo@example.com',
    buyerName: 'XYZ Traders',
    buyerAddress: '321 Commercial Complex, Delhi',
    buyerState: 'Delhi',
    buyerGstin: '07RSTUV3456W4X8',
    buyerPan: 'RSTUV3456W',
    reverseCharge: false,
    items: [
      { id: 'item-3', productId: 'prod-2', productName: 'Washing Machine 7kg', hsnCode: '8450', quantity: 1, rate: 28000, discount: 500, taxableValue: 27500, cgst: 0, sgst: 0, igst: 4950, totalValue: 32450, gstPercent: 18 },
      { id: 'item-4', productId: 'prod-6', productName: 'Refrigerator 320L', hsnCode: '8418', quantity: 1, rate: 35000, discount: 0, taxableValue: 35000, cgst: 0, sgst: 0, igst: 6300, totalValue: 41300, gstPercent: 18 },
    ],
    subtotal: 62500,
    totalCgst: 0,
    totalSgst: 0,
    totalIgst: 11250,
    totalTax: 11250,
    roundOff: 0,
    grandTotal: 73750,
    status: 'sent',
    createdAt: new Date('2024-12-05'),
    updatedAt: new Date('2024-12-05'),
  },
  {
    id: 'inv-3',
    userId: 'user-1',
    invoiceNumber: 'INV/2412/00003',
    invoiceDate: new Date('2024-12-08'),
    dueDate: new Date('2024-12-22'),
    sellerName: 'Kumar Electronics',
    sellerAddress: '456 Market Street, Mumbai',
    sellerState: 'Maharashtra',
    sellerGstin: '27FGHIJ5678K2L6',
    sellerPan: 'FGHIJ5678K',
    sellerPhone: '+91 9876543211',
    sellerEmail: 'demo@example.com',
    buyerName: 'PQR Solutions',
    buyerAddress: '567 Tech Hub, Pune',
    buyerState: 'Maharashtra',
    buyerGstin: '27WXYZ67890A1B2',
    buyerPan: 'WXYZ67890A',
    reverseCharge: false,
    items: [
      { id: 'item-5', productId: 'prod-4', productName: 'Wireless Mouse', hsnCode: '8471', quantity: 10, rate: 1200, discount: 200, taxableValue: 11800, cgst: 1062, sgst: 1062, igst: 0, totalValue: 13924, gstPercent: 18 },
    ],
    subtotal: 11800,
    totalCgst: 1062,
    totalSgst: 1062,
    totalIgst: 0,
    totalTax: 2124,
    roundOff: -0.24,
    grandTotal: 13924,
    status: 'overdue',
    createdAt: new Date('2024-12-08'),
    updatedAt: new Date('2024-12-08'),
  },
];

const generateId = () => Math.random().toString(36).substring(2, 11);

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      currentUser: null,
      isAuthenticated: false,
      users: [demoAdmin, demoUser],
      categories: demoCategories,
      products: demoProducts,
      invoices: demoInvoices,
      activityLogs: [],

      login: (email, password, role) => {
        const users = get().users;
        const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.role === role);
        
        if (user && password === 'demo123') {
          const updatedUser = { ...user, lastLogin: new Date() };
          set(state => ({
            currentUser: updatedUser,
            isAuthenticated: true,
            users: state.users.map(u => u.id === user.id ? updatedUser : u),
          }));
          get().logActivity({
            userId: user.id,
            action: 'login',
            description: `${user.name} logged in`,
          });
          return true;
        }
        return false;
      },

      logout: () => {
        const user = get().currentUser;
        if (user) {
          get().logActivity({
            userId: user.id,
            action: 'logout',
            description: `${user.name} logged out`,
          });
        }
        set({ currentUser: null, isAuthenticated: false });
      },

      addUser: (userData) => {
        const newUser: User = {
          ...userData,
          id: generateId(),
          createdAt: new Date(),
        };
        set(state => ({ users: [...state.users, newUser] }));
      },

      updateUser: (id, data) => {
        set(state => ({
          users: state.users.map(u => u.id === id ? { ...u, ...data } : u),
          currentUser: state.currentUser?.id === id ? { ...state.currentUser, ...data } : state.currentUser,
        }));
      },

      resetUserPassword: (userId) => {
        // In this demo, password is checked against 'demo123' in the login function
        // This function logs the reset action for audit purposes
        const user = get().users.find(u => u.id === userId);
        if (user) {
          get().logActivity({
            userId: get().currentUser?.id || 'admin',
            action: 'password_reset',
            description: `Password reset for user "${user.name}" (${user.email})`,
          });
        }
      },

      addCategory: (categoryData) => {
        const newCategory: Category = {
          ...categoryData,
          id: generateId(),
          createdAt: new Date(),
        };
        set(state => ({ categories: [...state.categories, newCategory] }));
        get().logActivity({
          userId: categoryData.userId,
          action: 'category_added',
          description: `Category "${categoryData.name}" added`,
        });
      },

      updateCategory: (id, data) => {
        set(state => ({
          categories: state.categories.map(c => c.id === id ? { ...c, ...data } : c),
        }));
      },

      deleteCategory: (id) => {
        const category = get().categories.find(c => c.id === id);
        if (category) {
          set(state => ({
            categories: state.categories.filter(c => c.id !== id),
          }));
          get().logActivity({
            userId: category.userId,
            action: 'category_deleted',
            description: `Category "${category.name}" deleted`,
          });
        }
      },

      addProduct: (productData) => {
        const newProduct: Product = {
          ...productData,
          id: generateId(),
          createdAt: new Date(),
          updatedAt: new Date(),
        };
        set(state => ({ products: [...state.products, newProduct] }));
        get().logActivity({
          userId: productData.userId,
          action: 'product_added',
          description: `Product "${productData.name}" added`,
        });
      },

      updateProduct: (id, data) => {
        set(state => ({
          products: state.products.map(p => p.id === id ? { ...p, ...data, updatedAt: new Date() } : p),
        }));
        const product = get().products.find(p => p.id === id);
        if (product) {
          get().logActivity({
            userId: product.userId,
            action: 'product_edited',
            description: `Product "${product.name}" updated`,
          });
        }
      },

      deleteProduct: (id) => {
        const product = get().products.find(p => p.id === id);
        if (product) {
          set(state => ({
            products: state.products.filter(p => p.id !== id),
          }));
          get().logActivity({
            userId: product.userId,
            action: 'product_deleted',
            description: `Product "${product.name}" deleted`,
          });
        }
      },

      addInvoice: (invoiceData) => {
        const newInvoice: Invoice = {
          ...invoiceData,
          id: generateId(),
          createdAt: new Date(),
          updatedAt: new Date(),
        };
        set(state => ({ invoices: [...state.invoices, newInvoice] }));
        get().logActivity({
          userId: invoiceData.userId,
          action: 'invoice_created',
          description: `Invoice "${invoiceData.invoiceNumber}" created`,
          metadata: { invoiceId: newInvoice.id, grandTotal: invoiceData.grandTotal },
        });
      },

      updateInvoice: (id, data) => {
        set(state => ({
          invoices: state.invoices.map(i => i.id === id ? { ...i, ...data, updatedAt: new Date() } : i),
        }));
        const invoice = get().invoices.find(i => i.id === id);
        if (invoice) {
          if (data.status && data.status !== invoice.status) {
            get().logActivity({
              userId: invoice.userId,
              action: 'payment_updated',
              description: `Invoice "${invoice.invoiceNumber}" status changed to ${data.status}`,
            });
          } else {
            get().logActivity({
              userId: invoice.userId,
              action: 'invoice_edited',
              description: `Invoice "${invoice.invoiceNumber}" updated`,
            });
          }
        }
      },

      deleteInvoice: (id) => {
        const invoice = get().invoices.find(i => i.id === id);
        if (invoice) {
          set(state => ({
            invoices: state.invoices.filter(i => i.id !== id),
          }));
          get().logActivity({
            userId: invoice.userId,
            action: 'invoice_deleted',
            description: `Invoice "${invoice.invoiceNumber}" deleted`,
          });
        }
      },

      logActivity: (logData) => {
        const newLog: ActivityLog = {
          ...logData,
          id: generateId(),
          createdAt: new Date(),
        };
        set(state => ({ activityLogs: [newLog, ...state.activityLogs].slice(0, 500) }));
      },

      getUserCategories: () => {
        const user = get().currentUser;
        if (!user) return [];
        return get().categories.filter(c => c.userId === user.id);
      },

      getUserProducts: () => {
        const user = get().currentUser;
        if (!user) return [];
        return get().products.filter(p => p.userId === user.id);
      },

      getUserInvoices: () => {
        const user = get().currentUser;
        if (!user) return [];
        return get().invoices.filter(i => i.userId === user.id);
      },

      getProductById: (id) => get().products.find(p => p.id === id),
      getCategoryById: (id) => get().categories.find(c => c.id === id),
    }),
    {
      name: 'billwise-storage',
    }
  )
);
