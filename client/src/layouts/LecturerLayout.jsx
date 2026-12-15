
import { NavLink, Outlet, useNavigate } from "react-router-dom";

import {
    LayoutDashboard,
    UserRound,
    Megaphone,
    GraduationCap,
    LogOut
} from "lucide-react";

export default function LecturerLayout() {
    const navigate = useNavigate();

    const lecturer = JSON.parse(
        sessionStorage.getItem("lecturerUser") || "{}"
    );

    const logout = () => {
        sessionStorage.removeItem("lecturerToken");
        sessionStorage.removeItem("lecturerUser");

        navigate("/lecturer/login", { replace: true });
    };

    const links = [
        {
            name: "Dashboard",
            path: "/lecturer/dashboard",
            icon: LayoutDashboard
        },
        {
            name: "My Profile",
            path: "/lecturer/profile",
            icon: UserRound
        },
        {
            name: "Announcements",
            path: "/lecturer/announcements",
            icon: Megaphone
        }
    ];

    return (
        <div className="min-h-screen flex flex-col md:flex-row bg-slate-100">

            {/* Sidebar */}
            <aside className="w-full md:w-64 bg-brand-900 p-6 text-white shrink-0">

                <div className="flex items-center gap-3 mb-10">
                    <GraduationCap size={30} />

                    <div>
                        <h2 className="font-bold text-lg">
                            Lecturer Portal
                        </h2>
                        <p className="text-xs text-slate-300">
                            Department System
                        </p>
                    </div>
                </div>

                <div className="mb-8">
                    <p className="text-sm font-semibold">
                        {lecturer.name || "Lecturer"}
                    </p>
                    <p className="text-xs text-slate-300">
                        {lecturer.role || "LECTURER"}
                    </p>
                </div>

                <nav className="space-y-2">
                    {links.map(({ name, path, icon: Icon }) => (
                        <NavLink
                            key={path}
                            to={path}
                            end
                            className={({ isActive }) =>
                                `flex items-center gap-3 rounded-lg p-3 transition ${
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
                    className="mt-10 flex w-full items-center gap-3 rounded-lg p-3 text-red-300 hover:bg-slate-800"
                >
                    <LogOut size={19} />
                    Logout
                </button>

            </aside>

            {/* Main content */}
            <main className="min-w-0 flex-1 p-5 md:p-8">
                <Outlet />
            </main>

        </div>
    );
}
