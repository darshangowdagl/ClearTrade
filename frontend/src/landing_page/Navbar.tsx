import { Menu } from "lucide-react";
import { Link } from "react-router-dom"; // 1. Import Link

export default function Navbar() {
  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0 flex items-center">
            {/* 2. Change <a> to <Link> and use 'to' instead of 'href' */}
            <Link to="/">
              <img src="/images/logo.svg" alt="Zerodha Logo" className="w-32" />
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center lg:hidden">
            <button className="text-gray-500 hover:text-gray-700 focus:outline-none">
              <Menu className="h-6 w-6" />
            </button>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex lg:items-center lg:space-x-8">
            <Link
              to="/signup"
              className="text-gray-500 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors"
            >
              Signup
            </Link>
            <Link
              to="/about"
              className="text-gray-500 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors"
            >
              About
            </Link>
            <Link
              to="/product"
              className="text-gray-500 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors"
            >
              Product
            </Link>
            <Link
              to="/pricing"
              className="text-gray-500 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors"
            >
              Pricing
            </Link>
            <Link
              to="/support"
              className="text-gray-500 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors"
            >
              Support
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
