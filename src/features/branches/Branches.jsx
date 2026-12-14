
import './Branches.css';
import {
  Building2,
  ArrowLeftRight,
  Trophy,
  Package
} from 'lucide-react';

export default function Branches() {
  return (
    <div className="branches-page">

      {/* Summary Cards */}
      <div className="branches-summary">

        {/* Total Branches */}
        <div className="branches-summary-card">
          <div className="branches-summary-content">
            <span>Branches</span>
            <h2>4</h2>
            <p>1 warehouse</p>
          </div>

          <div className="branches-summary-icon green">
            <Building2 size={22} strokeWidth={2} />
          </div>
        </div>

        {/* Transfers Open */}
        <div className="branches-summary-card">
          <div className="branches-summary-content">
            <span>Transfers Open</span>
            <h2>6</h2>
            <p>In transit</p>
          </div>

          <div className="branches-summary-icon blue">
            <ArrowLeftRight size={22} strokeWidth={2} />
          </div>
        </div>

        {/* Top Branch */}
        <div className="branches-summary-card">
          <div className="branches-summary-content">
            <span>Top Branch</span>
            <h2>Main</h2>
            <p>By sales</p>
          </div>

          <div className="branches-summary-icon orange">
            <Trophy size={22} strokeWidth={2} />
          </div>
        </div>

        {/* Stock Value */}
        <div className="branches-summary-card">
          <div className="branches-summary-content">
            <span>Stock Value</span>
            <h2>৳ 62,40,000</h2>
            <p>All</p>
          </div>

          <div className="branches-summary-icon red">
            <Package size={22} strokeWidth={2} />
          </div>
        </div>

      </div>


      {/* Main Branch Content */}
      <div className="branches-content">

        {/* Branch Table Section */}
        <div className="branches-table-section">

          {/* Toolbar */}
          <div className="branches-table-toolbar">

            <div className="branches-search">
              <i className="branches-search-icon"></i>

              <input
                type="text"
                placeholder="Search branch"
              />
            </div>

            <button className="branches-filter-btn">
              Filter <span>⌄</span>
            </button>

            <button className="branches-export-btn">
              Export
            </button>

          </div>


          {/* Branch Table */}
          <div className="branches-table-wrapper">

            <table className="branches-table">

              <thead>
                <tr>
                  <th>BRANCH</th>
                  <th>MANAGER</th>
                  <th>TODAY SALES</th>
                  <th>STOCK VALUE</th>
                  <th>SYNC</th>
                  <th>STATUS</th>
                </tr>
              </thead>

              <tbody>

                <tr>
                  <td>Main Store</td>
                  <td>S. Begum</td>
                  <td>৳ 1,84,500</td>
                  <td>৳ 28,00,000</td>
                  <td>
                    <span className="branch-status online">
                      Online
                    </span>
                  </td>
                  <td>
                    <span className="branch-status open">
                      Open
                    </span>
                  </td>
                </tr>

                <tr>
                  <td>Branch 2</td>
                  <td>T. Ahmed</td>
                  <td>৳ 1,12,000</td>
                  <td>৳ 14,00,000</td>
                  <td>
                    <span className="branch-status online">
                      Online
                    </span>
                  </td>
                  <td>
                    <span className="branch-status open">
                      Open
                    </span>
                  </td>
                </tr>

                <tr>
                  <td>Branch 3</td>
                  <td>N. Rahman</td>
                  <td>৳ 64,000</td>
                  <td>৳ 9,40,000</td>
                  <td>
                    <span className="branch-status offline">
                      Offline
                    </span>
                  </td>
                  <td>
                    <span className="branch-status open">
                      Open
                    </span>
                  </td>
                </tr>

                <tr>
                  <td>Warehouse</td>
                  <td>K. Das</td>
                  <td>—</td>
                  <td>৳ 11,00,000</td>
                  <td>
                    <span className="branch-status online">
                      Online
                    </span>
                  </td>
                  <td>
                    <span className="branch-status open">
                      Open
                    </span>
                  </td>
                </tr>

              </tbody>

            </table>

          </div>

        </div>


        {/* Actions Section */}
        <div className="branches-actions-section">

          <h3>Actions</h3>

          <div className="branches-action-list">

            <button className="branches-action-btn">
              New Stock Transfer
            </button>

            <button className="branches-action-btn">
              Approve Transfers
            </button>

            <button className="branches-action-btn">
              Branch Pricing
            </button>

            <button className="branches-action-btn">
              Add Branch
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}
