import {
  Tag,
  Ticket,
  BadgePercent,
  CalendarClock,
  Search,
  Filter,
  Download,
} from 'lucide-react';

import './Promotions.css';

export default function Promotions() {
  const promotions = [
    {
      offer: 'Eid Sale',
      type: '% Discount',
      appliesTo: 'Category: Grocery',
      period: '10–20 Dec',
      status: 'Active',
    },
    {
      offer: 'Buy 2 Get 1',
      type: 'BOGO',
      appliesTo: 'Soap 100g',
      period: 'Ongoing',
      status: 'Active',
    },
    {
      offer: 'Member Day',
      type: 'Points ×2',
      appliesTo: 'Gold members',
      period: 'Fridays',
      status: 'Scheduled',
    },
    {
      offer: 'WELCOME50',
      type: 'Coupon ৳50',
      appliesTo: 'New customers',
      period: 'Expired',
      status: 'Ended',
    },
  ];

  return (
    <div className="promotions-page">

      {/* Summary Cards */}
      <div className="promotions-summary">

        <div className="promotion-summary-card">
          <div className="promotion-summary-info">
            <span>Active Offers</span>
            <h3>8</h3>
            <p>Running</p>
          </div>

          <div className="promotion-summary-icon green">
            <Tag size={23} />
          </div>
        </div>

        <div className="promotion-summary-card">
          <div className="promotion-summary-info">
            <span>Coupons Used</span>
            <h3>312</h3>
            <p>This month</p>
          </div>

          <div className="promotion-summary-icon blue">
            <Ticket size={23} />
          </div>
        </div>

        <div className="promotion-summary-card">
          <div className="promotion-summary-info">
            <span>Discount Given</span>
            <h3>৳ 1,12,000</h3>
            <p>This month</p>
          </div>

          <div className="promotion-summary-icon orange">
            <BadgePercent size={23} />
          </div>
        </div>

        <div className="promotion-summary-card">
          <div className="promotion-summary-info">
            <span>Scheduled</span>
            <h3>3</h3>
            <p>Upcoming</p>
          </div>

          <div className="promotion-summary-icon red">
            <CalendarClock size={23} />
          </div>
        </div>

      </div>

      {/* Main Content */}
      <div className="promotions-content">

        {/* Promotions Table */}
        <div className="promotions-table-panel">

          {/* Toolbar */}
          <div className="promotions-toolbar">

            <div className="promotions-search">
              <Search size={19} />

              <input
                type="text"
                placeholder="Search offer"
              />
            </div>

            <button className="promotions-outline-btn">
              <Filter size={16} />
              Filter
              <span>⌄</span>
            </button>

            <button className="promotions-outline-btn">
              <Download size={16} />
              Export
            </button>

          </div>

          {/* Promotions Table */}
          <div className="promotions-table-wrapper">
            <table className="promotions-table">

              <thead>
                <tr>
                  <th>Offer</th>
                  <th>Type</th>
                  <th>Applies To</th>
                  <th>Period</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {promotions.map((promotion, index) => (
                  <tr key={index}>
                    <td>{promotion.offer}</td>
                    <td>{promotion.type}</td>
                    <td>{promotion.appliesTo}</td>
                    <td>{promotion.period}</td>

                    <td>
                      <span
                        className={`promotion-status ${
                          promotion.status.toLowerCase()
                        }`}
                      >
                        {promotion.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>
          </div>

        </div>

        {/* Create Promotion Panel */}
        <div className="promotion-create-panel">

          <h3>Create</h3>

          <div className="promotion-create-actions">

            <button className="promotion-create-btn">
              % / Flat Discount
            </button>

            <button className="promotion-create-btn">
              Buy X Get Y
            </button>

            <button className="promotion-create-btn">
              Coupon Code
            </button>

            <button className="promotion-create-btn">
              Happy Hour Price
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}