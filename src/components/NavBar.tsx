import { Link, NavLink } from "react-router-dom";

export const NavBar = () => {
  return (
    <header className="w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link to="/" className="font-semibold">Green Doctor</Link>
        <nav className="flex items-center gap-6 text-sm">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `hover:underline underline-offset-4 ${isActive ? "font-medium" : ""}`
            }
            end
          >
            Home
          </NavLink>
          <NavLink
            to="/login"
            className={({ isActive }) =>
              `hover:underline underline-offset-4 ${isActive ? "font-medium" : ""}`
            }
          >
            Login
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              `hover:underline underline-offset-4 ${isActive ? "font-medium" : ""}`
            }
          >
            About Us
          </NavLink>
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `hover:underline underline-offset-4 ${isActive ? "font-medium" : ""}`
            }
          >
            Contact Us
          </NavLink>
        </nav>
      </div>
    </header>
  );
};

export default NavBar;


