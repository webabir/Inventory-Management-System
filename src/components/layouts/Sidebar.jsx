import {
  LayoutGrid,
  ShoppingCart,
  ReceiptText,
  Truck,
  Box,
  Tag,
  Building2,
  UserCheck,
  Percent,
  Wallet,
  UserPlus,
  BarChart2,
  LocateFixed,
  X,
  User,
  Zap
} from "lucide-react";
import { NavLink } from "react-router-dom";

const menuGroups = [
  {
    section: "MAIN",
    items: [
      { label: "Dashboard", path: "/", end: true, roles: ["Admin"], icon: LayoutGrid},
      { label: "POS / Billing", path: "/pos", roles: ["Admin"], icon: ShoppingCart },
    ],
  },
  {
    section: "OPERATIONS",
    items: [
      { label: "Sales & Returns", path: "/sales-returns", roles: ["Admin"], icon: ReceiptText },
      { label: "Purchases & GRN", path: "/purchases", roles: ["Admin"], icon: Truck },
      { label: "Inventory", path: "/inventory", roles: ["Admin"], icon: Box },
      { label: "Products & Barcode", path: "/products", roles: ["Admin"], icon: Tag },
      { label: "Suppliers", path: "/suppliers", roles: ["Admin"], icon: Building2 },
    ],
  },
  {
    section: "CUSTOMERS",
    items: [
      { label: "Customers & Loyalty", path: "/customers", roles: ["Admin"], icon: UserCheck },
      { label: "Promotions", path: "/promotions", roles: ["Admin"], icon: Percent },
    ],
  },
  {
    section: "BUSINESS",
    items: [
      { label: "Accounting & VAT", path: "/accounting", roles: ["Admin"], icon: Wallet },
      { label: "HR & Payroll", path: "/hr-payroll", roles: ["Admin"], icon: UserPlus },
      { label: "Reports & Analytics", path: "/reports", roles: ["Admin"], icon: BarChart2 },
      { label: "Branches", path: "/branches", roles: ["Admin"], icon: Building2 },
      { label: "Settings & Roles", path: "/settings", roles: ["Admin"], icon: LocateFixed },
    ],
  },
  {
    section: "Users",
    items: [
      { label: "Manage Users", path: "/users", roles: ["Admin"], icon: User }
    ]
  }
];

export default function Sidebar({ isCollapsed, isMobileOpen, onCloseMobile, currentUser }) {
  return (
    <>
      {isMobileOpen && <div className="overlay d-lg-none" onClick={onCloseMobile}></div>}

      <aside
        className={`sidebar p-3 d-flex flex-column ${isCollapsed ? "collapsed" : ""} ${
          isMobileOpen ? "mobile-open" : ""
        }`}
      >
        {/* Brand */}
        <div className="d-flex align-items-center justify-content-between pb-3 mb-3 border-bottom border-secondary">
          <div className="d-flex align-items-center gap-2">
            <Zap color="var(--secondary)"/>
            <span className="fs-5 fw-bold">SuperShop Pro</span>
          </div>

          <button
            type="button"
            className="btn btn-sm text-white d-lg-none"
            onClick={onCloseMobile}
          >
            <X size={20} />
          </button>
        </div>

        {menuGroups.map((group) => {
          const visibleItems = group.items.filter((item) => item.roles.includes(currentUser.role));
          if (visibleItems.length === 0) return null;

          return (
            <div className="mt-3 px-2" key={group.section}>
              <div
                className="ps-1 mb-1 text-uppercase text-secondary fw-semibold"
                style={{ fontSize: "11px", letterSpacing: "0.06em" }}
              >
                {group.section}
              </div>

              <ul className="nav flex-column">
                {visibleItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li className="nav-item" key={item.label}>

                      <NavLink to={item.path} className={`nav-link d-flex align-items-center gap-2`}>
                         <Icon size={18} />
                         <span>{item.label}</span>
                      </NavLink>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </aside>
    </>
  );
}