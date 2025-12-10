import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useLocation,
} from "react-router-dom";

import { Home } from "./pages/Home";
import { DataHistory } from "./pages/DataHistory";
import { Account } from "./pages/Account";
import { AboutUs } from "./pages/AboutUs";

import { WindIcon, HistoryIcon, UserIcon, InfoIcon } from "lucide-react";

export function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gradient-to-br from-cyan-50 to-sky-100">
        <Navigation />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/history" element={<DataHistory />} />
          <Route path="/account" element={<Account />} />
          <Route path="/about" element={<AboutUs />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

function Navigation() {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-gradient-to-r from-cyan-600 to-sky-500 shadow-lg">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8">
        {/* flex-wrap + gap supaya rapi di HP */}
        <div className="flex flex-wrap items-center justify-between gap-3 py-2 sm:py-3">
          {/* Logo + text kiri */}
          <div className="flex items-center space-x-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/20 text-sm font-semibold text-white sm:h-10 sm:w-10">
              AS
            </div>
            <div className="leading-tight">
              <span className="block text-sm font-bold text-white sm:text-base">
                Aero<span className="text-cyan-100">Sense</span>
              </span>
              <p className="text-[10px] text-cyan-100 sm:text-xs">
                IoT Air Quality Monitor
              </p>
            </div>
          </div>

          {/* Link kanan – wrap dan kecilin di HP */}
          <div className="flex w-full flex-wrap items-center justify-end gap-2 sm:w-auto">
            <Link
              to="/"
              className={`flex items-center space-x-1.5 rounded-lg px-3 py-1.5 text-sm transition-colors sm:px-4 sm:py-2 sm:text-base ${
                isActive("/")
                  ? "bg-white text-cyan-600"
                  : "text-white hover:bg-cyan-700/70"
              }`}
            >
              <WindIcon className="h-4 w-4 sm:h-5 sm:w-5" />
              <span>Home</span>
            </Link>

            <Link
              to="/history"
              className={`flex items-center space-x-1.5 rounded-lg px-3 py-1.5 text-sm transition-colors sm:px-4 sm:py-2 sm:text-base ${
                isActive("/history")
                  ? "bg-white text-cyan-600"
                  : "text-white hover:bg-cyan-700/70"
              }`}
            >
              <HistoryIcon className="h-4 w-4 sm:h-5 sm:w-5" />
              <span>Data History</span>
            </Link>

            <Link
              to="/about"
              className={`flex items-center space-x-1.5 rounded-lg px-3 py-1.5 text-sm transition-colors sm:px-4 sm:py-2 sm:text-base ${
                isActive("/about")
                  ? "bg-white text-cyan-600"
                  : "text-white hover:bg-cyan-700/70"
              }`}
            >
              <InfoIcon className="h-4 w-4 sm:h-5 sm:w-5" />
              <span>About Us</span>
            </Link>

            <Link
              to="/account"
              className={`flex items-center space-x-1.5 rounded-lg px-3 py-1.5 text-sm transition-colors sm:px-4 sm:py-2 sm:text-base ${
                isActive("/account")
                  ? "bg-white text-cyan-600"
                  : "text-white hover:bg-cyan-700/70"
              }`}
            >
              <UserIcon className="h-4 w-4 sm:h-5 sm:w-5" />
              <span>Account</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
