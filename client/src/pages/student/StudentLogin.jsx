
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { GraduationCap, LockKeyhole } from "lucide-react";
import PasswordInput from "../../components/PasswordInput";
import api from "../../services/api";

export default function StudentLogin() {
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

      if (user.role !== "STUDENT") {
        setError("This login is for student accounts only.");
        return;
      }

      sessionStorage.removeItem("studentToken");
      sessionStorage.removeItem("studentUser");

      sessionStorage.setItem("studentToken", token);
      sessionStorage.setItem(
        "studentUser",
        JSON.stringify(user)
      );

      navigate("/student/dashboard", { replace: true });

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
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg border p-8">

        <div className="text-center mb-7">
          <div className="inline-flex p-4 rounded-full bg-blue-100 text-blue-600 mb-3">
            <GraduationCap size={35} />
          </div>

          <h1 className="text-2xl font-bold">
            Student Login
          </h1>

          <p className="text-sm text-slate-500 mt-2">
            Sign in to your department portal account.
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
              htmlFor="student-email"
              className="block font-medium text-sm mb-2"
            >
              Email Address
            </label>

            <input
              id="student-email"
              type="email"
              required
              value={form.email}
              onChange={e =>
                setForm({ ...form, email: e.target.value })
              }
              autoComplete="email"
              placeholder="student@example.com"
              className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <PasswordInput
            id="student-password"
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
            className="w-full bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-lg font-semibold disabled:opacity-50"
          >
            <LockKeyhole size={18} className="inline mr-2" />
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <p className="text-center text-sm text-slate-600 mt-6">
          Don&apos;t have an account?{" "}
          <Link
            to="/student/register"
            className="text-blue-600 font-semibold hover:text-blue-700 hover:underline transition"
          >
            Create an account
          </Link>
        </p>

        <p className="text-center text-xs text-slate-500 mt-3">
          Forgot your password? Contact your department administrator for assistance.
        </p>

        <Link
          to="/"
          className="block text-center text-sm text-slate-500 hover:text-blue-600 mt-4 transition"
        >
          Back to homepage
        </Link>
      </div>
    </div>
  );
}
