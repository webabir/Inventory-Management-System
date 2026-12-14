
import './PurchasesGrn.css';
import {
  ClipboardList,
  PackageCheck,
  Wallet,
  TrendingUp
} from 'lucide-react';

export default function PurchasesGrn() {
  return (
    <div className="purchases-grn-page">

      {/* Summary Cards */}
      <div className="purchases-summary">

        {/* Open POs */}
        <div className="purchases-summary-card">
          <div className="purchases-summary-content">
            <span>Open POs</span>
            <h2>14</h2>
            <p>Awaiting delivery</p>
          </div>

          <div className="purchases-summary-icon green">
            <ClipboardList size={22} strokeWidth={2} />
          </div>
        </div>

        {/* Received Today */}
        <div className="purchases-summary-card">
          <div className="purchases-summary-content">
            <span>Received Today</span>
            <h2>5</h2>
            <p>GRN posted</p>
          </div>

          <div className="purchases-summary-icon blue">
            <PackageCheck size={22} strokeWidth={2} />
          </div>
        </div>

        {/* Payable */}
        <div className="purchases-summary-card">
          <div className="purchases-summary-content">
            <span>Payable</span>
            <h2>৳ 4,20,000</h2>
            <p>7 invoices</p>
          </div>

          <div className="purchases-summary-icon orange">
            <Wallet size={22} strokeWidth={2} />
          </div>
        </div>

        {/* This Month */}
        <div className="purchases-summary-card">
          <div className="purchases-summary-content">
            <span>This Month</span>
            <h2>৳ 18,40,000</h2>
            <p>Purchases</p>
          </div>

          <div className="purchases-summary-icon red">
            <TrendingUp size={22} strokeWidth={2} />
          </div>
        </div>

      </div>


      {/* Main Purchases Content */}
      <div className="purchases-content">

        {/* Purchase Orders Table */}
        <div className="purchases-table-section">

          {/* Table Toolbar */}
          <div className="purchases-table-toolbar">

            <div className="purchases-search">
              <i className="purchases-search-icon"></i>

              <input
                type="text"
                placeholder="Search PO / supplier"
              />
            </div>

            <button className="purchases-filter-btn">
              Filter <span>⌄</span>
            </button>

            <button className="purchases-export-btn">
              Export
            </button>

          </div>


          {/* Purchase Orders Table */}
          <div className="purchases-table-wrapper">

            <table className="purchases-table">

              <thead>
                <tr>
                  <th>PO #</th>
                  <th>SUPPLIER</th>
                  <th>ITEMS</th>
                  <th>AMOUNT</th>
                  <th>EXPECTED</th>
                  <th>STATUS</th>
                </tr>
              </thead>

              <tbody>

                <tr>
                  <td>PO-0310</td>
                  <td>Fresh Foods Ltd</td>
                  <td>22</td>
                  <td>৳ 92,000</td>
                  <td>09 Dec</td>
                  <td>
                    <span className="purchase-status pending">
                      Pending
                    </span>
                  </td>
                </tr>

                <tr>
                  <td>PO-0309</td>
                  <td>City Traders</td>
                  <td>40</td>
                  <td>৳ 1,48,000</td>
                  <td>07 Dec</td>
                  <td>
                    <span className="purchase-status received">
                      Received
                    </span>
                  </td>
                </tr>

                <tr>
                  <td>PO-0308</td>
                  <td>Dairy Co.</td>
                  <td>12</td>
                  <td>৳ 36,500</td>
                  <td>06 Dec</td>
                  <td>
                    <span className="purchase-status received">
                      Received
                    </span>
                  </td>
                </tr>

                <tr>
                  <td>PO-0307</td>
                  <td>Oil Mills</td>
                  <td>8</td>
                  <td>৳ 74,000</td>
                  <td>05 Dec</td>
                  <td>
                    <span className="purchase-status late">
                      Late
                    </span>
                  </td>
                </tr>

              </tbody>

            </table>

          </div>

        </div>


        {/* Actions Section */}
        <div className="purchases-actions-section">

          <h3>Actions</h3>

          <div className="purchases-action-list">

            <button className="purchases-action-btn">
              Create Purchase Order
            </button>

            <button className="purchases-action-btn">
              Receive Goods (GRN)
            </button>

            <button className="purchases-action-btn">
              Purchase Return
            </button>

            <button className="purchases-action-btn">
              Record Supplier Payment
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}
