import React from "react";
import { GoogleOAuthProvider } from "@react-oauth/google";

import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import ContactPage from "./pages/ContactPage";
import AuthPage from "./pages/Auth";
import BookingPage from "./pages/BookingPage";
import ProductsPage from "./pages/ProductsPage";
import Admin from "./pages/Admin";
import AdminCategories from "./pages/admin/Categories";
import AdminProducts from "./pages/admin/Products";
import ProductDetail from "./pages/ProductDetail"; // ✅ ADD THIS
import Services from "./pages/Services";
import ServiceDetail from "./pages/ServiceDetail";
import MyBookings from "./pages/MyBookings";
import KhaltiPayment from "./components/KhaltiPayment";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import MyOrders from "./pages/MyOrders";
import SearchResults from "./pages/SearchResults";

import { AuthProvider } from "./contexts/AuthContext";
import { ToastProvider } from "./contexts/ToastContext";
import { CartProvider } from "./contexts/CartContext";
import ProtectedRoute from "./components/ProtectedRoute";

// ✅ Wrapper component to conditionally show/hide Navbar and Footer
function Layout({ children }) {
  const location = useLocation();
  // ✅ Check if current path is admin route
  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <div className="bg-slate-950 text-white min-h-screen flex flex-col">
      {/* ✅ Show Navbar only on non-admin routes */}
      {!isAdminRoute && <Navbar />}

      <div className="flex-grow">{children}</div>

      {/* ✅ Show Footer only on non-admin routes */}
      {!isAdminRoute && <Footer />}
    </div>
  );
}

const GOOGLE_CLIENT_ID =
  import.meta.env.VITE_GOOGLE_CLIENT_ID ||
  "561084026724-5154bgi70kg8cs9jd5hnlshftil46cod.apps.googleusercontent.com";

export default function App() {
  const googleClientId =
    import.meta.env.VITE_GOOGLE_CLIENT_ID || GOOGLE_CLIENT_ID;

  if (!import.meta.env.VITE_GOOGLE_CLIENT_ID) {
    console.warn(
      "⚠️ VITE_GOOGLE_CLIENT_ID is not set in environment variables",
    );
  }

  return (
    <GoogleOAuthProvider clientId={googleClientId}>
      <Router>
        <AuthProvider>
          <ToastProvider>
            <CartProvider>
              <Routes>
                <Route
                  path="/cart"
                  element={
                    <Layout>
                      <CartPage />
                    </Layout>
                  }
                />
                <Route
                  path="/checkout"
                  element={
                    <ProtectedRoute>
                      <Layout>
                        <CheckoutPage />
                      </Layout>
                    </ProtectedRoute>
                  }
                />

                <Route
                  path="/my-orders"
                  element={
                    <ProtectedRoute>
                      <Layout>
                        <MyOrders />
                      </Layout>
                    </ProtectedRoute>
                  }
                />

                {/* <Routes> */}
                <Route
                  path="/product/:id"
                  element={
                    <Layout>
                      <ProductDetail />
                    </Layout>
                  }
                />

                <Route
                  path="/contact"
                  element={
                    <Layout>
                      <ContactPage />
                    </Layout>
                  }
                />

                {/* ✅ Public Routes - Clean and Simple */}
                <Route
                  path="/"
                  element={
                    <Layout>
                      <Home />
                    </Layout>
                  }
                />
                <Route
                  path="/login"
                  element={
                    <Layout>
                      <AuthPage />
                    </Layout>
                  }
                />
                <Route
                  path="/products"
                  element={
                    <Layout>
                      <ProductsPage />
                    </Layout>
                  }
                />
                <Route
                  path="/booking"
                  element={
                    <Layout>
                      <BookingPage />
                    </Layout>
                  }
                />

                <Route
                  path="/services"
                  element={
                    <Layout>
                      <Services />
                    </Layout>
                  }
                />
                <Route
                  path="/service/:id"
                  element={
                    <Layout>
                      <ServiceDetail />
                    </Layout>
                  }
                />
                <Route
                  path="/my-bookings"
                  element={
                    <ProtectedRoute>
                      <Layout>
                        <MyBookings />
                      </Layout>
                    </ProtectedRoute>
                  }
                />

                {/* ✅ Payment Routes */}
                <Route
                  path="/payment"
                  element={
                    <Layout>
                      <KhaltiPayment />
                    </Layout>
                  }
                />
                <Route
                  path="/payment-callback"
                  element={
                    <Layout>
                      <KhaltiPayment />
                    </Layout>
                  }
                />

                <Route
                  path="/search"
                  element={
                    <Layout>
                      <SearchResults />
                    </Layout>
                  }
                />

                {/* ✅ Protected Admin Routes - NO Navbar or Footer */}
                <Route
                  path="/admin"
                  element={
                    <ProtectedRoute>
                      <Admin />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/categories"
                  element={
                    <ProtectedRoute>
                      <AdminCategories />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/products"
                  element={
                    <ProtectedRoute>
                      <AdminProducts />
                    </ProtectedRoute>
                  }
                />

                {/* ✅ 404 Page */}
                <Route
                  path="*"
                  element={
                    <Layout>
                      <div className="min-h-screen flex items-center justify-center">
                        <div className="text-center">
                          <p className="text-6xl font-black text-gray-700 mb-4">
                            404
                          </p>
                          <p className="text-gray-400 mb-4">Page not found</p>
                          <a href="/" className="text-amber-500 underline">
                            Go Home
                          </a>
                        </div>
                      </div>
                    </Layout>
                  }
                />
              </Routes>
            </CartProvider>
          </ToastProvider>
        </AuthProvider>
      </Router>
    </GoogleOAuthProvider>
  );
}
