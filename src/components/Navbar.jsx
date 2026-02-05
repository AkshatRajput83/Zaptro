import { Link, NavLink } from "react-router-dom";
import { MapPin, ChevronDown, ShoppingCart, Menu, X } from "lucide-react";
import {
  SignedIn,
  SignedOut,
  SignInButton,
  UserButton,
} from "@clerk/clerk-react";
import { useCart } from "../context/CartContext";
import { useState } from "react";

const Navbar = ({ location, getLocation, openDropdown, setOpenDropdown }) => {
  const { cartItem = [] } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const cartCount = cartItem.length;

  const navLinkClass = ({ isActive }) =>
    `pb-2 transition-all duration-200 border-b-2 ${
      isActive
        ? "border-red-500 text-red-500 font-semibold"
        : "border-transparent text-gray-700 hover:text-red-500 hover:border-red-300"
    }`;

  const mobileNavLinkClass = ({ isActive }) =>
    `w-full text-left px-4 py-3 transition-all ${
      isActive
        ? "bg-red-50 text-red-500 font-semibold border-l-4 border-red-500"
        : "text-gray-700 hover:bg-gray-50"
    }`;

  return (
    <div className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-3 md:px-4 py-3 md:py-4">
        <div className="flex justify-between items-center gap-2 md:gap-6">

          {/* LOGO */}
          <Link to="/" className="hover:opacity-80 transition flex-shrink-0">
            <h1 className="font-bold text-2xl md:text-3xl tracking-tight">
              <span className="text-red-500 font-serif text-3xl md:text-4xl">Z</span>
              <span className="hidden sm:inline">aptro</span>
            </h1>
          </Link>

          {/* LOCATION (Desktop only) */}
          <div
            className="hidden lg:flex gap-2 cursor-pointer text-gray-700 items-center hover:text-red-500 transition p-2 rounded hover:bg-gray-100"
            onClick={() => setOpenDropdown(!openDropdown)}
          >
            <MapPin className="text-red-500" size={18} />
            <span className="font-medium text-sm">
              {location
                ? `${location.city || location.county}, ${location.state}`
                : "Add Address"}
            </span>
            <ChevronDown size={16} />
          </div>

          {/* DESKTOP MENU */}
          <nav className="hidden md:flex flex-1 justify-center">
            <ul className="flex gap-4 lg:gap-8 items-center">

              <li><NavLink to="/" className={navLinkClass}>Home</NavLink></li>
              <li><NavLink to="/products" className={navLinkClass}>Products</NavLink></li>
              <li><NavLink to="/about" className={navLinkClass}>About</NavLink></li>
              <li><NavLink to="/contact" className={navLinkClass}>Contact</NavLink></li>

              {/* MY CART */}
              <li>
                <Link
                  to="/cart"
                  className="relative flex items-center gap-1 text-gray-700 hover:text-red-500 transition"
                >
                  <ShoppingCart size={18} />
                  <span className="text-sm font-medium">My Cart</span>

                  {cartCount > 0 && (
                    <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center animate-pulse">
                      {cartCount}
                    </span>
                  )}
                </Link>
              </li>

              {/* LOGIN / PROFILE */}
              <li>
                <SignedOut>
                  <SignInButton>
                    <button className="bg-red-500 text-white px-3 py-2 rounded-lg hover:bg-red-600 transition font-semibold text-sm">
                      Login
                    </button>
                  </SignInButton>
                </SignedOut>

                <SignedIn>
                  <UserButton afterSignOutUrl="/" />
                </SignedIn>
              </li>

            </ul>
          </nav>

          {/* RIGHT ICONS (Mobile) */}
          <div className="flex gap-2 items-center md:hidden">
            <Link to="/cart" className="relative">
              <ShoppingCart size={22} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 hover:bg-gray-100 rounded"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* MOBILE MENU */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t mt-3">
            <nav className="flex flex-col">
              <NavLink to="/" className={mobileNavLinkClass} onClick={() => setMobileMenuOpen(false)}>Home</NavLink>
              <NavLink to="/products" className={mobileNavLinkClass} onClick={() => setMobileMenuOpen(false)}>Products</NavLink>
              <NavLink to="/about" className={mobileNavLinkClass} onClick={() => setMobileMenuOpen(false)}>About</NavLink>
              <NavLink to="/contact" className={mobileNavLinkClass} onClick={() => setMobileMenuOpen(false)}>Contact</NavLink>

              <div className="border-t mt-2 pt-3 px-4">
                <SignedOut>
                  <SignInButton>
                    <button className="w-full bg-red-500 text-white py-2 rounded-lg font-semibold">
                      Login
                    </button>
                  </SignInButton>
                </SignedOut>

                <SignedIn>
                  <UserButton afterSignOutUrl="/" />
                </SignedIn>
              </div>
            </nav>
          </div>
        )}
      </div>

      {/* LOCATION DROPDOWN */}
      {openDropdown && (
        <div className="hidden md:block border-t bg-gray-50 py-3">
          <div className="max-w-7xl mx-auto px-4">
            <p className="font-semibold mb-2 text-gray-700">Use your current location</p>
            <button
              onClick={getLocation}
              className="w-full md:w-64 bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition font-semibold"
            >
              📍 Detect Location
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;
