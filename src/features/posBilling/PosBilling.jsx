
import "./PosBilling.css";

const CATEGORIES = ["All", "Grocery", "Dairy", "Household"];

const PRODUCTS = [
  { id: 1, letter: "M", name: "Miniket Rice 5kg", price: 420 },
  { id: 2, letter: "S", name: "Soybean Oil 2L", price: 380 },
  { id: 3, letter: "F", name: "Fresh Milk 1L", price: 95 },
  { id: 4, letter: "S", name: "Sugar 1kg", price: 130 },
  { id: 5, letter: "E", name: "Eggs (dozen)", price: 150 },
  { id: 6, letter: "T", name: "Tea 400g", price: 260 },
  { id: 7, letter: "S", name: "Soap 100g", price: 45 },
  { id: 8, letter: "B", name: "Biscuit Pack", price: 30 },
  { id: 9, letter: "R", name: "Red Onion 1kg", price: 70 },
  { id: 10, letter: "L", name: "Lentil 1kg", price: 140 },
  { id: 11, letter: "S", name: "Shampoo 180ml", price: 210 },
  { id: 12, letter: "D", name: "Detergent 1kg", price: 190 },
];

const INVOICE_ITEMS = [
  { id: 1, name: "Miniket Rice 5kg", qty: 2, price: 420, total: 840 },
  { id: 2, name: "Fresh Milk 1L", qty: 3, price: 95, total: 285 },
  { id: 3, name: "Sugar 1kg", qty: 1, price: 130, total: 130 },
];

const PAYMENT_METHODS = ["Cash", "bKash", "Nagad", "Card", "Split"];

export default function PosBilling() {
  return (
    <div className="pos-screen container-fluid py-3">
      <div className="row g-3 align-items-stretch">
        {/* Left Column: Counter, Search, Category Pills & Product Grid */}
        <div className="col-lg-8">
          <div className="pos-left-panel">
            <h4 className="pos-counter-title mb-3">Counter 1</h4>

            {/* Top Bar: Search Input + Category Pills */}
            <div className="pos-toolbar d-flex flex-wrap align-items-center gap-2 mb-3">
              <input
                type="text"
                className="form-control pos-search-input"
                placeholder="Scan barcode or search product / SKU (F2)"
                readOnly
              />

              <div className="pos-category-bar d-flex align-items-center gap-2 flex-wrap">
                {CATEGORIES.map((category, idx) => (
                  <button
                    key={category}
                    type="button"
                    className={`pos-category-pill ${idx === 0 ? "is-active" : ""}`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            {/* 4-Column Product Grid */}
            <div className="row g-3">
              {PRODUCTS.map((item) => (
                <div key={item.id} className="col-6 col-sm-4 col-md-3">
                  <div className="pos-tile-card">
                    <div className="pos-letter-box">{item.letter}</div>
                    <div className="pos-tile-name">{item.name}</div>
                    <div className="pos-tile-price">৳ {item.price}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Invoice & Billing Summary */}
        <div className="col-lg-4">
          <div className="pos-invoice-panel d-flex flex-column justify-content-between h-100">
            <div>
              {/* Invoice Header */}
              <div className="pos-invoice-top d-flex justify-content-between align-items-start pb-3 mb-3">
                <div>
                  <div className="pos-invoice-meta">
                    Invoice #INV-00427 · Customer: Walk-in{" "}
                    <span className="pos-caret">▾</span>
                  </div>
                  <div className="pos-invoice-points">Points: 120</div>
                </div>
                <button type="button" className="pos-more-btn" aria-label="More options">
                  ·
                </button>
              </div>

              {/* Line Items Table with Qty Controls & Remove Option */}
              <div className="table-responsive mb-3">
                <table className="table pos-items-table mb-0">
                  <thead>
                    <tr>
                      <th>ITEM</th>
                      <th>QTY</th>
                      <th>PRICE</th>
                      <th className="text-end">TOTAL</th>
                      <th className="text-end" aria-label="Remove"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {INVOICE_ITEMS.map((row) => (
                      <tr key={row.id}>
                        <td className="fw-medium">{row.name}</td>
                        <td>
                          <div className="pos-qty-control">
                            <button
                              type="button"
                              className="pos-qty-step"
                              aria-label="Decrease quantity"
                            >
                              −
                            </button>
                            <span className="pos-qty-count">{row.qty}</span>
                            <button
                              type="button"
                              className="pos-qty-step"
                              aria-label="Increase quantity"
                            >
                              +
                            </button>
                          </div>
                        </td>
                        <td>{row.price}</td>
                        <td className="text-end fw-semibold">{row.total}</td>
                        <td className="text-end">
                          <button
                            type="button"
                            className="pos-item-remove"
                            aria-label="Remove item"
                            title="Remove item"
                          >
                            ×
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Totals Breakdown */}
              <div className="pos-breakdown mb-3">
                <div className="pos-breakdown-row">
                  <span className="pos-muted-label">Subtotal</span>
                  <span className="fw-medium">৳ 1,255</span>
                </div>
                <div className="pos-breakdown-row">
                  <span className="pos-muted-label">Discount / Coupon</span>
                  <span className="fw-medium">− ৳ 55</span>
                </div>
                <div className="pos-breakdown-row">
                  <span className="pos-muted-label">VAT</span>
                  <span className="fw-medium">৳ 60</span>
                </div>
                <div className="pos-total-row mt-2 pt-3">
                  <span className="pos-total-label">Total</span>
                  <span className="pos-total-amount">৳ 1,260</span>
                </div>
              </div>
            </div>

            {/* Payment Pills, Cash Input & Return, Action Buttons */}
            <div>
              <div className="pos-payment-row d-flex flex-wrap gap-2 mb-3">
                {PAYMENT_METHODS.map((method, idx) => (
                  <button
                    key={method}
                    type="button"
                    className={`pos-payment-chip ${idx === 0 ? "is-active" : ""}`}
                  >
                    {method}
                  </button>
                ))}
              </div>

              {/* Cash Received & Cash Return */}
              <div className="pos-cash-panel p-2.5 mb-3">
                <div className="row g-2 align-items-center">
                  <div className="col-6">
                    <label className="pos-field-label">Cash Received</label>
                    <div className="pos-currency-input">
                      <span className="pos-currency-symbol">৳</span>
                      <input
                        type="number"
                        className="form-control pos-cash-input"
                        placeholder="1500"
                        defaultValue="1500"
                        readOnly
                      />
                    </div>
                  </div>
                  <div className="col-6">
                    <label className="pos-field-label">Cash Return</label>
                    <div className="pos-return-box">
                      <span className="pos-return-amount">৳ 240</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pos-action-row d-flex gap-2">
                <button type="button" className="pos-secondary-action">
                  Hold
                </button>
                <button type="button" className="pos-secondary-action">
                  Return
                </button>
                <button type="button" className="pos-primary-action flex-grow-1">
                  Pay &amp; Print
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}