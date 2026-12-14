import { Routes, Route } from "react-router-dom";
import DashboardLayout from './../components/layouts/DashboardLayout.jsx';

import Dashboard from './../features/dashboard/Dashboard';
import PosBilling from "./../features/posBilling/PosBilling";
import SalesReturns from "./../features/salesReturn/SalesReturn";
import Purchases from "./../features/purchasesGrn/PurchasesGrn";
import Inventory from "./../features/inventory/Inventory";
import Products from "./../features/productsBarcode/ProductsBarcode";
import Suppliers from "./../features/suppliers/Suppliers";
import Customers from "./../features/customers/Customers";
import Promotions from "./../features/promotions/Promotions";
import Accounting from "./../features/accounting/Accounting";
import HrPayroll from "./../features/hrPayroll/HrPayroll";
import Reports from "./../features/reportsAnalytics/ReportsAnalytics";
import Branches from "./../features/branches/Branches";
import Settings from "./../features/settingsRoles/SettingsRoles";
import Users from "./../features/users/Users";



export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<DashboardLayout/>}>
          <Route index element={<Dashboard/>}/>
          <Route path="pos" element={<PosBilling title="POS / Billing" />} />
          <Route path="sales-returns" element={<SalesReturns title="Sales & Returns" />} />
          <Route path="purchases" element={<Purchases title="Purchases & GRN" />} />
          <Route path="inventory" element={<Inventory title="Inventory" />} />
          <Route path="products" element={<Products title="Products & Barcode" />} />
          <Route path="suppliers" element={<Suppliers title="Suppliers" />} />
          <Route path="customers" element={<Customers title="Customers & Loyalty" />} />
          <Route path="promotions" element={<Promotions title="Promotions" />} />
          <Route path="accounting" element={<Accounting title="Accounting & VAT" />} />
          <Route path="hr-payroll" element={<HrPayroll title="HR & Payroll" />} />
          <Route path="reports" element={<Reports title="Reports & Analytics" />} />
          <Route path="branches" element={<Branches title="Branches" />} />
          <Route path="settings" element={<Settings title="Settings & Roles" />} />
          <Route path="users" element={<Users title="Users" />} />
      </Route>

     
    </Routes>
  );
}