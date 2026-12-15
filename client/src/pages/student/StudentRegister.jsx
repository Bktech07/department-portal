
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { GraduationCap, UserPlus } from "lucide-react";
import PasswordInput from "../../components/PasswordInput";
import api from "../../services/api";

export default function StudentRegister() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    registration_number: "",
    course: "",
    year_of_study: "1"
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (form.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    setLoading(true);

    try {
      const {
        confirmPassword,
        ...registrationData
      } = form;

      const response = await api.post(
        "/auth/register",
        {
          ...registrationData,
          year_of_study: Number(form.year_of_study)
        }
      );

      const { token, user } = response.data;

      // Keep student and admin sessions separate.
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
        "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-lg border p-6 md:p-8">

        <div className="text-center mb-7">
          <div className="inline-flex p-4 rounded-full bg-blue-100 text-blue-600 mb-3">
            <GraduationCap size={35} />
          </div>

          <h1 className="text-2xl font-bold text-slate-800">
            Student Registration
          </h1>

          <p className="text-slate-500 text-sm mt-2">
            Create your department portal account.
          </p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-700 border border-red-200 rounded-lg p-3 mb-5 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">

          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium mb-2">
                Full Name
              </label>

              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                maxLength={150}
                placeholder="Enter your full name"
                className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                maxLength={150}
                placeholder="student@example.com"
                className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Registration Number
            </label>

            <input
              name="registration_number"
              value={form.registration_number}
              onChange={handleChange}
              required
              maxLength={50}
              placeholder="e.g. KIBU/2024/001"
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium mb-2">
                Course
              </label>

              <input
                name="course"
                value={form.course}
                onChange={handleChange}
                required
                maxLength={150}
                placeholder="e.g. Computer Science"
                className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Year of Study
              </label>

              <select
                name="year_of_study"
                value={form.year_of_study}
                onChange={handleChange}
                required
                className="w-full border rounded-lg p-3 bg-white focus:ring-2 focus:ring-blue-500 outline-none"
              >
                {[1, 2, 3, 4, 5, 6].map(year => (
                  <option key={year} value={year}>
                    Year {year}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            <PasswordInput
              id="student-register-password"
              label="Password"
              name="password"
              value={form.password}
              onChange={handleChange}
              required
              minLength={8}
              autoComplete="new-password"
              placeholder="Minimum 8 characters"
            />

            <PasswordInput
              id="student-register-confirm-password"
              label="Confirm Password"
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={handleChange}
              required
              minLength={8}
              autoComplete="new-password"
              placeholder="Confirm password"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-lg font-semibold disabled:opacity-50"
          >
            <UserPlus size={18} />
            {loading ? "Creating account..." : "Create Student Account"}
          </button>
        </form>

        <p className="text-center text-sm text-slate-600 mt-6">
          Already have an account?{" "}
          <Link
            to="/student/login"
            className="text-blue-600 font-semibold hover:text-blue-700 hover:underline transition"
          >
            Login
          </Link>
        </p>

        <Link
          to="/"
          className="block text-center text-sm text-slate-500 mt-4 hover:text-blue-600 transition"
        >
          Back to homepage
        </Link>
      </div>
    </div>
  );
}
