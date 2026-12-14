import {
  Users,
  UserRoundCheck,
  Award,
  CreditCard,
  Search,
  Filter,
  Download,
  Gift,
  Crown,
  MessageSquareText,
  BookOpen,
} from 'lucide-react';

import './Customers.css';

export default function Customers() {
  const customers = [
    {
      name: 'Nasrin Akter',
      phone: '01XXX-XXXXXX',
      tier: 'Gold',
      points: '1240',
      due: '৳ 0',
      lastVisit: 'Today',
    },
    {
      name: 'Rahim Store',
      phone: '01XXX-XXXXXX',
      tier: 'Wholesale',
      points: '320',
      due: '৳ 4,820',
      lastVisit: 'Today',
    },
    {
      name: 'Karim Uddin',
      phone: '01XXX-XXXXXX',
      tier: 'Silver',
      points: '610',
      due: '৳ 0',
      lastVisit: '5 Dec',
    },
    {
      name: 'Walk-in',
      phone: '—',
      tier: '—',
      points: '—',
      due: '—',
      lastVisit: '—',
    },
  ];

  return (
    <div className="customers-page">

      {/* Summary Cards */}
      <div className="customers-summary">

        <div className="customer-summary-card">
          <div className="customer-summary-info">
            <span>Customers</span>
            <h3>5,240</h3>
            <p>Registered</p>
          </div>

          <div className="customer-summary-icon green">
            <Users size={23} />
          </div>
        </div>

        <div className="customer-summary-card">
          <div className="customer-summary-info">
            <span>Members</span>
            <h3>3,100</h3>
            <p>Loyalty</p>
          </div>

          <div className="customer-summary-icon blue">
            <UserRoundCheck size={23} />
          </div>
        </div>

        <div className="customer-summary-card">
          <div className="customer-summary-info">
            <span>Points Issued</span>
            <h3>42,000</h3>
            <p>This month</p>
          </div>

          <div className="customer-summary-icon orange">
            <Award size={23} />
          </div>
        </div>

        <div className="customer-summary-card">
          <div className="customer-summary-info">
            <span>Credit Due</span>
            <h3>৳ 58,000</h3>
            <p>18 customers</p>
          </div>

          <div className="customer-summary-icon red">
            <CreditCard size={23} />
          </div>
        </div>

      </div>

      {/* Main Content */}
      <div className="customers-content">

        {/* Customer Table Panel */}
        <div className="customers-table-panel">

          {/* Toolbar */}
          <div className="customers-toolbar">

            <div className="customers-search">
              <Search size={19} />

              <input
                type="text"
                placeholder="Search name / phone"
              />
            </div>

            <button className="customers-outline-btn">
              <Filter size={16} />
              Filter
              <span>⌄</span>
            </button>

            <button className="customers-outline-btn">
              <Download size={16} />
              Export
            </button>

          </div>

          {/* Customer Table */}
          <div className="customers-table-wrapper">
            <table className="customers-table">

              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Phone</th>
                  <th>Tier</th>
                  <th>Points</th>
                  <th>Due</th>
                  <th>Last Visit</th>
                </tr>
              </thead>

              <tbody>
                {customers.map((customer, index) => (
                  <tr key={index}>
                    <td>{customer.name}</td>
                    <td>{customer.phone}</td>
                    <td>{customer.tier}</td>
                    <td>{customer.points}</td>

                    <td>
                      {customer.due === '৳ 4,820' ? (
                        <span className="customer-due-badge">
                          {customer.due}
                        </span>
                      ) : (
                        customer.due
                      )}
                    </td>

                    <td>{customer.lastVisit}</td>
                  </tr>
                ))}
              </tbody>

            </table>
          </div>

        </div>

        {/* Loyalty Panel */}
        <div className="loyalty-panel">

          <h3>Loyalty</h3>

          <div className="loyalty-actions">

            <button className="loyalty-action-btn">
              <Gift size={18} />
              Points Rules
            </button>

            <button className="loyalty-action-btn">
              <Crown size={18} />
              Tier Benefits
            </button>

            <button className="loyalty-action-btn">
              <MessageSquareText size={18} />
              Send SMS Offer
            </button>

            <button className="loyalty-action-btn">
              <BookOpen size={18} />
              Customer Ledger
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}