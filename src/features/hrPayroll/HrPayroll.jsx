
import './HrPayroll.css';
import {
  Users,
  UserCheck,
  Wallet,
  Clock
} from 'lucide-react';

export default function HrPayroll() {
  return (
    <div className="hr-payroll-page">

      {/* Summary Cards */}
      <div className="hr-summary">

        {/* Employees */}
        <div className="hr-summary-card">
          <div className="hr-summary-content">
            <span>Employees</span>
            <h2>48</h2>
            <p>All branches</p>
          </div>

          <div className="hr-summary-icon green">
            <Users size={22} strokeWidth={2} />
          </div>
        </div>

        {/* Present Today */}
        <div className="hr-summary-card">
          <div className="hr-summary-content">
            <span>Present Today</span>
            <h2>41</h2>
            <p>3 on leave</p>
          </div>

          <div className="hr-summary-icon blue">
            <UserCheck size={22} strokeWidth={2} />
          </div>
        </div>

        {/* Payroll */}
        <div className="hr-summary-card">
          <div className="hr-summary-content">
            <span>Payroll (Month)</span>
            <h2>৳ 6,10,000</h2>
            <p>Pending approval</p>
          </div>

          <div className="hr-summary-icon orange">
            <Wallet size={22} strokeWidth={2} />
          </div>
        </div>

        {/* Overtime */}
        <div className="hr-summary-card">
          <div className="hr-summary-content">
            <span>Overtime</span>
            <h2>126 hrs</h2>
            <p>This month</p>
          </div>

          <div className="hr-summary-icon red">
            <Clock size={22} strokeWidth={2} />
          </div>
        </div>

      </div>


      {/* Main HR Content */}
      <div className="hr-content">

        {/* Employee Table */}
        <div className="hr-employee-section">

          {/* Toolbar */}
          <div className="hr-table-toolbar">

            <div className="hr-search">
              <i className="hr-search-icon"></i>

              <input
                type="text"
                placeholder="Search employee"
              />
            </div>

            <button className="hr-filter-btn">
              Filter <span>⌄</span>
            </button>

            <button className="hr-export-btn">
              Export
            </button>

          </div>


          {/* Employee Table */}
          <div className="hr-table-wrapper">

            <table className="hr-employee-table">

              <thead>
                <tr>
                  <th>EMPLOYEE</th>
                  <th>ROLE</th>
                  <th>BRANCH</th>
                  <th>SHIFT</th>
                  <th>ATTENDANCE</th>
                  <th>SALARY</th>
                </tr>
              </thead>

              <tbody>

                <tr>
                  <td>A. Hossain</td>
                  <td>Cashier</td>
                  <td>Main</td>
                  <td>Morning</td>
                  <td>
                    <span className="hr-status present">
                      Present
                    </span>
                  </td>
                  <td>৳ 15,000</td>
                </tr>

                <tr>
                  <td>S. Begum</td>
                  <td>Store Manager</td>
                  <td>Main</td>
                  <td>Full</td>
                  <td>
                    <span className="hr-status present">
                      Present
                    </span>
                  </td>
                  <td>৳ 32,000</td>
                </tr>

                <tr>
                  <td>R. Islam</td>
                  <td>Stock Keeper</td>
                  <td>Branch 2</td>
                  <td>Evening</td>
                  <td>
                    <span className="hr-status late">
                      Late
                    </span>
                  </td>
                  <td>৳ 18,000</td>
                </tr>

                <tr>
                  <td>M. Khan</td>
                  <td>Cashier</td>
                  <td>Branch 3</td>
                  <td>Morning</td>
                  <td>
                    <span className="hr-status absent">
                      Absent
                    </span>
                  </td>
                  <td>৳ 15,000</td>
                </tr>

              </tbody>

            </table>

          </div>

        </div>


        {/* Actions Panel */}
        <div className="hr-actions-section">

          <h3>Actions</h3>

          <div className="hr-action-list">

            <button className="hr-action-btn">
              Mark Attendance
            </button>

            <button className="hr-action-btn">
              Run Payroll
            </button>

            <button className="hr-action-btn">
              Leave Requests
            </button>

            <button className="hr-action-btn">
              Cashier Sales Report
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}
