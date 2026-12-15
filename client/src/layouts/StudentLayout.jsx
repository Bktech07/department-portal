
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  GraduationCap,
  LayoutDashboard,
  LogOut,
  UserCircle,
  ClipboardList
} from "lucide-react";

export default function StudentLayout() {
  const navigate = useNavigate();

  const user = JSON.parse(
    sessionStorage.getItem("studentUser") || "{}"
  );

  const handleLogout = () => {
    sessionStorage.removeItem("studentToken");
    sessionStorage.removeItem("studentUser");

    navigate("/student/login", { replace: true });
  };

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-lg transition ${
      isActive
        ? "bg-blue-600 text-white"
        : "text-slate-600 hover:bg-slate-100"
    }`;

  return (
    <div className="min-h-screen bg-slate-100">

      <header className="bg-white border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">

          <Link
            to="/student/dashboard"
            className="flex items-center gap-2 text-blue-700 font-bold text-lg"
          >
            <GraduationCap size={27} />
            Department Portal
          </Link>

          <div className="flex items-center gap-4">
            <div className="hidden sm:block text-right">
              <p className="font-semibold text-sm text-slate-800">
                {user.name}
              </p>
              <p className="text-xs text-slate-500">
                Student
              </p>
            </div>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-red-600 hover:bg-red-50 px-3 py-2 rounded-lg text-sm"
            >
              <LogOut size={17} />
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-6 grid md:grid-cols-[230px_1fr] gap-6">

        <aside className="bg-white rounded-xl border shadow-sm p-4 h-fit">
          <div className="flex items-center gap-3 px-3 py-4 mb-3 border-b">
            <UserCircle size={35} className="text-blue-600" />

            <div>
              <p className="font-semibold text-sm">
                Student Account
              </p>
              <p className="text-xs text-slate-500">
                Portal navigation
              </p>
            </div>
          </div>
          
            <nav className="space-y-2">
            <NavLink
                to="/student/dashboard"
                end
                className={linkClass}
            >
                <LayoutDashboard size={18} />
                Dashboard
            </NavLink>

            <NavLink
                to="/student/profile"
                className={linkClass}
            >
                <UserCircle size={18} />
                My Profile
            </NavLink>

            <NavLink
                to="/student/requests"
                className={linkClass}
            >
                <ClipboardList size={18} />
                My Requests
            </NavLink>
            </nav>

        </aside>

        <main className="min-w-0">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
