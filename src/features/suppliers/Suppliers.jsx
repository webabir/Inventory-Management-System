
import {
  Users,
  Wallet,
  CreditCard,
  AlertCircle,
  Search,
  Filter,
  Download
} from 'lucide-react';

import './Suppliers.css';

export default function Suppliers() {
  return (
    <div className="suppliers-page">

      {/* Summary Cards */}
      <div className="suppliers-summary">

        <div className="suppliers-summary-card">
          <div className="suppliers-summary-content">
            <span>Suppliers</span>
            <h2>86</h2>
            <p>Active</p>
          </div>
          <div className="suppliers-summary-icon green">
            <Users />
          </div>
        </div>

        <div className="suppliers-summary-card">
          <div className="suppliers-summary-content">
            <span>Total Due</span>
            <h2>৳ 4,20,000</h2>
            <p>Payable</p>
          </div>
          <div className="suppliers-summary-icon blue">
            <Wallet />
          </div>
        </div>

        <div className="suppliers-summary-card">
          <div className="suppliers-summary-content">
            <span>Paid This Month</span>
            <h2>৳ 15,10,000</h2>
            <p>Payments</p>
          </div>
          <div className="suppliers-summary-icon orange">
            <CreditCard />
          </div>
        </div>

        <div className="suppliers-summary-card">
          <div className="suppliers-summary-content">
            <span>Overdue</span>
            <h2>3</h2>
            <p>Past terms</p>
          </div>
          <div className="suppliers-summary-icon red">
            <AlertCircle />
          </div>
        </div>

      </div>


      {/* Main Suppliers Content */}
      <div className="suppliers-content">

        {/* Supplier Table */}
        <div className="suppliers-table-section">

          {/* Table Toolbar */}
          <div className="suppliers-table-toolbar">

            <div className="suppliers-search">
              <Search className="suppliers-search-icon" />
              <input
                type="text"
                placeholder="Search supplier"
              />
            </div>

            <button className="suppliers-filter-btn">
              <Filter size={16} />
              Filter
              <span>⌄</span>
            </button>

            <button className="suppliers-export-btn">
              <Download size={16} />
              Export
            </button>

          </div>


          {/* Supplier Table */}
          <div className="suppliers-table-wrapper">

            <table className="suppliers-table">

              <thead>
                <tr>
                  <th>SUPPLIER</th>
                  <th>PHONE</th>
                  <th>TERMS</th>
                  <th>DUE</th>
                  <th>LAST PURCHASE</th>
                </tr>
              </thead>

              <tbody>

                <tr>
                  <td>Fresh Foods Ltd</td>
                  <td>01XXX-XXXXXX</td>
                  <td>30 days</td>
                  <td>৳ 92,000</td>
                  <td>09 Dec</td>
                </tr>

                <tr>
                  <td>City Traders</td>
                  <td>01XXX-XXXXXX</td>
                  <td>15 days</td>
                  <td>৳ 0</td>
                  <td>07 Dec</td>
                </tr>

                <tr>
                  <td>Dairy Co.</td>
                  <td>01XXX-XXXXXX</td>
                  <td>7 days</td>
                  <td>৳ 36,500</td>
                  <td>06 Dec</td>
                </tr>

                <tr>
                  <td>Oil Mills</td>
                  <td>01XXX-XXXXXX</td>
                  <td>30 days</td>
                  <td>
                    <span className="supplier-overdue">
                      ৳ 74,000
                    </span>
                  </td>
                  <td>05 Dec</td>
                </tr>

              </tbody>

            </table>

          </div>

        </div>


        {/* Actions Section */}
        <div className="suppliers-actions-section">

          <h3>Actions</h3>

          <div className="suppliers-action-list">

            <button className="suppliers-action-btn">
              Supplier Ledger
            </button>

            <button className="suppliers-action-btn">
              Make Payment
            </button>

            <button className="suppliers-action-btn">
              Product Price List
            </button>

            <button className="suppliers-action-btn">
              Performance Report
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}
