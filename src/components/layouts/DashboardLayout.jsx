import { useState } from "react";
import Sidebar from "./Sidebar.jsx";
import Header from "./Header.jsx";
import { Outlet } from "react-router-dom";


export default function DashboardLayout() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);


  // Demo user. it will sync from database context
  const currentUser = {
    name: "Abir Hossain",
    role: "Admin",
  };

  const handleToggleSidebar = () => {
    if (window.innerWidth < 992) {
      setIsMobileOpen((prev) => !prev);
    } else {
      setIsCollapsed((prev) => !prev);
    }
  };

  return (
    <div className="d-flex">
      <Sidebar
        isCollapsed={isCollapsed}
        isMobileOpen={isMobileOpen}
        onCloseMobile={() => setIsMobileOpen(false)}
        currentUser={currentUser}
      />

      <div className="main-content">
        <Header onToggleSidebar={handleToggleSidebar} currentUser={currentUser} />

        <main className="p-4 flex-grow-1">
          <Outlet/>
        </main>
      </div>
    </div>
  );
}