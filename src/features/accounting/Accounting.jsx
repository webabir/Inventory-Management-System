
import './Accounting.css';
import { Wallet, Receipt, TrendingUp, FileText } from 'lucide-react';

export default function Accounting() {
  return (
    <div className="accounting-page">

      {/* Summary Cards */}
      <div className="accounting-summary">

        <div className="accounting-summary-card">
          <div className="summary-card-content">
            <span>Revenue (Month)</span>
            <h2>৳ 52,40,000</h2>
            <p>All branches</p>
          </div>
          <div className="summary-card-icon green">
            <Wallet size={22} strokeWidth={2} />
          </div>
        </div>

        <div className="accounting-summary-card">
          <div className="summary-card-content">
            <span>Expenses</span>
            <h2>৳ 9,80,000</h2>
            <p>Rent, salary, utility</p>
          </div>
          <div className="summary-card-icon blue">
            <Receipt size={22} strokeWidth={2} />
          </div>
        </div>

        <div className="accounting-summary-card">
          <div className="summary-card-content">
            <span>Net Profit</span>
            <h2>৳ 7,20,000</h2>
            <p>13.7%</p>
          </div>
          <div className="summary-card-icon orange">
            <TrendingUp size={22} strokeWidth={2} />
          </div>
        </div>

        <div className="accounting-summary-card">
          <div className="summary-card-content">
            <span>VAT Payable</span>
            <h2>৳ 1,86,000</h2>
            <p>Due 15 Jan</p>
          </div>
          <div className="summary-card-icon red">
            <FileText size={22} strokeWidth={2} />
          </div>
        </div>

      </div>


      {/* Main Accounting Content */}
      <div className="accounting-content">

        {/* Transactions */}
        <div className="accounting-transactions">

          <div className="accounting-table-toolbar">

            <div className="accounting-search">
              <i className="search-icon"></i>
              <input
                type="text"
                placeholder="Search account / date"
              />
            </div>

            <button className="accounting-filter-btn">
              Filter <span>⌄</span>
            </button>

            <button className="accounting-export-btn">
              Export
            </button>

          </div>


          {/* Transaction Table */}
          <div className="accounting-table-wrapper">

            <table className="accounting-table">

              <thead>
                <tr>
                  <th>DATE</th>
                  <th>ACCOUNT</th>
                  <th>DESCRIPTION</th>
                  <th>DEBIT</th>
                  <th>CREDIT</th>
                </tr>
              </thead>

              <tbody>

                <tr>
                  <td>07 Dec</td>
                  <td>Sales</td>
                  <td>Daily sales</td>
                  <td>—</td>
                  <td>৳ 1,84,500</td>
                </tr>

                <tr>
                  <td>07 Dec</td>
                  <td>Purchase</td>
                  <td>PO-0309 City Traders</td>
                  <td>৳ 1,48,000</td>
                  <td>—</td>
                </tr>

                <tr>
                  <td>06 Dec</td>
                  <td>Expense</td>
                  <td>Shop rent</td>
                  <td>৳ 85,000</td>
                  <td>—</td>
                </tr>

                <tr>
                  <td>06 Dec</td>
                  <td>Cash</td>
                  <td>Bank deposit</td>
                  <td>৳ 1,00,000</td>
                  <td>—</td>
                </tr>

              </tbody>

            </table>

          </div>

        </div>


        {/* Statements */}
        <div className="accounting-statements">

          <h3>Statements</h3>

          <div className="accounting-statement-list">

            <button className="accounting-statement-btn">
              Profit &amp; Loss
            </button>

            <button className="accounting-statement-btn">
              Balance Sheet
            </button>

            <button className="accounting-statement-btn">
              VAT / Mushak Report
            </button>

            <button className="accounting-statement-btn">
              Expense Entry
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}
