import { BrowserRouter, Routes, Route } from "react-router-dom";

// Page Imports
import HomePage from "./landing_page/home/HomePage";
import Signup from "./landing_page/signup/Signup";
import AboutPage from "./landing_page/about/AboutPage";
import ProductPage from "./landing_page/products/ProductsPage"; // Note: renamed from ProductsPage to match your import
import PricingPage from "./landing_page/pricing/PricingPage";
import SupportPage from "./landing_page/support/SupportPage";

// Global Layout Imports
import Navbar from "./landing_page/Navbar";
import Footer from "./landing_page/Footer";

export default function App() {
  return (
    <BrowserRouter>
      {/* Navbar sits outside Routes so it stays persistent across page navigations */}
      <Navbar />

      {/* Main content area */}
      <main className="min-h-screen">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/product" element={<ProductPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/support" element={<SupportPage />} />
        </Routes>
      </main>

      {/* Footer sits outside Routes */}
      <Footer />
    </BrowserRouter>
  );
}
