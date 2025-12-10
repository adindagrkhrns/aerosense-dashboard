import type { ReactNode } from "react";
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
import { Wind, History, User, Info } from "lucide-react";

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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left: Logo + Title */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center font-bold text-white">
              AS
            </div>

            <div>
              <span className="text-white text-xl font-bold">
                Aero<span className="text-cyan-100">Sense</span>
              </span>
              <p className="text-cyan-100 text-xs">IoT Air Quality Monitor</p>
            </div>
          </div>

          {/* Right: Navigation Links */}
          <div className="flex space-x-4">
            <NavLink
              to="/"
              label="Home"
              icon={<Wind className="w-5 h-5" />}
              active={isActive("/")}
            />
            <NavLink
              to="/history"
              label="Data History"
              icon={<History className="w-5 h-5" />}
              active={isActive("/history")}
            />
            <NavLink
              to="/about"
              label="About Us"
              icon={<Info className="w-5 h-5" />}
              active={isActive("/about")}
            />
            <NavLink
              to="/account"
              label="Account"
              icon={<User className="w-5 h-5" />}
              active={isActive("/account")}
            />
          </div>
        </div>
      </div>
    </nav>
  );
}

function NavLink({
  to,
  label,
  icon,
  active,
}: {
  to: string;
  label: string;
  icon: ReactNode;
  active: boolean;
}) {
  return (
    <Link
      to={to}
      className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
        active ? "bg-white text-cyan-600" : "text-white hover:bg-cyan-700"
      }`}
    >
      {icon}
      <span>{label}</span>
    </Link>
  );
}

// ⬇⬇⬇ INI PENTING: default export untuk main.tsx
export default App;
