
import {
  BanknoteArrowUp,
  Package,
  BadgeDollarSign,
  HandCoins
} from 'lucide-react';

import './SalesReturn.css';

export default function SalesReturn() {

  return (
    <div className="sales-return-container">

      {/* Summary Cards */}
      <div className="sales-indicator-card">

        {/* Today */}
        <div className="summary-card">
          <div className="summary-card-content">
            <span>Today</span>
            <h1>৳ 1,84,500</h1>
            <p>426 invoices</p>
          </div>

          <div className="summary-dot green">
            <BanknoteArrowUp size={23} strokeWidth={1.8} />
          </div>
        </div>

        {/* Returns */}
        <div className="summary-card">
          <div className="summary-card-content">
            <span>Returns</span>
            <h1>৳ 6,200</h1>
            <p>9 returns</p>
          </div>

          <div className="summary-dot blue">
            <Package size={23} strokeWidth={1.8} />
          </div>
        </div>

        {/* Discounts */}
        <div className="summary-card">
          <div className="summary-card-content">
            <span>Discounts</span>
            <h1>৳ 11,300</h1>
            <p>Coupons + manual</p>
          </div>

          <div className="summary-dot orange">
            <BadgeDollarSign size={23} strokeWidth={1.8} />
          </div>
        </div>

        {/* Credit Sales */}
        <div className="summary-card">
          <div className="summary-card-content">
            <span>Credit Sales</span>
            <h1>৳ 5,800</h1>
            <p>6 customers</p>
          </div>

          <div className="summary-dot red">
            <HandCoins size={23} strokeWidth={1.8} />
          </div>
        </div>

      </div>


      {/* Invoice and Actions */}
      <div className="sales-invoice">

        {/* Invoice Table */}
        <div className="sales-invoice-table">

          {/* Toolbar */}
          <div className="sales-invoice-toolbar">

            <div className="sales-search">

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m16 16 4 4" />
              </svg>

              <input
                type="text"
                placeholder="Search invoice / customer"
              />

            </div>

            <button className="sales-toolbar-btn">
              Filter
            </button>

            <button className="sales-toolbar-btn">
              Export
            </button>

          </div>


          {/* Invoice Table */}
          <div className="sales-table-wrapper">

            <table className="sales-table">

              <thead>
                <tr>
                  <th>INVOICE</th>
                  <th>CUSTOMER</th>
                  <th>ITEMS</th>
                  <th>TOTAL</th>
                  <th>PAYMENT</th>
                  <th>STATUS</th>
                </tr>
              </thead>

              <tbody>

                <tr>
                  <td>INV-00427</td>
                  <td>Walk-in</td>
                  <td>6</td>
                  <td>৳ 1,260</td>
                  <td>bKash</td>
                  <td>
                    <span className="status-badge paid">
                      Paid
                    </span>
                  </td>
                </tr>

                <tr>
                  <td>INV-00426</td>
                  <td>Rahim Store</td>
                  <td>14</td>
                  <td>৳ 4,820</td>
                  <td>Credit</td>
                  <td>
                    <span className="status-badge due">
                      Due
                    </span>
                  </td>
                </tr>

                <tr>
                  <td>INV-00425</td>
                  <td>Walk-in</td>
                  <td>3</td>
                  <td>৳ 410</td>
                  <td>Cash</td>
                  <td>
                    <span className="status-badge paid">
                      Paid
                    </span>
                  </td>
                </tr>

                <tr>
                  <td>INV-00424</td>
                  <td>Nasrin A.</td>
                  <td>8</td>
                  <td>৳ 1,975</td>
                  <td>Card</td>
                  <td>
                    <span className="status-badge returned">
                      Returned
                    </span>
                  </td>
                </tr>

              </tbody>

            </table>

          </div>

        </div>


        {/* Actions Panel */}
        <div className="sales-actions">

          <h3>Actions</h3>

          <div className="sales-action-list">

            <button>Reprint Receipt</button>

            <button>Process Return</button>

            <button>Refund / Credit Note</button>

            <button>Void Invoice</button>

          </div>

        </div>

      </div>

    </div>
  );
}
