
import { useEffect, useState } from "react";
import {
    UserRound,
    Building2,
    IdCard,
    Megaphone
} from "lucide-react";

import api from "../../services/api";

export default function LecturerDashboard() {
    const [lecturer, setLecturer] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const token = sessionStorage.getItem("lecturerToken");

                const response = await api.get(
                    "/lecturer/profile",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                setLecturer(response.data);

                sessionStorage.setItem(
                    "lecturerUser",
                    JSON.stringify(response.data)
                );

            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Could not load lecturer dashboard"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, []);

    if (loading) {
        return (
            <div className="p-8 text-center text-gray-500">
                Loading lecturer dashboard...
            </div>
        );
    }

    if (error) {
        return (
            <div className="rounded-lg bg-red-50 p-4 text-red-700">
                {error}
            </div>
        );
    }

    if (!lecturer) return null;

    const stats = [
        {
            title: "Staff Number",
            value: lecturer.staff_number,
            icon: IdCard
        },
        {
            title: "Department",
            value: lecturer.department,
            icon: Building2
        },
        {
            title: "Designation",
            value: lecturer.designation,
            icon: UserRound
        }
    ];

    return (
        <div className="space-y-6">

            <div>
                <h1 className="text-2xl font-bold text-gray-900">
                    Lecturer Dashboard
                </h1>

                <p className="mt-1 text-gray-500">
                    Welcome back, {lecturer.name}.
                </p>
            </div>

            <div className="rounded-xl bg-brand-900 p-6 text-white shadow-sm">
                <div className="flex items-center gap-4">
                    <div className="rounded-full bg-white/10 p-4">
                        <GraduationCapFallback />
                    </div>

                    <div>
                        <h2 className="text-xl font-semibold">
                            {lecturer.name}
                        </h2>
                        <p className="text-sm text-slate-300">
                            {lecturer.designation}
                        </p>
                        <p className="text-sm text-slate-300">
                            {lecturer.department}
                        </p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {stats.map(({ title, value, icon: Icon }) => (
                    <div
                        key={title}
                        className="rounded-xl border bg-white p-5 shadow-sm"
                    >
                        <div className="flex items-center justify-between">
                            <p className="text-sm text-gray-500">
                                {title}
                            </p>
                            <Icon className="text-blue-600" size={22} />
                        </div>

                        <p className="mt-3 font-semibold text-gray-900">
                            {value || "Not provided"}
                        </p>
                    </div>
                ))}
            </div>

            <div className="rounded-xl border bg-white p-5 shadow-sm">
                <div className="flex items-center gap-3">
                    <Megaphone className="text-blue-600" size={24} />

                    <div>
                        <h2 className="font-semibold text-gray-900">
                            Department Announcements
                        </h2>

                        <p className="text-sm text-gray-500">
                            Stay updated with the latest department information.
                        </p>
                    </div>
                </div>
            </div>

        </div>
    );
}

function GraduationCapFallback() {
    return <UserRound size={30} />;
}
