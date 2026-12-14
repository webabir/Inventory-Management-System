import './ReportsAnalytics.css';

export default function ReportsAnalytics() {
  const chartData = [
    { month: 'Jan', height: 38 },
    { month: 'Feb', height: 45 },
    { month: 'Mar', height: 51 },
    { month: 'Apr', height: 47 },
    { month: 'May', height: 57 },
    { month: 'Jun', height: 63 },
    { month: 'Jul', height: 60 },
    { month: 'Aug', height: 70 },
    { month: 'Sep', height: 67 },
    { month: 'Oct', height: 75 },
    { month: 'Nov', height: 72 },
    { month: 'Dec', height: 85 },
  ];

  const categories = [
    { name: 'Grocery', percentage: '38%' },
    { name: 'Dairy', percentage: '17%' },
    { name: 'Household', percentage: '14%' },
    { name: 'Personal Care', percentage: '12%' },
  ];

  const reports = [
    {
      title: 'Sales Report',
      description: 'Daily, item, category, cashier',
    },
    {
      title: 'Profit Report',
      description: 'Margin by product / branch',
    },
    {
      title: 'Stock Report',
      description: 'Valuation, aging, dead stock',
    },
    {
      title: 'Expiry Report',
      description: 'Batches expiring soon',
    },
    {
      title: 'Purchase Report',
      description: 'By supplier and period',
    },
    {
      title: 'VAT Report',
      description: 'Output / input VAT',
    },
    {
      title: 'Customer Report',
      description: 'Top buyers, dues, points',
    },
    {
      title: 'Cashier Report',
      description: 'Shift and drawer closing',
    },
    {
      title: 'Reorder Report',
      description: 'Suggested purchase list',
    },
  ];

  return (
    <div className="reports-analytics-page">

      {/* Chart and Categories */}
      <div className="reports-overview">

        {/* Sales vs Profit Chart */}
        <div className="reports-chart-card">

          <h3>Sales vs Profit — 12 months</h3>

          <div className="reports-bar-chart">
            {chartData.map((item, index) => (
              <div className="reports-bar-item" key={index}>
                <div
                  className="reports-bar"
                  style={{ height: `${item.height}%` }}
                  title={item.month}
                ></div>
              </div>
            ))}
          </div>

        </div>

        {/* Top Categories */}
        <div className="reports-category-card">

          <h3>Top Categories</h3>

          <div className="reports-category-list">
            {categories.map((category, index) => (
              <div className="reports-category-row" key={index}>
                <span>{category.name}</span>
                <span>{category.percentage}</span>
              </div>
            ))}
          </div>

        </div>

      </div>

      {/* Reports Grid */}
      <div className="reports-grid">

        {reports.map((report, index) => (
          <div className="report-card" key={index}>

            <h3>{report.title}</h3>

            <div className="report-card-inner">
              <p>{report.description}</p>
            </div>

          </div>
        ))}

      </div>

    </div>
  );
}