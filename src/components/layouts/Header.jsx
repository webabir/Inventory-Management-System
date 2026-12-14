import { useEffect, useState } from "react";
import { useLocation, Link } from "react-router-dom";
import {
  Menu,
  Bell,
  User,
  LogOut,
  ShoppingCart,
  Store,
  Maximize2,
  Minimize2,
  AlertTriangle,
  Settings,
} from "lucide-react";


const routeTitles = {
  "/": "Dashboard",
  "/pos": "POS / Billing",
  "/sales-returns": "Sales & Returns",
  "/purchases": "Purchases & GRN",
  "/inventory": "Inventory",
  "/products": "Products & Barcode",
  "/suppliers": "Suppliers",
  "/customers": "Customers & Loyalty",
  "/promotions": "Promotions",
  "/accounting": "Accounting & VAT",
  "/hr-payroll": "HR & Payroll",
  "/reports": "Reports & Analytics",
  "/branches": "Branches",
  "/settings": "Settings & Roles",
  "/users": "Manage Users",
};

export default function Header({ onToggleSidebar, currentUser }) {
  const { pathname } = useLocation();
  const [selectedBranch, setSelectedBranch] = useState("Main Branch");
  const [isFullscreen, setIsFullscreen] = useState(false);

  const pageTitle = routeTitles[pathname] || "Dashboard";

  useEffect(() => {
    document.title = `${pageTitle} | SuperShop Pro`;
  }, [pageTitle]);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  return (
    <header className="top-header sticky-top px-3 px-md-4">
      <div className="d-flex align-items-center justify-content-between h-100">
        {/* Left: Sidebar Toggle + Page Title + Branch Switcher */}
        <div className="d-flex align-items-center gap-3">
          <button
            type="button"
            className="btn header-icon-btn"
            onClick={onToggleSidebar}
            title="Toggle Sidebar"
          >
            <Menu size={20} />
          </button>

          <div>
            <h1 className="header-page-title mb-0">{pageTitle}</h1>
          </div>

          {/* Branch Switcher (Desktop) */}
          <div className="dropdown d-none d-md-block ms-2">
            <button
              type="button"
              className="btn branch-switcher-btn dropdown-toggle d-flex align-items-center gap-2"
              data-bs-toggle="dropdown"
            >
              <Store size={15} className="text-success" />
              <span>{selectedBranch}</span>
            </button>
            <ul className="dropdown-menu shadow-sm border-light-subtle">
              <li>
                <button
                  type="button"
                  className="dropdown-item small"
                  onClick={() => setSelectedBranch("Main Branch")}
                >
                  Main Branch
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="dropdown-item small"
                  onClick={() => setSelectedBranch("Warehouse 01")}
                >
                  Warehouse 01
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="dropdown-item small"
                  onClick={() => setSelectedBranch("Warehouse 02")}
                >
                  Warehouse 02
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Right: Quick POS + Fullscreen + Stock Alerts + User Profile */}
        <div className="d-flex align-items-center gap-2 gap-md-3">
          {pathname !== "/pos" && (
            <Link
              to="/pos"
              className="btn btn-pos-quick d-flex align-items-center gap-2"
            >
              <ShoppingCart size={16} />
              <span className="d-none d-sm-inline">POS</span>
            </Link>
          )}

          {/* Fullscreen Toggle */}
          <button
            type="button"
            className="btn header-icon-btn d-none d-md-flex"
            onClick={toggleFullscreen}
            title={isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
          >
            {isFullscreen ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
          </button>

          {/* Low-Stock Notification Dropdown */}
          <div className="dropdown">
            <button
              type="button"
              className="btn header-icon-btn position-relative"
              data-bs-toggle="dropdown"
              title="Notifications"
            >
              <Bell size={18} />
              <span className="notification-dot"></span>
            </button>

            <div className="dropdown-menu dropdown-menu-end notification-dropdown shadow border-light-subtle p-0">
              <div className="px-3 py-2 border-bottom d-flex justify-content-between align-items-center">
                <span className="fw-semibold small">Stock Alerts</span>
                <span className="badge bg-danger-subtle text-danger">2 Low</span>
              </div>

              <div className="p-2">
                <Link
                  to="/inventory"
                  className="dropdown-item rounded d-flex align-items-start gap-2 py-2"
                >
                  <AlertTriangle size={16} className="text-warning mt-1 flex-shrink-0" />
                  <div className="small">
                    <div className="fw-medium text-dark">Low Stock: Miniket Rice 5kg</div>
                    <div className="text-muted" style={{ fontSize: "12px" }}>
                      Only 4 bags left in stock
                    </div>
                  </div>
                </Link>

                <Link
                  to="/inventory"
                  className="dropdown-item rounded d-flex align-items-start gap-2 py-2"
                >
                  <AlertTriangle size={16} className="text-danger mt-1 flex-shrink-0" />
                  <div className="small">
                    <div className="fw-medium text-dark">Out of Stock: Soybean Oil 2L</div>
                    <div className="text-muted" style={{ fontSize: "12px" }}>
                      Reorder required immediately
                    </div>
                  </div>
                </Link>
              </div>
            </div>
          </div>

          {/* User Profile Dropdown */}
          <div className="dropdown">
            <button
              type="button"
              className="btn user-profile-btn d-flex align-items-center gap-2 dropdown-toggle"
              data-bs-toggle="dropdown"
            >
              <div className="user-avatar">
                <User size={16} />
              </div>
              <div className="text-start d-none d-lg-block lh-1">
                <div className="fw-semibold text-dark" style={{ fontSize: "13px" }}>
                  {currentUser?.name || "Admin User"}
                </div>
                <small className="text-muted" style={{ fontSize: "11px" }}>
                  {currentUser?.role || "Admin"}
                </small>
              </div>
            </button>

            <ul className="dropdown-menu dropdown-menu-end shadow border-light-subtle mt-1">
              <li className="px-3 py-2 border-bottom d-lg-none">
                <div className="fw-semibold small">{currentUser?.name || "Admin User"}</div>
                <div className="text-muted" style={{ fontSize: "12px" }}>
                  {currentUser?.role || "Admin"}
                </div>
              </li>
              <li>
                <Link
                  to="/settings"
                  className="dropdown-item small d-flex align-items-center gap-2 py-2"
                >
                  <Settings size={15} />
                  <span>Account & Roles</span>
                </Link>
              </li>
              <li>
                <hr className="dropdown-divider my-1" />
              </li>
              <li>
                <button
                  type="button"
                  className="dropdown-item small text-danger d-flex align-items-center gap-2 py-2"
                >
                  <LogOut size={15} />
                  <span>Logout</span>
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </header>
  );
}