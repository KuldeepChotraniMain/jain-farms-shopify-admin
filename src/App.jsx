import { Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import ProtectedRoute from "./routes/ProtectedRoute";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Orders from "./pages/Orders";
import Inventory from "./pages/Inventory";
import Products from "./pages/Products";
import ProductSorting from "./pages/ProductSorting";
import Categories from "./pages/Categories";
import Customers from "./pages/Customers";
import Wallet from "./pages/Wallet";
import PinCodes from "./pages/PinCodes";
import Notifications from "./pages/Notifications";
import Templates from "./pages/Templates";
import Marketing from "./pages/Marketing";
import Banners from "./pages/Banners";
import Discounts from "./pages/Discounts";
import TaxManagement from "./pages/TaxManagement";
import Delivery from "./pages/Delivery";
import Reports from "./pages/Reports";
import ComingSoon from "./pages/ComingSoon";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Dashboard />} />

          {/* Catalog */}
          <Route path="/products" element={<Products />} />
          <Route path="/products/sorting" element={<ProductSorting />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/inventory" element={<Inventory />} />

          {/* Sales */}
          <Route path="/orders" element={<Orders />} />
          <Route path="/customers" element={<Customers />} />
          <Route path="/wallet" element={<Wallet />} />
          <Route path="/discounts" element={<Discounts />} />

          {/* Delivery */}
          <Route path="/pincodes" element={<PinCodes />} />
          <Route path="/delivery" element={<Delivery />} />

          {/* Engagement */}
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/templates" element={<Templates />} />
          <Route path="/marketing" element={<Marketing />} />
          <Route path="/banners" element={<Banners />} />

          {/* Finance */}
          <Route path="/banking" element={<ComingSoon title="Banking" />} />
          <Route path="/finance" element={<ComingSoon title="Finance" />} />
          <Route path="/tax" element={<TaxManagement />} />
          <Route path="/reports" element={<Reports />} />

          <Route path="/purchases" element={<ComingSoon title="Purchases" />} />
        </Route>
      </Route>

      <Route path="/404" element={<NotFound />} />
      <Route path="*" element={<Navigate to="/404" replace />} />
    </Routes>
  );
}
