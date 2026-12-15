
import { useEffect, useState } from "react";
import { UserRound } from "lucide-react";
import api from "../../services/api";

export default function LecturerProfile() {
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const token = sessionStorage.getItem("lecturerToken");

                const response = await api.get("/lecturer/profile", {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                setProfile(response.data);

            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Could not load profile"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, []);

    if (loading) {
        return <p className="text-gray-500">Loading profile...</p>;
    }

    if (error) {
        return (
            <div className="rounded-lg bg-red-50 p-4 text-red-700">
                {error}
            </div>
        );
    }

    if (!profile) return null;

    const fields = [
        ["Full Name", profile.name],
        ["Email Address", profile.email],
        ["Staff Number", profile.staff_number],
        ["Department", profile.department],
        ["Designation", profile.designation],
        ["Account Role", profile.role],
        [
            "Account Status",
            profile.is_active ? "Active" : "Inactive"
        ]
    ];

    return (
        <div className="space-y-6">

            <div>
                <h1 className="text-2xl font-bold text-gray-900">
                    My Profile
                </h1>
                <p className="mt-1 text-gray-500">
                    View your lecturer account information.
                </p>
            </div>

            <div className="max-w-3xl rounded-xl border bg-white p-6 shadow-sm">

                <div className="mb-6 flex items-center gap-4 border-b pb-5">
                    <div className="rounded-full bg-blue-100 p-4 text-blue-700">
                        <UserRound size={30} />
                    </div>

                    <div>
                        <h2 className="font-semibold text-gray-900">
                            {profile.name}
                        </h2>
                        <p className="text-sm text-gray-500">
                            {profile.designation}
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {fields.map(([label, value]) => (
                        <div key={label}>
                            <p className="text-sm text-gray-500">
                                {label}
                            </p>
                            <p className="mt-1 font-medium text-gray-900">
                                {value || "Not provided"}
                            </p>
                        </div>
                    ))}
                </div>

            </div>

        </div>
    );
}
