import { Link } from "react-router-dom";
import {
  TrendingUp,
  Receipt,
  Wallet,
  AlertTriangle,
  Truck,
  ArrowUpRight,
  ArrowDownRight,
  ShoppingCart,
  PackagePlus,
  ArrowLeftRight,
  FileBarChart2,
} from "lucide-react";
import "./Dashboard.css";

const kpiCards = [
  {
    title: "Today's Sales",
    value: "৳ 1,84,500",
    subtext: "vs yesterday +8%",
    icon: TrendingUp,
    tone: "positive",
  },
  {
    title: "Invoices",
    value: "426",
    subtext: "Avg basket ৳ 433",
    icon: Receipt,
    tone: "info",
  },
  {
    title: "Gross Profit",
    value: "৳ 38,200",
    subtext: "Margin 20.7%",
    icon: Wallet,
    tone: "warning",
  },
  {
    title: "Low / Expiring Items",
    value: "23",
    subtext: "Needs reorder",
    icon: AlertTriangle,
    tone: "danger",
  },
  {
    title: "Due to Suppliers",
    value: "৳ 4,20,000",
    subtext: "7 invoices",
    icon: Truck,
    tone: "neutral",
  },
];

const last7DaysSales = [
  { day: "Sat", amount: "৳ 1.42L", percent: 56 },
  { day: "Sun", amount: "৳ 1.75L", percent: 72 },
  { day: "Mon", amount: "৳ 1.31L", percent: 50 },
  { day: "Tue", amount: "৳ 1.98L", percent: 84 },
  { day: "Wed", amount: "৳ 1.64L", percent: 68 },
  { day: "Thu", amount: "৳ 2.24L", percent: 96 },
  { day: "Fri", amount: "৳ 1.85L", percent: 79 },
];

const paymentMix = [
  { method: "Cash", share: 52, dotClass: "dot-cash" },
  { method: "bKash / Nagad", share: 31, dotClass: "dot-mobile" },
  { method: "Card", share: 14, dotClass: "dot-card" },
  { method: "Credit", share: 3, dotClass: "dot-credit" },
];

const branchRanking = [
  { name: "Main Branch (HQ)", sales: "৳ 98,400", status: "up" },
  { name: "Sonadanga Branch", sales: "৳ 54,100", status: "up" },
  { name: "Central Warehouse", sales: "৳ 32,000", status: "down" },
];

const stockAlerts = [
  {
    id: 1,
    product: "Miniket Rice 5kg",
    stock: 12,
    reorder: 40,
    status: "Low",
    variant: "danger",
  },
  {
    id: 2,
    product: "Fresh Milk 1L",
    stock: 30,
    reorder: 20,
    status: "Expires in 3d",
    variant: "warning",
  },
  {
    id: 3,
    product: "Soybean Oil 2L",
    stock: 18,
    reorder: 25,
    status: "Low",
    variant: "danger",
  },
  {
    id: 4,
    product: "Rupchanda Fortified Oil 5L",
    stock: 9,
    reorder: 18,
    status: "Low",
    variant: "danger",
  },
];

const quickActions = [
  { label: "New Sale", to: "/pos", icon: ShoppingCart, primary: true },
  { label: "Add Purchase", to: "/purchases", icon: PackagePlus, primary: false },
  { label: "Stock Transfer", to: "/inventory", icon: ArrowLeftRight, primary: false },
  { label: "Day-end Report", to: "/reports", icon: FileBarChart2, primary: false },
];

