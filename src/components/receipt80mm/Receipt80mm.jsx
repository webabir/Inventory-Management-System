import Barcode from 'react-barcode';
import './Receipt80mm.css';

export default function Receipt80mm({ order }) {
    if (!order) return null;
  
    const { invoiceNo, createdAt, items, summary } = order;
    const formattedDate = new Date(createdAt).toLocaleString();

    const barcodeValue = String(order.invoiceNo || "").trim();
  
    return (
      <div className="receipt-80mm">
        <div className="receipt-center">
          <div style={{ fontSize: "15px", fontWeight: "700" }}>MY STORE POS</div>
          <div>Counter 1 · Khulna</div>
          <div style={{ fontSize: "11px" }}>{formattedDate}</div>
          <div style={{ fontSize: "11px" }}>Invoice: {invoiceNo}</div>
        </div>
  
        <div className="receipt-divider" />
  
        <table className="receipt-table">
          <thead>
            <tr>
              <th>Item</th>
              <th>Qty</th>
              <th>Rate</th>
              <th>Amt</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td>{item.name}</td>
                <td>{item.qty}</td>
                <td>{item.price}</td>
                <td>{item.price * item.qty}</td>
              </tr>
            ))}
          </tbody>
        </table>
  
        <div className="receipt-divider" />
  
        <div className="receipt-row">
          <span>Subtotal</span>
          <span>৳ {summary.subTotal}</span>
        </div>
  
        {summary.totalDiscount > 0 && (
          <div className="receipt-row">
            <span>Discount</span>
            <span>-৳ {summary.totalDiscount}</span>
          </div>
        )}
  
        <div className="receipt-row">
          <span>VAT ({summary.vatPercent}%)</span>
          <span>৳ {summary.vatAmount}</span>
        </div>
  
        <div className="receipt-divider" />
  
        <div className="receipt-row receipt-grand-total">
          <span>Total</span>
          <span>৳ {summary.grandTotal}</span>
        </div>
  
        <div className="receipt-row" style={{ marginTop: "4px" }}>
          <span>Method</span>
          <span>{summary.paymentMethod || "Cash"}</span>
        </div>
  
        <div className="receipt-row">
          <span>Money Received</span>
          <span>৳ {summary.paymentReceived}</span>
        </div>
        
        {summary.returnAmount > 0 && (
          <div className="receipt-row">
            <span>Money Return</span>
            <span>৳ {summary.returnAmount}</span>
          </div>
        )}
        
  
        {summary.dueAmount > 0 && (
          <div className="receipt-row">
            <span>Due</span>
            <span>৳ {summary.dueAmount}</span>
          </div>
        )}
  
        <div className="receipt-divider" />
        
        <div className="pos-barcode-box">
          <Barcode
            value={barcodeValue}
            format="CODE128"
            width={0.8}
            height={30}
            margin={0}
            displayValue={false}
            background="#ffffff"
            lineColor="#000000"
          />
        </div>
       
        
        <div className="receipt-center" style={{ fontSize: "11px" }}>
          Thank you for shopping with us!
        </div>
      </div>
    );
  }