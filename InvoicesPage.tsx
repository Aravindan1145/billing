// GST Calculation Functions

export function calculateTaxableValue(quantity: number, rate: number, discount: number = 0): number {
  const gross = quantity * rate;
  const taxable = gross - discount;
  return Number(taxable.toFixed(2));
}

export function calculateTax(taxableValue: number, gstPercent: number): number {
  return Number((taxableValue * (gstPercent / 100)).toFixed(2));
}

export function calculateTotal(taxableValue: number, taxAmount: number): number {
  return Number((taxableValue + taxAmount).toFixed(2));
}

export interface GSTBreakdown {
  cgst: number;
  sgst: number;
  igst: number;
}

export function applyGSTLogic(
  sellerState: string,
  buyerState: string,
  gstPercent: number,
  taxableValue: number
): GSTBreakdown {
  const taxAmount = calculateTax(taxableValue, gstPercent);
  
  if (sellerState.toLowerCase() === buyerState.toLowerCase()) {
    // Intra-state: Split into CGST and SGST
    return {
      cgst: Number((taxAmount / 2).toFixed(2)),
      sgst: Number((taxAmount / 2).toFixed(2)),
      igst: 0,
    };
  } else {
    // Inter-state: Apply IGST
    return {
      cgst: 0,
      sgst: 0,
      igst: taxAmount,
    };
  }
}

// Invoice Number Generation
export function generateInvoiceNumber(prefix: string = 'INV', lastNumber: number = 0): string {
  const nextNumber = lastNumber + 1;
  const year = new Date().getFullYear().toString().slice(-2);
  const month = (new Date().getMonth() + 1).toString().padStart(2, '0');
  return `${prefix}/${year}${month}/${nextNumber.toString().padStart(5, '0')}`;
}

// Round off calculation
export function calculateRoundOff(amount: number): { roundOff: number; roundedAmount: number } {
  const roundedAmount = Math.round(amount);
  const roundOff = Number((roundedAmount - amount).toFixed(2));
  return { roundOff, roundedAmount };
}

// Analytics Calculations
export function calculateMonthlyRevenue(invoices: { grandTotal: number; invoiceDate: Date }[]): Record<string, number> {
  return invoices.reduce((acc, invoice) => {
    const monthYear = new Date(invoice.invoiceDate).toLocaleString('en-IN', { month: 'short', year: 'numeric' });
    acc[monthYear] = (acc[monthYear] || 0) + invoice.grandTotal;
    return acc;
  }, {} as Record<string, number>);
}

export function groupByCategory(
  invoices: { items: { productId: string; totalValue: number }[] }[],
  productCategoryMap: Record<string, { categoryId: string; categoryName: string }>
): Record<string, { categoryName: string; revenue: number }> {
  const result: Record<string, { categoryName: string; revenue: number }> = {};
  
  invoices.forEach(invoice => {
    invoice.items.forEach(item => {
      const category = productCategoryMap[item.productId];
      if (category) {
        if (!result[category.categoryId]) {
          result[category.categoryId] = { categoryName: category.categoryName, revenue: 0 };
        }
        result[category.categoryId].revenue += item.totalValue;
      }
    });
  });
  
  return result;
}

export function findTopProducts(
  invoices: { items: { productId: string; productName: string; quantity: number; totalValue: number }[] }[],
  limit: number = 5
): { productId: string; productName: string; totalQuantity: number; totalRevenue: number }[] {
  const productMap: Record<string, { productName: string; totalQuantity: number; totalRevenue: number }> = {};
  
  invoices.forEach(invoice => {
    invoice.items.forEach(item => {
      if (!productMap[item.productId]) {
        productMap[item.productId] = { productName: item.productName, totalQuantity: 0, totalRevenue: 0 };
      }
      productMap[item.productId].totalQuantity += item.quantity;
      productMap[item.productId].totalRevenue += item.totalValue;
    });
  });
  
  return Object.entries(productMap)
    .map(([productId, data]) => ({ productId, ...data }))
    .sort((a, b) => b.totalRevenue - a.totalRevenue)
    .slice(0, limit);
}

export function computeGSTSummary(invoices: { totalCgst: number; totalSgst: number; totalIgst: number }[]): {
  totalCgst: number;
  totalSgst: number;
  totalIgst: number;
  totalTax: number;
} {
  const summary = invoices.reduce(
    (acc, invoice) => ({
      totalCgst: acc.totalCgst + invoice.totalCgst,
      totalSgst: acc.totalSgst + invoice.totalSgst,
      totalIgst: acc.totalIgst + invoice.totalIgst,
    }),
    { totalCgst: 0, totalSgst: 0, totalIgst: 0 }
  );
  
  return {
    ...summary,
    totalTax: summary.totalCgst + summary.totalSgst + summary.totalIgst,
  };
}

export function generateDailySalesTrend(
  invoices: { grandTotal: number; invoiceDate: Date }[],
  days: number = 30
): { date: string; revenue: number }[] {
  const result: Record<string, number> = {};
  const today = new Date();
  
  // Initialize last N days with 0
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];
    result[dateStr] = 0;
  }
  
  // Fill in actual data
  invoices.forEach(invoice => {
    const dateStr = new Date(invoice.invoiceDate).toISOString().split('T')[0];
    if (result[dateStr] !== undefined) {
      result[dateStr] += invoice.grandTotal;
    }
  });
  
  return Object.entries(result).map(([date, revenue]) => ({ date, revenue: Number(revenue.toFixed(2)) }));
}

export function computeInventoryMovement(products: { id: string; name: string; stockQuantity: number }[]): {
  lowStock: typeof products;
  outOfStock: typeof products;
} {
  const lowStock = products.filter(p => p.stockQuantity > 0 && p.stockQuantity <= 10);
  const outOfStock = products.filter(p => p.stockQuantity === 0);
  
  return { lowStock, outOfStock };
}

// Format currency for Indian Rupees
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
  }).format(amount);
}

// Convert number to words (for Indian numbering system)
export function numberToWords(num: number): string {
  const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];
  const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
  const teens = ['Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
  
  if (num === 0) return 'Zero';
  
  const convertLessThanThousand = (n: number): string => {
    if (n === 0) return '';
    if (n < 10) return ones[n];
    if (n < 20) return teens[n - 10];
    if (n < 100) return tens[Math.floor(n / 10)] + (n % 10 !== 0 ? ' ' + ones[n % 10] : '');
    return ones[Math.floor(n / 100)] + ' Hundred' + (n % 100 !== 0 ? ' ' + convertLessThanThousand(n % 100) : '');
  };
  
  const rupees = Math.floor(num);
  const paise = Math.round((num - rupees) * 100);
  
  let result = '';
  
  if (rupees >= 10000000) {
    result += convertLessThanThousand(Math.floor(rupees / 10000000)) + ' Crore ';
    num = rupees % 10000000;
  }
  if (rupees >= 100000) {
    result += convertLessThanThousand(Math.floor((rupees % 10000000) / 100000)) + ' Lakh ';
  }
  if (rupees >= 1000) {
    result += convertLessThanThousand(Math.floor((rupees % 100000) / 1000)) + ' Thousand ';
  }
  result += convertLessThanThousand(rupees % 1000);
  
  result = result.trim() + ' Rupees';
  
  if (paise > 0) {
    result += ' and ' + convertLessThanThousand(paise) + ' Paise';
  }
  
  return result + ' Only';
}
