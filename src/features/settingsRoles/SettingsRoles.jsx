
import './SettingsRoles.css';

export default function SettingsRoles() {
  return (
    <div className="settings-roles-page">

      {/* Main Settings Content */}
      <div className="settings-roles-content">

        {/* Roles & Permissions */}
        <div className="roles-permissions-section">

          <h3>Roles &amp; Permissions</h3>

          <div className="roles-table-wrapper">

            <table className="roles-table">

              <thead>
                <tr>
                  <th>ROLE</th>
                  <th>ACCESS</th>
                  <th>SCOPE</th>
                  <th>EXTRA</th>
                </tr>
              </thead>

              <tbody>

                <tr>
                  <td>Owner</td>
                  <td>All</td>
                  <td>All</td>
                  <td>All</td>
                </tr>

                <tr>
                  <td>Manager</td>
                  <td>Sell, Stock, Reports</td>
                  <td>Branch only</td>
                  <td>Approve returns</td>
                </tr>

                <tr>
                  <td>Cashier</td>
                  <td>POS only</td>
                  <td>—</td>
                  <td>—</td>
                </tr>

                <tr>
                  <td>Stock Keeper</td>
                  <td>Inventory, GRN</td>
                  <td>—</td>
                  <td>—</td>
                </tr>

                <tr>
                  <td>Accountant</td>
                  <td>Accounts, VAT</td>
                  <td>Reports</td>
                  <td>—</td>
                </tr>

              </tbody>

            </table>

          </div>

        </div>


        {/* System Settings */}
        <div className="system-settings-section">

          <h3>System</h3>

          <div className="system-settings-list">

            <button className="system-settings-btn">
              Business Profile &amp; Type
            </button>

            <button className="system-settings-btn">
              Invoice / Receipt Template
            </button>

            <button className="system-settings-btn">
              VAT &amp; Tax Rates
            </button>

            <button className="system-settings-btn">
              Printer &amp; Scanner
            </button>

            <button className="system-settings-btn">
              Language: English / বাংলা
            </button>

            <button className="system-settings-btn">
              Backup &amp; Restore
            </button>

            <button className="system-settings-btn">
              Audit Log
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}
