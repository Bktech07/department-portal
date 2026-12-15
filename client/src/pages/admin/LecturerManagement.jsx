
import { useEffect, useState } from "react";
import {
    Users,
    UserPlus,
    Pencil,
    ShieldCheck,
    Power,
    X,
    RefreshCw
} from "lucide-react";
import api from "../../services/api";

const emptyForm = {
    name: "",
    email: "",
    password: "",
    staff_number: "",
    department: "",
    designation: ""
};

export default function LecturerManagement() {
    const [lecturers, setLecturers] = useState([]);
    const [form, setForm] = useState(emptyForm);
    const [editingId, setEditingId] = useState(null);
    const [showForm, setShowForm] = useState(false);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const token = sessionStorage.getItem("adminToken");

    let currentUser = {};
    try {
        currentUser = JSON.parse(
            sessionStorage.getItem("authUser") || "{}"
        );
    } catch {
        currentUser = {};
    }

    const isSuperAdmin = currentUser.role === "SUPER_ADMIN";

    const config = {
        headers: {
            Authorization: `Bearer ${token}`
        }
    };

    const loadLecturers = async () => {
        setLoading(true);
        setError("");

        try {
            const response = await api.get("/lecturers", config);
            setLecturers(response.data);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Could not load lecturer accounts"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadLecturers();
    }, []);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const openCreateForm = () => {
        setEditingId(null);
        setForm(emptyForm);
        setError("");
        setSuccess("");
        setShowForm(true);
    };

    const openEditForm = (lecturer) => {
        setEditingId(lecturer.id);

        setForm({
            name: lecturer.name,
            email: lecturer.email,
            password: "",
            staff_number: lecturer.staff_number,
            department: lecturer.department || "",
            designation: lecturer.designation || ""
        });

        setError("");
        setSuccess("");
        setShowForm(true);
    };

    const closeForm = () => {
        setShowForm(false);
        setEditingId(null);
        setForm(emptyForm);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setError("");
        setSuccess("");

        try {
            if (editingId) {
                const {
                    password,
                    ...updatedLecturer
                } = form;

                await api.put(
                    `/lecturers/${editingId}`,
                    updatedLecturer,
                    config
                );

                setSuccess("Lecturer updated successfully.");
            } else {
                await api.post(
                    "/lecturers",
                    form,
                    config
                );

                setSuccess("Lecturer account created successfully.");
            }

            closeForm();
            await loadLecturers();

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to save lecturer details"
            );
        } finally {
            setSaving(false);
        }
    };

    const toggleStatus = async (lecturer) => {
        const nextStatus = !Boolean(lecturer.is_active);

        const confirmed = window.confirm(
            `Are you sure you want to ${
                nextStatus ? "activate" : "deactivate"
            } ${lecturer.name}'s account?`
        );

        if (!confirmed) return;

        setError("");
        setSuccess("");

        try {
            await api.patch(
                `/lecturers/${lecturer.id}/status`,
                { is_active: nextStatus },
                config
            );

            setSuccess(
                `Lecturer account ${
                    nextStatus ? "activated" : "deactivated"
                } successfully.`
            );

            await loadLecturers();

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Could not update lecturer status"
            );
        }
    };

    const promoteLecturer = async (lecturer) => {
        const confirmed = window.confirm(
            `Promote ${lecturer.name} to ADMIN?`
        );

        if (!confirmed) return;

        setError("");
        setSuccess("");

        try {
            await api.patch(
                `/lecturers/${lecturer.id}/promote`,
                {},
                config
            );

            setSuccess(
                `${lecturer.name} has been promoted to ADMIN.`
            );

            await loadLecturers();

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Could not promote lecturer"
            );
        }
    };

    return (
        <div className="space-y-6">
            {/* Page heading */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">
                        Lecturer Management
                    </h1>
                    <p className="mt-1 text-sm text-gray-500">
                        Create and manage department lecturer accounts.
                    </p>
                </div>

                <button
                    onClick={openCreateForm}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 font-medium text-white hover:bg-blue-700"
                >
                    <UserPlus size={18} />
                    Add Lecturer
                </button>
            </div>

            {/* Notifications */}
            {error && (
                <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                    {error}
                </div>
            )}

            {success && (
                <div className="rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700">
                    {success}
                </div>
            )}

            {/* Summary */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-xl border bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <p className="text-sm text-gray-500">
                            Total accounts
                        </p>
                        <Users className="text-blue-600" />
                    </div>
                    <p className="mt-3 text-3xl font-bold text-gray-900">
                        {lecturers.length}
                    </p>
                </div>

                <div className="rounded-xl border bg-white p-5 shadow-sm">
                    <p className="text-sm text-gray-500">
                        Active accounts
                    </p>
                    <p className="mt-3 text-3xl font-bold text-green-600">
                        {lecturers.filter(
                            item => Boolean(item.is_active)
                        ).length}
                    </p>
                </div>

                <div className="rounded-xl border bg-white p-5 shadow-sm">
                    <p className="text-sm text-gray-500">
                        Administrators
                    </p>
                    <p className="mt-3 text-3xl font-bold text-purple-600">
                        {lecturers.filter(
                            item => item.role === "ADMIN"
                        ).length}
                    </p>
                </div>
            </div>

            {/* Lecturer form */}
            {showForm && (
                <div className="rounded-xl border bg-white p-5 shadow-sm">
                    <div className="mb-5 flex items-center justify-between">
                        <h2 className="text-lg font-semibold text-gray-900">
                            {editingId
                                ? "Edit Lecturer"
                                : "Register New Lecturer"}
                        </h2>

                        <button
                            type="button"
                            onClick={closeForm}
                            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                        >
                            <X size={20} />
                        </button>
                    </div>

                    <form
                        onSubmit={handleSubmit}
                        className="grid grid-cols-1 gap-4 md:grid-cols-2"
                    >
                        <div>
                            <label className="mb-1 block text-sm font-medium text-gray-700">
                                Full name
                            </label>
                            <input
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                required
                                maxLength={150}
                                className="w-full rounded-lg border px-3 py-2 outline-none focus:border-blue-500"
                                placeholder="Enter full name"
                            />
                        </div>

                        <div>
                            <label className="mb-1 block text-sm font-medium text-gray-700">
                                Email address
                            </label>
                            <input
                                type="email"
                                name="email"
                                value={form.email}
                                onChange={handleChange}
                                required
                                maxLength={150}
                                className="w-full rounded-lg border px-3 py-2 outline-none focus:border-blue-500"
                                placeholder="lecturer@example.com"
                            />
                        </div>

                        {!editingId && (
                            <div>
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Temporary password
                                </label>
                                <input
                                    type="password"
                                    name="password"
                                    value={form.password}
                                    onChange={handleChange}
                                    required
                                    minLength={8}
                                    className="w-full rounded-lg border px-3 py-2 outline-none focus:border-blue-500"
                                    placeholder="Minimum 8 characters"
                                />
                            </div>
                        )}

                        <div>
                            <label className="mb-1 block text-sm font-medium text-gray-700">
                                Staff number
                            </label>
                            <input
                                name="staff_number"
                                value={form.staff_number}
                                onChange={handleChange}
                                required
                                maxLength={50}
                                className="w-full rounded-lg border px-3 py-2 outline-none focus:border-blue-500"
                                placeholder="KIBU/STAFF/001"
                            />
                        </div>

                        <div>
                            <label className="mb-1 block text-sm font-medium text-gray-700">
                                Department
                            </label>
                            <input
                                name="department"
                                value={form.department}
                                onChange={handleChange}
                                required
                                maxLength={150}
                                className="w-full rounded-lg border px-3 py-2 outline-none focus:border-blue-500"
                                placeholder="Computer Science"
                            />
                        </div>

                        <div>
                            <label className="mb-1 block text-sm font-medium text-gray-700">
                                Designation
                            </label>
                            <input
                                name="designation"
                                value={form.designation}
                                onChange={handleChange}
                                required
                                maxLength={100}
                                className="w-full rounded-lg border px-3 py-2 outline-none focus:border-blue-500"
                                placeholder="Lecturer"
                            />
                        </div>

                        <div className="flex flex-wrap gap-3 md:col-span-2">
                            <button
                                type="submit"
                                disabled={saving}
                                className="rounded-lg bg-blue-600 px-5 py-2.5 font-medium text-white hover:bg-blue-700 disabled:opacity-60"
                            >
                                {saving
                                    ? "Saving..."
                                    : editingId
                                        ? "Update Lecturer"
                                        : "Create Lecturer"}
                            </button>

                            <button
                                type="button"
                                onClick={closeForm}
                                className="rounded-lg border px-5 py-2.5 font-medium text-gray-700 hover:bg-gray-50"
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* Lecturer table */}
            <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
                <div className="flex items-center justify-between border-b p-5">
                    <h2 className="font-semibold text-gray-900">
                        Lecturer Accounts
                    </h2>

                    <button
                        onClick={loadLecturers}
                        className="inline-flex items-center gap-2 text-sm text-blue-600 hover:text-blue-800"
                    >
                        <RefreshCw size={16} />
                        Refresh
                    </button>
                </div>

                {loading ? (
                    <div className="p-10 text-center text-gray-500">
                        Loading lecturer accounts...
                    </div>
                ) : lecturers.length === 0 ? (
                    <div className="p-10 text-center text-gray-500">
                        No lecturer accounts found.
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                                <tr>
                                    <th className="px-5 py-4">Lecturer</th>
                                    <th className="px-5 py-4">Staff No.</th>
                                    <th className="px-5 py-4">Department</th>
                                    <th className="px-5 py-4">Role</th>
                                    <th className="px-5 py-4">Status</th>
                                    <th className="px-5 py-4">Actions</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-gray-100">
                                {lecturers.map(lecturer => (
                                    <tr key={lecturer.id} className="hover:bg-gray-50">
                                        <td className="px-5 py-4">
                                            <p className="font-medium text-gray-900">
                                                {lecturer.name}
                                            </p>
                                            <p className="text-xs text-gray-500">
                                                {lecturer.email}
                                            </p>
                                            <p className="mt-1 text-xs text-gray-500">
                                                {lecturer.designation}
                                            </p>
                                        </td>

                                        <td className="px-5 py-4 text-gray-600">
                                            {lecturer.staff_number}
                                        </td>

                                        <td className="px-5 py-4 text-gray-600">
                                            {lecturer.department}
                                        </td>

                                        <td className="px-5 py-4">
                                            <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                                                lecturer.role === "ADMIN"
                                                    ? "bg-purple-100 text-purple-700"
                                                    : "bg-blue-100 text-blue-700"
                                            }`}>
                                                {lecturer.role}
                                            </span>
                                        </td>

                                        <td className="px-5 py-4">
                                            <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                                                Boolean(lecturer.is_active)
                                                    ? "bg-green-100 text-green-700"
                                                    : "bg-red-100 text-red-700"
                                            }`}>
                                                {Boolean(lecturer.is_active)
                                                    ? "Active"
                                                    : "Inactive"}
                                            </span>
                                        </td>

                                        <td className="px-5 py-4">
                                            <div className="flex flex-wrap items-center gap-2">
                                                <button
                                                    onClick={() => openEditForm(lecturer)}
                                                    title="Edit lecturer"
                                                    className="rounded-lg border p-2 text-blue-600 hover:bg-blue-50"
                                                >
                                                    <Pencil size={16} />
                                                </button>

                                                <button
                                                    onClick={() => toggleStatus(lecturer)}
                                                    title="Change account status"
                                                    className="rounded-lg border p-2 text-gray-600 hover:bg-gray-100"
                                                >
                                                    <Power size={16} />
                                                </button>

                                                {isSuperAdmin &&
                                                    lecturer.role === "LECTURER" && (
                                                        <button
                                                            onClick={() => promoteLecturer(lecturer)}
                                                            title="Promote to administrator"
                                                            disabled={!Boolean(lecturer.is_active)}
                                                            className="rounded-lg border p-2 text-purple-600 hover:bg-purple-50 disabled:cursor-not-allowed disabled:opacity-40"
                                                        >
                                                            <ShieldCheck size={16} />
                                                        </button>
                                                    )}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}
