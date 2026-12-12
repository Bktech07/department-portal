
import { Link, NavLink } from "react-router-dom";
import { GraduationCap, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { name: "Home", path: "/" },
    { name: "Announcements", path: "/announcements" },
    { name: "Submit Request", path: "/submit-request" },
    { name: "Track Request", path: "/track-request" }
  ];

  return (
    <header className="bg-brand-900 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-5 py-4 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-3">
          <GraduationCap size={34} className="text-blue-300" />

          <div>
            <h1 className="font-bold text-lg">
              Department Portal
            </h1>
            <p className="text-xs text-blue-200">
              Student Information & Helpdesk
            </p>
          </div>
        </Link>

        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
        >
          {open ? <X /> : <Menu />}
        </button>

        <nav className="hidden md:flex items-center gap-6">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                isActive
                  ? "text-blue-300 font-semibold"
                  : "text-slate-200 hover:text-white transition"
              }
            >
              {link.name}
            </NavLink>
          ))}

          <Link
            to="/admin/login"
            className="bg-gray-200 hover:bg-gray-100 px-4 py-2 rounded-lg"
          >
            Admin Login
          </Link>
        </nav>
      </div>

      {open && (
        <nav className="md:hidden flex flex-col px-5 pb-5 gap-4">
          {links.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setOpen(false)}
              className="text-slate-200"
            >
              {link.name}
            </Link>
          ))}

          <Link
            to="/admin/login"
            onClick={() => setOpen(false)}
          >
            Admin Login
          </Link>
        </nav>
      )}
    </header>
  );
}
