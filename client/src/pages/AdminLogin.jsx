
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { LockKeyhole, GraduationCap } from "lucide-react";
import api from "../services/api";

export default function AdminLogin() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const response = await api.post("/auth/login", form);

      sessionStorage.setItem(
        "adminToken",
        response.data.token
      );

      navigate("/admin/dashboard");

    } catch (err) {
      setError(
        err.response?.data?.message || "Login failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 px-5">
      <div className="bg-white rounded-2xl shadow-lg border p-8 w-full max-w-md">

        <div className="flex justify-center mb-5">
          <div className="bg-blue-100 text-blue-600 p-4 rounded-full">
            <GraduationCap size={35} />
          </div>
        </div>

        <h1 className="text-2xl font-bold text-center">
          Administrator Login
        </h1>

        <p className="text-center text-slate-500 text-sm mt-2 mb-7">
          Access the department management system.
        </p>

        {error && (
          <p className="bg-red-50 text-red-700 p-3 rounded-lg mb-4 text-sm">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block mb-2 font-medium">
              Email Address
            </label>

            <input
              type="email"
              required
              value={form.email}
              onChange={e => setForm({
                ...form,
                email: e.target.value
              })}
              className="w-full border p-3 rounded-lg"
              placeholder="admin@example.com"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Password
            </label>

            <input
              type="password"
              required
              value={form.password}
              onChange={e => setForm({
                ...form,
                password: e.target.value
              })}
              className="w-full border p-3 rounded-lg"
              placeholder="Enter password"
            />
          </div>

          <button
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-lg font-semibold disabled:opacity-50"
          >
            <LockKeyhole className="inline mr-2" size={18} />
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <Link
          to="/"
          className="block text-center text-blue-600 text-sm mt-6"
        >
          Back to homepage
        </Link>
      </div>
    </div>
  );
}
