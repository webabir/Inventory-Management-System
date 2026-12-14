
import './Inventory.css';
import {
  Package,
  Wallet,
  AlertTriangle,
  CalendarClock,
  Search,
  ChevronDown
} from 'lucide-react';

export default function Inventory() {
  return (
    <div className="inventory-page">

      {/* Inventory Toolbar */}
      <div className="inventory-toolbar">

        <div className="inventory-search">
          <Search size={19} strokeWidth={1.8} />

          <input
            type="text"
            placeholder="Search name / SKU / barcode"
          />
        </div>

        <button className="inventory-filter-btn">
          Category <ChevronDown size={15} />
        </button>

        <button className="inventory-filter-btn">
          Supplier <ChevronDown size={15} />
        </button>

        <button className="inventory-filter-btn">
          Low stock
        </button>

        <button className="inventory-filter-btn">
          Expiring
        </button>

      </div>


      {/* Summary Cards */}
      <div className="inventory-summary">

        {/* Total SKUs */}
        <div className="inventory-summary-card">

          <div className="inventory-summary-content">
            <span>Total SKUs</span>
            <h2>2,480</h2>
            <p>Active products</p>
          </div>

          <div className="inventory-summary-icon green">
            <Package size={22} strokeWidth={2} />
          </div>

        </div>


        {/* Stock Value */}
        <div className="inventory-summary-card">

          <div className="inventory-summary-content">
            <span>Stock Value</span>
            <h2>৳ 62,40,000</h2>
            <p>At cost</p>
          </div>

          <div className="inventory-summary-icon blue">
            <Wallet size={22} strokeWidth={2} />
          </div>

        </div>


        {/* Low Stock */}
        <div className="inventory-summary-card">

          <div className="inventory-summary-content">
            <span>Low Stock</span>
            <h2>23</h2>
            <p>Below reorder</p>
          </div>

          <div className="inventory-summary-icon orange">
            <AlertTriangle size={22} strokeWidth={2} />
          </div>

        </div>


        {/* Expiring */}
        <div className="inventory-summary-card">

          <div className="inventory-summary-content">
            <span>Expiring (30d)</span>
            <h2>41</h2>
            <p>Batches</p>
          </div>

          <div className="inventory-summary-icon red">
            <CalendarClock size={22} strokeWidth={2} />
          </div>

        </div>

      </div>


      {/* Inventory Table Section */}
      <div className="inventory-table-section">

        <div className="inventory-table-wrapper">

          <table className="inventory-table">

            <thead>
              <tr>
                <th>SKU</th>
                <th>PRODUCT</th>
                <th>CATEGORY</th>
                <th>STOCK</th>
                <th>REORDER</th>
                <th>EXPIRY</th>
                <th>STATUS</th>
              </tr>
            </thead>

            <tbody>

              <tr>
                <td>8901</td>
                <td>Miniket Rice 5kg</td>
                <td>Grocery</td>
                <td>12</td>
                <td>40</td>
                <td>—</td>
                <td>
                  <span className="inventory-status low">
                    Low
                  </span>
                </td>
              </tr>

              <tr>
                <td>8902</td>
                <td>Fresh Milk 1L</td>
                <td>Dairy</td>
                <td>30</td>
                <td>20</td>
                <td>10 Dec</td>
                <td>
                  <span className="inventory-status expiring">
                    Expiring
                  </span>
                </td>
              </tr>

              <tr>
                <td>8903</td>
                <td>Soybean Oil 2L</td>
                <td>Grocery</td>
                <td>18</td>
                <td>25</td>
                <td>Mar 2027</td>
                <td>
                  <span className="inventory-status low">
                    Low
                  </span>
                </td>
              </tr>

              <tr>
                <td>8904</td>
                <td>Sugar 1kg</td>
                <td>Grocery</td>
                <td>140</td>
                <td>50</td>
                <td>—</td>
                <td>
                  <span className="inventory-status in-stock">
                    In stock
                  </span>
                </td>
              </tr>

              <tr>
                <td>8905</td>
                <td>Shampoo 180ml</td>
                <td>Personal</td>
                <td>64</td>
                <td>30</td>
                <td>2028</td>
                <td>
                  <span className="inventory-status in-stock">
                    In stock
                  </span>
                </td>
              </tr>

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}
