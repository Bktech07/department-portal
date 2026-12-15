
import { Link, NavLink } from "react-router-dom";
import { GraduationCap, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const publicLinks = [
    { name: "Home", path: "/" },
    { name: "Announcements", path: "/announcements" },
    { name: "Submit Request", path: "/submit-request" },
    { name: "Track Request", path: "/track-request" }
  ];

  const portalLinks = [
    { name: "Student Portal", path: "/student/login", variant: "primary" },
    { name: "Lecturer Portal", path: "/lecturer/login", variant: "outline" }
  ];

  const desktopNavClass = ({ isActive }) =>
    isActive
      ? "text-blue-300 font-semibold whitespace-nowrap"
      : "text-slate-200 hover:text-white transition whitespace-nowrap";

  const portalDesktopClass = (variant, isActive) => {
    const base =
      "px-3.5 py-2 rounded-lg text-sm font-medium transition whitespace-nowrap";

    if (variant === "primary") {
      return `${base} ${
        isActive
          ? "bg-blue-500 text-white ring-2 ring-blue-300"
          : "bg-blue-600 hover:bg-blue-500 text-white"
      }`;
    }

    return `${base} border ${
      isActive
        ? "border-blue-300 bg-white/15 text-white"
        : "border-white/30 hover:bg-white/10 text-white"
    }`;
  };

  return (
    <header className="bg-brand-900 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-5 py-4 flex justify-between items-center gap-4">
        <Link to="/" className="flex items-center gap-3 shrink-0">
          <GraduationCap size={34} className="text-blue-300" />

          <div>
            <h1 className="font-bold text-lg leading-tight">
              Department Portal
            </h1>
            <p className="text-xs text-blue-200">
              Student Information & Helpdesk
            </p>
          </div>
        </Link>

        <button
          type="button"
          className="lg:hidden p-2 rounded-lg hover:bg-white/10 transition"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>

        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-5 text-sm"
        >
          {publicLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={desktopNavClass}
            >
              {link.name}
            </NavLink>
          ))}

          <span className="h-5 w-px bg-white/20" aria-hidden="true" />

          <div className="flex items-center gap-2.5">
            {portalLinks.map((portal) => (
              <NavLink
                key={portal.path}
                to={portal.path}
                className={({ isActive }) =>
                  portalDesktopClass(portal.variant, isActive)
                }
              >
                {portal.name}
              </NavLink>
            ))}
          </div>
        </nav>
      </div>

      {open && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-white/10 flex flex-col px-5 py-4 gap-3"
        >
          {publicLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `py-1.5 ${
                  isActive
                    ? "text-blue-300 font-semibold"
                    : "text-slate-200 hover:text-white"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}

          <div className="pt-3 mt-1 border-t border-white/10 flex flex-col gap-2.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-200">
              Portal Access
            </p>

            {portalLinks.map((portal) => (
              <NavLink
                key={portal.path}
                to={portal.path}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `${portalDesktopClass(portal.variant, isActive)} text-center`
                }
              >
                {portal.name}
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
