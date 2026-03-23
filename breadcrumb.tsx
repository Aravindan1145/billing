import { Invoice } from "@/lib/types";
import { formatCurrency } from "@/lib/calculations";

interface PrintableInvoiceProps {
  invoice: Invoice;
  logoUrl?: string;
}

const numberToWords = (num: number): string => {
  const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
  const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

  if (num === 0) return 'Zero';

  const convertLessThanThousand = (n: number): string => {
    if (n < 20) return ones[n];
    if (n < 100) return tens[Math.floor(n / 10)] + (n % 10 ? ' ' + ones[n % 10] : '');
    return ones[Math.floor(n / 100)] + ' Hundred' + (n % 100 ? ' ' + convertLessThanThousand(n % 100) : '');
  };

  const crore = Math.floor(num / 10000000);
  const lakh = Math.floor((num % 10000000) / 100000);
  const thousand = Math.floor((num % 100000) / 1000);
  const remainder = Math.floor(num % 1000);
  const paise = Math.round((num % 1) * 100);

  let result = '';
  if (crore) result += convertLessThanThousand(crore) + ' Crore ';
  if (lakh) result += convertLessThanThousand(lakh) + ' Lakh ';
  if (thousand) result += convertLessThanThousand(thousand) + ' Thousand ';
  if (remainder) result += convertLessThanThousand(remainder);
  if (paise) result += ' and ' + convertLessThanThousand(paise) + ' Paise';

  return result.trim() + ' Only';
};

