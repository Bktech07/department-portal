import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { BookOpenCheck, LockKeyhole } from "lucide-react";
import PasswordInput from "../../components/PasswordInput";
import api from "../../services/api";

export default function LecturerLogin() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await api.post("/auth/login", form);

      const { token, user } = response.data;

      if (!token || !user) {
        throw new Error("Invalid login response from server");
      }

      if (user.role !== "LECTURER") {
        setError("This login is for lecturer accounts only.");
        return;
      }

      sessionStorage.removeItem("lecturerToken");
      sessionStorage.removeItem("lecturerUser");

      sessionStorage.setItem("lecturerToken", token);
      sessionStorage.setItem("lecturerUser", JSON.stringify(user));

      navigate("/lecturer/dashboard", { replace: true });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "Login failed. Check your email and password."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg border border-slate-200 p-8">
        <div className="text-center mb-7">
          <div className="inline-flex p-4 rounded-full bg-blue-100 text-blue-600 mb-3">
            <BookOpenCheck size={34} />
          </div>

          <h1 className="text-2xl font-bold text-slate-900">
            Lecturer Login
          </h1>

          <p className="text-sm text-slate-500 mt-2">
            Sign in to access the department lecturer portal.
          </p>
        </div>

        {error && (
          <div
            role="alert"
            className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-lg mb-5 text-sm"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label
              htmlFor="lecturer-email"
              className="block font-medium text-sm text-slate-700 mb-2"
            >
              Email Address
            </label>

            <input
              id="lecturer-email"
              type="email"
              required
              value={form.email}
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
              autoComplete="email"
              placeholder="lecturer@example.com"
              className="w-full border border-slate-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <PasswordInput
            id="lecturer-password"
            label="Password"
            name="password"
            required
            value={form.password}
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
            autoComplete="current-password"
            placeholder="Enter your password"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-lg font-semibold transition disabled:opacity-50"
          >
            <LockKeyhole size={18} className="inline mr-2" />
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <p className="text-center text-sm text-slate-600 mt-6">
          Don&apos;t have an account? Contact your department administrator to create one.
        </p>

        <div className="mt-5 pt-5 border-t border-slate-100 flex items-center justify-between text-sm">
          <Link
            to="/student/login"
            className="text-slate-500 hover:text-blue-600 transition"
          >
            Student Login
          </Link>

          <Link
            to="/"
            className="text-blue-600 font-medium hover:underline"
          >
            Back to homepage
          </Link>
        </div>
      </div>
    </div>
  );
}