export default function Dashboard() {
  return (
    <div className="dashboard">
      {/* Top 5 KPI Cards */}
      <section className="kpi-grid" aria-label="Key metrics">
        {kpiCards.map((card) => {
          const Icon = card.icon;
          return (
            <article key={card.title} className="dash-card kpi-card">
              <div className="kpi-top">
                <span className="kpi-title">{card.title}</span>
                <span className={`kpi-icon tone-${card.tone}`}>
                  <Icon size={18} strokeWidth={2.2} />
                </span>
              </div>
              <div className="kpi-value">{card.value}</div>
              <div className="kpi-sub">{card.subtext}</div>
            </article>
          );
        })}
      </section>

      {/* Middle 3 Analytics Cards */}
      <section className="mid-grid">
        {/* Sales Last 7 Days */}
        <article className="dash-card sales-card">
          <div className="card-head">
            <h3>Sales — last 7 days</h3>
            <span className="muted-text">Total ৳ 12.19L</span>
          </div>

          <div
            className="bar-chart"
            role="img"
            aria-label="Sales bar chart for the last 7 days"
          >
            {last7DaysSales.map((item) => (
              <div key={item.day} className="bar-col">
                <span className="bar-tip">{item.amount}</span>
                <div className="bar-track">
                  <div
                    className="bar-fill"
                    style={{ height: `${item.percent}%` }}
                  />
                </div>
                <span className="bar-day">{item.day}</span>
              </div>
            ))}
          </div>
        </article>

        {/* Payment Mix */}
        <article className="dash-card">
          <div className="card-head">
            <h3>Payment mix</h3>
            <span className="muted-text">Share</span>
          </div>
          <ul className="dash-list">
            {paymentMix.map((item) => (
              <li key={item.method} className="list-row mix-row">
                <div className="mix-meta">
                  <div className="pay-label">
                    <span className={`color-dot ${item.dotClass}`} />
                    <span>{item.method}</span>
                  </div>
                  <strong className="list-val">{item.share}%</strong>
                </div>
                <div className="mix-track">
                  <div
                    className={`mix-fill ${item.dotClass}`}
                    style={{ width: `${item.share}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </article>

        {/* Branch Ranking */}
        <article className="dash-card">
          <div className="card-head">
            <h3>Branch ranking</h3>
            <span className="muted-text">Today</span>
          </div>
          <ul className="dash-list">
            {branchRanking.map((branch, idx) => (
              <li key={branch.name} className="list-row">
                <div>
                  <div className="branch-name">
                    <span className="rank-num">#{idx + 1}</span> {branch.name}
                  </div>
                  <div className="branch-sales">{branch.sales}</div>
                </div>
                <span
                  className={`trend-badge ${
                    branch.status === "up" ? "is-up" : "is-down"
                  }`}
                >
                  {branch.status === "up" ? (
                    <ArrowUpRight size={16} />
                  ) : (
                    <ArrowDownRight size={16} />
                  )}
                </span>
              </li>
            ))}
          </ul>
        </article>
      </section>

      {/* Bottom 2 Actionable Cards */}
      <section className="bottom-grid">
        {/* Stock Alerts */}
        <article className="dash-card">
          <div className="card-head">
            <h3>Stock alerts</h3>
            <Link to="/inventory" className="view-link">
              View all
            </Link>
          </div>

          <div className="table-wrap">
            <table className="stock-table">
              <thead>
                <tr>
                  <th>PRODUCT</th>
                  <th>STOCK</th>
                  <th>REORDER</th>
                  <th>STATUS</th>
                </tr>
              </thead>
              <tbody>
                {stockAlerts.map((row) => (
                  <tr key={row.id}>
                    <td className="product-name">{row.product}</td>
                    <td>{row.stock}</td>
                    <td>{row.reorder}</td>
                    <td>
                      <span className={`status-text status-${row.variant}`}>
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>

        {/* Quick Actions */}
        <article className="dash-card quick-card">
          <div className="card-head">
            <h3>Quick actions</h3>
          </div>

          <div className="actions-stack">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <Link
                  key={action.label}
                  to={action.to}
                  className={`action-btn ${action.primary ? "is-primary" : ""}`}
                >
                  <Icon size={17} />
                  <span>{action.label}</span>
                </Link>
              );
            })}
          </div>
        </article>
      </section>
    </div>
  );
}