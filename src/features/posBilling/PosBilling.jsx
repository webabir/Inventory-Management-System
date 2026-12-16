import { useRef, useState, useEffect } from "react";
import "./PosBilling.css";
import Receipt80mm from "../../components/receipt80mm/Receipt80mm";

const CATEGORIES = ["All", "Grocery", "Dairy", "Household"];

const PRODUCTS = [
  { id: 1, letter: "M", name: "Miniket Rice 5kg", sku: "GRC-RICE-5KG", barcode: "894110000101", price: 420, discount: 20, category: "Grocery" },
  { id: 13, letter: "M", name: "Miniket Rice 2kg", sku: "GRC-RICE-2KG", barcode: "894110000108", price: 175, category: "Grocery" },
  { id: 14, letter: "M", name: "Miniket Rice 1kg", sku: "GRC-RICE-1KG", barcode: "894110000109", price: 90, category: "Grocery" },
  { id: 2, letter: "S", name: "Soybean Oil 2L", sku: "GRC-OIL-2L", barcode: "894110000102", price: 380, discount: 5, category: "Grocery" },
  { id: 3, letter: "F", name: "Fresh Milk 1L", sku: "DRY-MLK-1L", barcode: "894110000201", price: 95, category: "Dairy" },
  { id: 4, letter: "S", name: "Sugar 1kg", sku: "GRC-SGR-1KG", barcode: "894110000103", price: 130, category: "Grocery" },
  { id: 5, letter: "E", name: "Eggs (dozen)", sku: "DRY-EGG-12P", barcode: "", price: 150, discount: 2, category: "Dairy" },
  { id: 6, letter: "T", name: "Tea 400g", sku: "GRC-TEA-400G", barcode: "894110000104", price: 260, category: "Grocery" },
  { id: 7, letter: "S", name: "Soap 100g", sku: "HSH-SOP-100G", barcode: "894110000301", price: 45, category: "Household" },
  { id: 8, letter: "B", name: "Biscuit Pack", sku: "GRC-BSC-1PK", barcode: "894110000105", price: 30, category: "Grocery" },
  { id: 9, letter: "R", name: "Red Onion 1kg", sku: "GRC-ONI-1KG", barcode: "", price: 70, category: "Grocery" },
  { id: 10, letter: "L", name: "Lentil 1kg", sku: "GRC-LNT-1KG", barcode: "894110000107", price: 140, category: "Grocery" },
  { id: 11, letter: "S", name: "Shampoo 180ml", sku: "HSH-SHM-180ML", barcode: "894110000302", price: 210, category: "Household" },
  { id: 12, letter: "D", name: "Detergent 1kg", sku: "HSH-DET-1KG", barcode: "894110000303", price: 190, category: "Household" },
];

const PAYMENT_METHODS = ["Cash", "bKash", "Nagad", "Card", "Split"];

const vatPercent = 2;