const PrintableInvoice = ({ invoice, logoUrl }: PrintableInvoiceProps) => {
  const isInterState = invoice.sellerState !== invoice.buyerState;

  return (
    <div className="printable-invoice bg-white text-black p-6 max-w-[210mm] mx-auto" style={{ fontFamily: 'Arial, sans-serif' }}>
      {/* Header */}
      <div className="border-2 border-black">
        {/* Company Header */}
        <div className="border-b-2 border-black p-4">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              {logoUrl && (
                <img src={logoUrl} alt="Company Logo" className="h-16 w-16 object-contain" />
              )}
              <div>
                <h1 className="text-2xl font-bold">{invoice.sellerName}</h1>
                <p className="text-sm">{invoice.sellerAddress}</p>
                <p className="text-sm">State: {invoice.sellerState}</p>
              </div>
            </div>
            <div className="text-right text-sm">
              <p><strong>GSTIN:</strong> {invoice.sellerGstin}</p>
              <p><strong>PAN:</strong> {invoice.sellerPan}</p>
              {invoice.sellerCin && <p><strong>CIN:</strong> {invoice.sellerCin}</p>}
              <p><strong>Phone:</strong> {invoice.sellerPhone}</p>
              <p><strong>Email:</strong> {invoice.sellerEmail}</p>
            </div>
          </div>
        </div>

        {/* Tax Invoice Title */}
        <div className="bg-gray-100 border-b-2 border-black py-2 text-center">
          <h2 className="text-xl font-bold">TAX INVOICE</h2>
        </div>

        {/* Invoice Details Row */}
        <div className="grid grid-cols-2 border-b-2 border-black text-sm">
          <div className="border-r-2 border-black p-3 space-y-1">
            <p><strong>Invoice No:</strong> {invoice.invoiceNumber}</p>
            <p><strong>Invoice Date:</strong> {new Date(invoice.invoiceDate).toLocaleDateString('en-IN')}</p>
            <p><strong>Due Date:</strong> {new Date(invoice.dueDate).toLocaleDateString('en-IN')}</p>
            {invoice.ewayBill && <p><strong>E-Way Bill:</strong> {invoice.ewayBill}</p>}
          </div>
          <div className="p-3 space-y-1">
            <p><strong>Reverse Charge:</strong> {invoice.reverseCharge ? 'Yes' : 'No'}</p>
            {invoice.transportMode && <p><strong>Transport Mode:</strong> {invoice.transportMode}</p>}
            {invoice.vehicleNumber && <p><strong>Vehicle No:</strong> {invoice.vehicleNumber}</p>}
          </div>
        </div>

        {/* Buyer Details */}
        <div className="border-b-2 border-black p-3">
          <h3 className="font-bold text-sm mb-2">Bill To:</h3>
          <div className="text-sm">
            <p className="font-semibold">{invoice.buyerName}</p>
            <p>{invoice.buyerAddress}</p>
            <p>State: {invoice.buyerState}</p>
            <p><strong>GSTIN:</strong> {invoice.buyerGstin} | <strong>PAN:</strong> {invoice.buyerPan}</p>
          </div>
        </div>

        {/* Items Table */}
        <div className="border-b-2 border-black">
          <table className="w-full text-xs">
            <thead>
              <tr className="bg-gray-100 border-b border-black">
                <th className="border-r border-black p-2 text-left">S.No</th>
                <th className="border-r border-black p-2 text-left">Description</th>
                <th className="border-r border-black p-2 text-center">HSN</th>
                <th className="border-r border-black p-2 text-right">Qty</th>
                <th className="border-r border-black p-2 text-right">Rate</th>
                <th className="border-r border-black p-2 text-right">Disc.</th>
                <th className="border-r border-black p-2 text-right">Taxable</th>
                {isInterState ? (
                  <th className="border-r border-black p-2 text-right">IGST</th>
                ) : (
                  <>
                    <th className="border-r border-black p-2 text-right">CGST</th>
                    <th className="border-r border-black p-2 text-right">SGST</th>
                  </>
                )}
                <th className="p-2 text-right">Total</th>
              </tr>
            </thead>
            <tbody>
              {invoice.items.map((item, index) => (
                <tr key={item.id} className="border-b border-black">
                  <td className="border-r border-black p-2">{index + 1}</td>
                  <td className="border-r border-black p-2">{item.productName}</td>
                  <td className="border-r border-black p-2 text-center">{item.hsnCode}</td>
                  <td className="border-r border-black p-2 text-right">{item.quantity}</td>
                  <td className="border-r border-black p-2 text-right">{formatCurrency(item.rate)}</td>
                  <td className="border-r border-black p-2 text-right">{formatCurrency(item.discount)}</td>
                  <td className="border-r border-black p-2 text-right">{formatCurrency(item.taxableValue)}</td>
                  {isInterState ? (
                    <td className="border-r border-black p-2 text-right">
                      {formatCurrency(item.igst)}
                      <br />
                      <span className="text-[10px]">({item.gstPercent}%)</span>
                    </td>
                  ) : (
                    <>
                      <td className="border-r border-black p-2 text-right">
                        {formatCurrency(item.cgst)}
                        <br />
                        <span className="text-[10px]">({item.gstPercent / 2}%)</span>
                      </td>
                      <td className="border-r border-black p-2 text-right">
                        {formatCurrency(item.sgst)}
                        <br />
                        <span className="text-[10px]">({item.gstPercent / 2}%)</span>
                      </td>
                    </>
                  )}
                  <td className="p-2 text-right font-medium">{formatCurrency(item.totalValue)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Totals Section */}
        <div className="grid grid-cols-2 border-b-2 border-black">
          <div className="border-r-2 border-black p-3">
            <h4 className="font-bold text-sm mb-2">Amount in Words:</h4>
            <p className="text-sm italic">{numberToWords(invoice.grandTotal)}</p>
          </div>
          <div className="p-3 text-sm">
            <div className="space-y-1">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span>{formatCurrency(invoice.subtotal)}</span>
              </div>
              {isInterState ? (
                <div className="flex justify-between">
                  <span>IGST:</span>
                  <span>{formatCurrency(invoice.totalIgst)}</span>
                </div>
              ) : (
                <>
                  <div className="flex justify-between">
                    <span>CGST:</span>
                    <span>{formatCurrency(invoice.totalCgst)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>SGST:</span>
                    <span>{formatCurrency(invoice.totalSgst)}</span>
                  </div>
                </>
              )}
              {invoice.roundOff !== 0 && (
                <div className="flex justify-between">
                  <span>Round Off:</span>
                  <span>{invoice.roundOff > 0 ? '+' : ''}{formatCurrency(invoice.roundOff)}</span>
                </div>
              )}
              <div className="flex justify-between font-bold text-base border-t border-black pt-2 mt-2">
                <span>Grand Total:</span>
                <span>{formatCurrency(invoice.grandTotal)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tax Summary */}
        <div className="border-b-2 border-black p-3">
          <h4 className="font-bold text-sm mb-2">Tax Summary</h4>
          <table className="w-full text-xs">
            <thead>
              <tr className="bg-gray-100 border-b border-black">
                <th className="border-r border-black p-1 text-left">HSN</th>
                <th className="border-r border-black p-1 text-right">Taxable Value</th>
                <th className="border-r border-black p-1 text-center">GST Rate</th>
                {isInterState ? (
                  <th className="border-r border-black p-1 text-right">IGST</th>
                ) : (
                  <>
                    <th className="border-r border-black p-1 text-right">CGST</th>
                    <th className="border-r border-black p-1 text-right">SGST</th>
                  </>
                )}
                <th className="p-1 text-right">Total Tax</th>
              </tr>
            </thead>
            <tbody>
              {invoice.items.map((item) => (
                <tr key={item.id} className="border-b border-black">
                  <td className="border-r border-black p-1">{item.hsnCode}</td>
                  <td className="border-r border-black p-1 text-right">{formatCurrency(item.taxableValue)}</td>
                  <td className="border-r border-black p-1 text-center">{item.gstPercent}%</td>
                  {isInterState ? (
                    <td className="border-r border-black p-1 text-right">{formatCurrency(item.igst)}</td>
                  ) : (
                    <>
                      <td className="border-r border-black p-1 text-right">{formatCurrency(item.cgst)}</td>
                      <td className="border-r border-black p-1 text-right">{formatCurrency(item.sgst)}</td>
                    </>
                  )}
                  <td className="p-1 text-right">{formatCurrency(item.cgst + item.sgst + item.igst)}</td>
                </tr>
              ))}
              <tr className="font-bold bg-gray-50">
                <td className="border-r border-black p-1">Total</td>
                <td className="border-r border-black p-1 text-right">{formatCurrency(invoice.subtotal)}</td>
                <td className="border-r border-black p-1"></td>
                {isInterState ? (
                  <td className="border-r border-black p-1 text-right">{formatCurrency(invoice.totalIgst)}</td>
                ) : (
                  <>
                    <td className="border-r border-black p-1 text-right">{formatCurrency(invoice.totalCgst)}</td>
                    <td className="border-r border-black p-1 text-right">{formatCurrency(invoice.totalSgst)}</td>
                  </>
                )}
                <td className="p-1 text-right">{formatCurrency(invoice.totalTax)}</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Bank Details & Signature */}
        <div className="grid grid-cols-2">
          <div className="border-r-2 border-black p-3">
            <h4 className="font-bold text-sm mb-2">Bank Details:</h4>
            <div className="text-xs space-y-1">
              <p><strong>Bank Name:</strong> ____________________</p>
              <p><strong>A/C No:</strong> ____________________</p>
              <p><strong>IFSC:</strong> ____________________</p>
              <p><strong>Branch:</strong> ____________________</p>
            </div>
          </div>
          <div className="p-3 flex flex-col justify-between">
            <div className="text-right">
              <p className="font-bold text-sm">For {invoice.sellerName}</p>
            </div>
            <div className="text-right mt-12">
              <div className="border-t border-black inline-block pt-1">
                <p className="text-xs">Authorized Signatory</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t-2 border-black p-2 text-center text-xs bg-gray-50">
          <p>This is a computer generated invoice</p>
        </div>
      </div>
    </div>
  );
};

export default PrintableInvoice;
