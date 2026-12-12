
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Megaphone,
  ClipboardList,
  LogOut,
  GraduationCap
} from "lucide-react";

export default function AdminLayout() {
  const navigate = useNavigate();

  const logout = () => {
    sessionStorage.removeItem("adminToken");
    navigate("/admin/login");
  };

  const links = [
    {
      name: "Dashboard",
      path: "/admin/dashboard",
      icon: LayoutDashboard
    },
    {
      name: "Announcements",
      path: "/admin/announcements",
      icon: Megaphone
    },
    {
      name: "Student Requests",
      path: "/admin/requests",
      icon: ClipboardList
    }
  ];

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col md:flex-row">

      <aside className="w-full md:w-64 bg-brand-900 text-white p-6 shrink-0">
        <div className="flex items-center gap-3 mb-10">
          <GraduationCap size={30} />

          <h2 className="font-bold text-lg">
            Admin Portal
          </h2>
        </div>

        <nav className="space-y-2">
          {links.map(({ name, path, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              end
              className={({ isActive }) =>
                `flex items-center gap-3 p-3 rounded-lg transition ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "text-slate-300 hover:bg-slate-800"
                }`
              }
            >
              <Icon size={19} />
              {name}
            </NavLink>
          ))}
        </nav>

        <button
          onClick={logout}
          className="flex items-center gap-3 mt-10 p-3 w-full rounded-lg text-red-300 hover:bg-slate-800"
        >
          <LogOut size={19} />
          Logout
        </button>
      </aside>

      <main className="flex-1 min-w-0 p-5 md:p-8">
        <Outlet />
      </main>
    </div>
  );
}