export default function PosBilling() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filterProducts = PRODUCTS.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;

    const query = searchTerm.trim().toLowerCase();
    const matchesSearch =
      !query ||
      (product.name || "").toLowerCase().includes(query) ||
      (product.sku || "").toLowerCase().includes(query) ||
      (product.barcode || "").toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  const posDraft = 'pos_active_session_draft';

  const readDraftFromSession = () => {
    try {
      const raw = sessionStorage.getItem(posDraft);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  };
  const savedDraft = readDraftFromSession();

  const [invoiceItems, setInvoiceItems] = useState(
    Array.isArray(savedDraft ? savedDraft.invoiceItems : '') ? savedDraft.invoiceItems : []
  );
  const [holdInvoice, setHoldInvoice] = useState(
    Array.isArray(savedDraft ? savedDraft.holdInvoice : '') ? savedDraft.holdInvoice : []
  );
  const [showHoldList, setShowHoldList] = useState(false);

  const subTotal = invoiceItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const totalDiscount = invoiceItems.reduce(
    (sum, item) => sum + (item.discount || 0) * item.qty,
    0
  );

  const taxableAmount = Math.max(0, subTotal - totalDiscount);
  const vatAmount = Math.round((taxableAmount * vatPercent) / 100);
  const total = taxableAmount + vatAmount;

  const [paymentMethod, setPaymentMethod] = useState("Cash");
  const [paymentRef, setPaymentRef] = useState("");
  const [paymentReceivedAmount, setPaymentReceivedAmount] = useState(0);
  const [splitOtherAmount, setSplitOtherAmount] = useState(0);

  const resetPaymentFields = () => {
    setPaymentMethod("Cash");
    setPaymentRef("");
    setPaymentReceivedAmount(0);
    setSplitOtherAmount(0);
  };

  const handleHoldOrder = () => {
    if (invoiceItems.length === 0) return;

    const heldEntry = {
      id: crypto.randomUUID(),
      items: invoiceItems,
      total,
      heldAt: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    const nextHolds = [...holdInvoice, heldEntry];
    setHoldInvoice(nextHolds);
    setInvoiceItems([]);
    resetPaymentFields();
    console.log("Updated Hold List:", nextHolds);
  };

  const handleRestoreHold = (id) => {
    if (invoiceItems.length !== 0) return;

    const target = holdInvoice.find((entry) => entry.id === id);
    if (!target) return;

    setInvoiceItems(target.items);
    setHoldInvoice((prev) => prev.filter((heldInvoice) => heldInvoice.id !== id));
    setShowHoldList(false);
  };

  const handleAddItem = (product) => {
    setInvoiceItems((prev) => {
      const exist = prev.find((item) => item.id === product.id);
      if (exist) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });

    
  };

  const handleUpdateQty = (id, delta) => {
    setInvoiceItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, qty: item.qty + delta < 1 ? 1 : item.qty + delta }
          : item
      )
    );
  };

  const handleRemoveItem = (id) => {
    setInvoiceItems((prev) => prev.filter((item) => item.id !== id));
  };

  const paymentReceived = (e) => {
    const val = e.target.value;
    setPaymentReceivedAmount(val === "" ? "" : Math.max(0, Number(val)));
  };

  const handleSplitOtherChange = (e) => {
    const val = e.target.value;
    setSplitOtherAmount(val === "" ? "" : Math.max(0, Number(val)));
  };

  const numericCash = Number(paymentReceivedAmount) || 0;
  const numericSplitOther = Number(splitOtherAmount) || 0;

  const totalPaidAmount =
    paymentMethod === "Cash"
      ? numericCash
      : paymentMethod === "Split"
      ? numericCash + numericSplitOther
      : total;

  const returnAmount =
    (paymentMethod === "Cash" || paymentMethod === "Split") &&
    totalPaidAmount > total
      ? totalPaidAmount - total
      : 0;

  const dueAmount =
    (paymentMethod === "Cash" || paymentMethod === "Split") &&
    totalPaidAmount > 0 &&
    total > totalPaidAmount
      ? total - totalPaidAmount
      : null;

  const [lastOrder, setLastOrder] = useState(null);

  const [invoiceSeq, setInvoiceSeq] = useState(1000);

    const generateInvoiceNo = (seq) => {
      const now = new Date();
      const yy = String(now.getFullYear());
      // const mm = String(now.getMonth() + 1).padStart(2, "0");
      // const dd = String(now.getDate()).padStart(2, "0");
      const serial = String(seq).padStart(4, "0");

      return `INV-${yy}-${serial}`;
    };

  const handleCompleteOrder = () => {
    if (invoiceItems.length === 0 || paymentReceivedAmount === 0) return;
  
    const nextSeq = invoiceSeq + 1;
    const invoiceNo = generateInvoiceNo(nextSeq); 

    setInvoiceSeq(nextSeq);

      const invoicePayload = {
        invoiceNo: invoiceNo,
        createdAt: new Date().toISOString(),
        items: invoiceItems,
        summary: {
          subTotal,
          totalDiscount,
          taxableAmount,
          vatPercent,
          vatAmount,
          grandTotal: total,
          paymentReceived: totalPaidAmount,
          cashReceived:
            paymentMethod === "Cash" || paymentMethod === "Split"
              ? numericCash
              : 0,
          digitalReceived:
            paymentMethod === "Split"
              ? numericSplitOther
              : paymentMethod !== "Cash"
              ? total
              : 0,
          returnAmount,
          dueAmount,
          paymentMethod,
          paymentRef,
        },
      };

      setLastOrder(invoicePayload);
      setInvoiceItems([]);
      resetPaymentFields();

      setTimeout(() => {
        window.print();
      }, 150);

      console.log("Saving Invoice:", invoicePayload);
  };

  const searchInputRef = useRef(null);

  useEffect(() => {
    const handleF2Key = (e) => {
      if (e.key === "F2") {
        e.preventDefault();
        searchInputRef.current?.focus();
        searchInputRef.current?.select();
      }
    };

    window.addEventListener("keydown", handleF2Key);
    return () => window.removeEventListener("keydown", handleF2Key);
  }, []);

  const handleSearchKeyDown = (e) => {
    if (e.key !== "Tab") return;

    const cleanQuery = searchTerm.trim().toLowerCase();
    if (!cleanQuery) return;

    const matchedProduct =
      PRODUCTS.find(
        (p) =>
          (p.barcode && p.barcode.toLowerCase() === cleanQuery) ||
          (p.sku && p.sku.toLowerCase() === cleanQuery)
      ) ||
      PRODUCTS.find(
        (p) =>
          (p.name && p.name.toLowerCase().includes(cleanQuery)) ||
          (p.barcode && p.barcode.toLowerCase().includes(cleanQuery))
      );

    if (matchedProduct) {
      e.preventDefault();
      handleAddItem(matchedProduct);
      setSearchTerm("");
    }
  };

  useEffect(() => {
    try {
      const draftPayload = {
        invoiceItems,
        holdInvoice,
      };
      sessionStorage.setItem(posDraft, JSON.stringify(draftPayload));
    } catch (err) {
      console.error("Failed to save session draft:", err);
    }
  }, [
    invoiceItems,
    holdInvoice
  ]);

  return (
    <div className="pos-screen container-fluid py-3">
      <div className="row g-3 align-items-stretch">
        {/* Left Column: Counter, Search, Category Pills & Product Grid */}
        <div className="col-lg-8">
          <div className="pos-left-panel">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h4 className="pos-counter-title mb-0">Counter 1</h4>
              <span className="pos-counter-badge">
                {filterProducts.length} items available
              </span>
            </div>

            {/* Top Bar: Search Input + Category Pills */}
            <div className="pos-toolbar d-flex flex-wrap align-items-center gap-2 mb-3">
              <input
                ref={searchInputRef}
                type="text"
                className="form-control pos-search-input"
                placeholder="Scan barcode or search product / SKU (F2)"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyDown={handleSearchKeyDown}
              />

              <div className="pos-category-bar d-flex align-items-center gap-2 flex-wrap">
                {CATEGORIES.map((category) => (
                  <button
                    key={category}
                    type="button"
                    className={`pos-category-pill ${
                      selectedCategory === category ? "is-active" : ""
                    }`}
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            {/* 4-Column Product Grid */}
            <div className="row g-3">
              {filterProducts.map((item) => (
                <div key={item.id} className="col-6 col-sm-4 col-md-3">
                  <div
                    onClick={() => handleAddItem(item)}
                    className="pos-tile-card"
                  >
                    <div className="d-flex justify-content-between align-items-start mb-2">
                      <div className="pos-letter-box mb-0">{item.letter}</div>
                      {item.discount > 0 && (
                        <span className="pos-discount-tag">-৳{item.discount}</span>
                      )}
                    </div>
                    <div className="pos-tile-name">{item.name}</div>
                    <div className="pos-tile-sku">{item.sku}</div>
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
                  <div className="pos-invoice-points">
                    Points: 120 · Items: {invoiceItems.length}
                  </div>
                </div>
                <button
                  type="button"
                  className="pos-more-btn"
                  aria-label="More options"
                >
                  ·
                </button>
              </div>

              {/* Line Items Table with Qty Controls & Remove Option */}
              <div className="table-responsive mb-3 pos-items-scroll">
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
                    {invoiceItems.length === 0 ? (
                      <tr>
                        <td colSpan="5" className="text-center py-4 text-muted small">
                          Scan barcode or click a product tile to add items
                        </td>
                      </tr>
                    ) : (
                      invoiceItems.map((row) => (
                        <tr key={row.id}>
                          <td className="fw-medium">{row.name}</td>
                          <td>
                            <div className="pos-qty-control">
                              <button
                                type="button"
                                className="pos-qty-step"
                                aria-label="Decrease quantity"
                                disabled={row.qty <= 1}
                                onClick={() => handleUpdateQty(row.id, -1)}
                              >
                                −
                              </button>
                              <span className="pos-qty-count">{row.qty}</span>
                              <button
                                type="button"
                                className="pos-qty-step"
                                aria-label="Increase quantity"
                                onClick={() => handleUpdateQty(row.id, 1)}
                              >
                                +
                              </button>
                            </div>
                          </td>
                          <td>{row.price}</td>
                          <td className="text-end fw-semibold">
                            {row.price * row.qty}
                          </td>
                          <td className="text-end">
                            <button
                              type="button"
                              className="pos-item-remove"
                              aria-label="Remove item"
                              title="Remove item"
                              onClick={() => handleRemoveItem(row.id)}
                            >
                              ×
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              {/* Totals Breakdown */}
              <div className="pos-breakdown mb-3">
                <div className="pos-breakdown-row">
                  <span className="pos-muted-label">Subtotal</span>
                  <span className="fw-medium">৳ {subTotal}</span>
                </div>
                {totalDiscount > 0 && (
                  <div className="pos-breakdown-row">
                    <span className="pos-muted-label">Discount / Coupon</span>
                    <span className="fw-medium text-danger">
                      − ৳ {totalDiscount}
                    </span>
                  </div>
                )}
                <div className="pos-breakdown-row">
                  <span className="pos-muted-label">VAT ({vatPercent}%)</span>
                  <span className="fw-medium">৳ {vatAmount}</span>
                </div>
                <div className="pos-total-row mt-2 pt-3">
                  <span className="pos-total-label">Total</span>
                  <span className="pos-total-amount">৳ {total}</span>
                </div>
              </div>
            </div>

            {/* Payment Pills, Cash Input & Return, Hold Drawer & Action Buttons */}
            <div>
              <div className="pos-payment-row d-flex flex-wrap gap-2 mb-3">
                {PAYMENT_METHODS.map((method) => (
                  <button
                    key={method}
                    type="button"
                    className={`pos-payment-chip ${
                      paymentMethod === method ? "is-active" : ""
                    }`}
                    onClick={() => {
                      setPaymentMethod(method);
                      setPaymentRef("");
                      if (method !== "Split") setSplitOtherAmount(0);
                      if (method !== "Cash" && method !== "Split") {
                        setPaymentReceivedAmount(total);
                      } else if (method === "Cash") {
                        setPaymentReceivedAmount(0);
                      }
                    }}
                  >
                    {method}
                  </button>
                ))}
              </div>

              {paymentMethod === "Cash" && (
                <div className="pos-cash-panel p-3 mb-3">
                  <div className="row g-2 align-items-start">
                    <div className="col-6">
                      <label className="pos-field-label">Cash Received</label>
                      <div className="pos-currency-input">
                        <span className="pos-currency-symbol">৳</span>
                        <input
                          type="number"
                          className="form-control pos-cash-input"
                          placeholder="0"
                          value={paymentReceivedAmount}
                          onChange={paymentReceived}
                        />
                      </div>
                      {dueAmount > 0 && (
                        <span className="text-danger small d-block mt-1">
                          Due ৳ {dueAmount}
                        </span>
                      )}
                    </div>
                    <div className="col-6">
                      <label className="pos-field-label">Cash Return</label>
                      <div className="pos-return-box">
                        <span className="pos-return-amount">
                          ৳ {returnAmount}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {(paymentMethod === "bKash" ||
                paymentMethod === "Nagad" ||
                paymentMethod === "Card") && (
                <div className="pos-method-panel p-3 mb-3">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <span className="pos-method-badge">
                      {paymentMethod} Payment
                    </span>
                    <span className="fw-semibold">৳ {total}</span>
                  </div>
                  <label className="pos-field-label">
                    {paymentMethod === "Card"
                      ? "Card Last 4 Digits / Auth Code"
                      : `${paymentMethod} Transaction ID (TrxID)`}
                  </label>
                  <input
                    type="text"
                    className="form-control pos-ref-input"
                    placeholder={
                      paymentMethod === "Card"
                        ? "e.g. 4821 / AUTH-9021"
                        : "e.g. 9B4K7L2M"
                    }
                    value={paymentRef}
                    onChange={(e) => setPaymentRef(e.target.value)}
                  />
                </div>
              )}

              {paymentMethod === "Split" && (
                <div className="pos-method-panel p-3 mb-3">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <span className="pos-method-badge">Split Payment</span>
                    <span className="small text-muted">
                      Paid: ৳ {totalPaidAmount} / ৳ {total}
                    </span>
                  </div>

                  <div className="row g-2 mb-2">
                    <div className="col-6">
                      <label className="pos-field-label">Cash Part</label>
                      <div className="pos-currency-input">
                        <span className="pos-currency-symbol">৳</span>
                        <input
                          type="number"
                          className="form-control pos-cash-input"
                          placeholder="0"
                          value={paymentReceivedAmount}
                          onChange={paymentReceived}
                        />
                      </div>
                    </div>
                    <div className="col-6">
                      <label className="pos-field-label">
                        bKash / Nagad / Card
                      </label>
                      <div className="pos-currency-input">
                        <span className="pos-currency-symbol">৳</span>
                        <input
                          type="number"
                          className="form-control pos-cash-input"
                          placeholder="0"
                          value={splitOtherAmount}
                          onChange={handleSplitOtherChange}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="mb-2">
                    <label className="pos-field-label">
                      Digital / Card Ref (Optional)
                    </label>
                    <input
                      type="text"
                      className="form-control pos-ref-input"
                      placeholder="TrxID or Last 4 digits"
                      value={paymentRef}
                      onChange={(e) => setPaymentRef(e.target.value)}
                    />
                  </div>

                  <div className="d-flex justify-content-between small">
                    <span>
                      Return: <strong>৳ {returnAmount}</strong>
                    </span>
                    {dueAmount > 0 && (
                      <span className="text-danger fw-semibold">
                        Due ৳ {dueAmount}
                      </span>
                    )}
                  </div>
                </div>
              )}

              {showHoldList && holdInvoice.length > 0 && (
                <div className="pos-hold-drawer mb-3">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <span className="pos-hold-title">
                      Held Bills ({holdInvoice.length})
                    </span>
                    <button
                      type="button"
                      className="pos-item-remove"
                      aria-label="Close held list"
                      onClick={() => setShowHoldList(false)}
                    >
                      ×
                    </button>
                  </div>

                  <div className="pos-hold-scroll">
                    {holdInvoice.map((entry, idx) => (
                      <div key={entry.id} className="pos-hold-card">
                        <div className="d-flex justify-content-between align-items-center mb-1">
                          <div>
                            <div className="fw-semibold small">
                              Hold #{idx + 1} · ৳ {entry.total}
                            </div>
                            <div className="text-muted" style={{ fontSize: "0.72rem" }}>
                              {entry.heldAt} · {entry.items.length} items
                            </div>
                          </div>
                          <button
                            type="button"
                            className="pos-hold-load-btn"
                            disabled={invoiceItems.length !== 0}
                            onClick={() => handleRestoreHold(entry.id)}
                          >
                            Load
                          </button>
                        </div>

                        <div className="pos-hold-items">
                          {entry.items.map((item) => (
                            <span key={item.id} className="pos-hold-chip">
                              {item.name} ×{item.qty}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="pos-action-row d-flex gap-2">
                <button
                  type="button"
                  className="pos-secondary-action"
                  onClick={handleHoldOrder}
                  disabled={invoiceItems.length === 0}
                >
                  Hold
                </button>
                <button
                  type="button"
                  className="pos-secondary-action"
                  disabled={holdInvoice.length === 0}
                  onClick={() => setShowHoldList((prev) => !prev)}
                >
                  Resume ({holdInvoice.length})
                </button>
                <button
                  type="button"
                  onClick={handleCompleteOrder}
                  className="pos-primary-action flex-grow-1"
                  disabled={invoiceItems.length === 0}
                >
                  Pay &amp; Print
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Receipt80mm order={lastOrder} />
    </div>
  );
}