
import './productsBarcode.css';
import {
  Package,
  Tags,
  Layers,
  Barcode,
  Search,
  ChevronDown
} from 'lucide-react';

export default function ProductsBarcode() {
  return (
    <div className="products-barcode-page">

      {/* Summary Cards */}
      <div className="products-summary">

        {/* Products */}
        <div className="products-summary-card">
          <div className="products-summary-content">
            <span>Products</span>
            <h2>2,480</h2>
            <p>Active</p>
          </div>

          <div className="products-summary-icon green">
            <Package size={22} strokeWidth={2} />
          </div>
        </div>


        {/* Categories */}
        <div className="products-summary-card">
          <div className="products-summary-content">
            <span>Categories</span>
            <h2>46</h2>
            <p>Nested</p>
          </div>

          <div className="products-summary-icon blue">
            <Tags size={22} strokeWidth={2} />
          </div>
        </div>


        {/* Variants */}
        <div className="products-summary-card">
          <div className="products-summary-content">
            <span>Variants</span>
            <h2>320</h2>
            <p>Size / pack</p>
          </div>

          <div className="products-summary-icon orange">
            <Layers size={22} strokeWidth={2} />
          </div>
        </div>


        {/* No Barcode */}
        <div className="products-summary-card">
          <div className="products-summary-content">
            <span>No Barcode</span>
            <h2>18</h2>
            <p>Needs label</p>
          </div>

          <div className="products-summary-icon red">
            <Barcode size={22} strokeWidth={2} />
          </div>
        </div>

      </div>


      {/* Main Products Content */}
      <div className="products-barcode-content">

        {/* Products Table Section */}
        <div className="products-table-section">

          {/* Table Toolbar */}
          <div className="products-table-toolbar">

            <div className="products-search">
              <Search size={17} strokeWidth={1.8} />

              <input
                type="text"
                placeholder="Search name / SKU / barcode"
              />
            </div>

            <button className="products-filter-btn">
              Filter <ChevronDown size={15} />
            </button>

            <button className="products-export-btn">
              Export
            </button>

          </div>


          {/* Products Table */}
          <div className="products-table-wrapper">

            <table className="products-table">

              <thead>
                <tr>
                  <th>SKU</th>
                  <th>PRODUCT</th>
                  <th>BARCODE</th>
                  <th>COST</th>
                  <th>PRICE</th>
                  <th>VAT</th>
                  <th>UNIT</th>
                </tr>
              </thead>

              <tbody>

                <tr>
                  <td>8901</td>
                  <td>Miniket Rice 5kg</td>
                  <td>8941000012</td>
                  <td>৳ 385</td>
                  <td>৳ 420</td>
                  <td>5%</td>
                  <td>Bag</td>
                </tr>

                <tr>
                  <td>8902</td>
                  <td>Fresh Milk 1L</td>
                  <td>8941000029</td>
                  <td>৳ 82</td>
                  <td>৳ 95</td>
                  <td>0%</td>
                  <td>Pcs</td>
                </tr>

                <tr>
                  <td>8903</td>
                  <td>Soybean Oil 2L</td>
                  <td>8941000036</td>
                  <td>৳ 340</td>
                  <td>৳ 380</td>
                  <td>5%</td>
                  <td>Btl</td>
                </tr>

                <tr>
                  <td>8904</td>
                  <td>Sugar 1kg</td>
                  <td>8941000043</td>
                  <td>৳ 118</td>
                  <td>৳ 130</td>
                  <td>5%</td>
                  <td>Kg</td>
                </tr>

              </tbody>

            </table>

          </div>

        </div>


        {/* Tools Section */}
        <div className="products-tools-section">

          <h3>Tools</h3>

          <div className="products-tools-list">

            <button className="products-tool-btn">
              Print Barcode Labels
            </button>

            <button className="products-tool-btn">
              Bulk Import / Export
            </button>

            <button className="products-tool-btn">
              Units &amp; Conversion
            </button>

            <button className="products-tool-btn">
              Price History
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}
