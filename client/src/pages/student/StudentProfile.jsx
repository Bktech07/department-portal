
import { useEffect, useState } from "react";
import { UserCircle, Save } from "lucide-react";
import api from "../../services/api";

export default function StudentProfile() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    registration_number: "",
    course: "",
    year_of_study: 1
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const token = sessionStorage.getItem("studentToken");

  const authConfig = {
    headers: {
      Authorization: `Bearer ${token}`
    }
  };

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await api.get(
          "/student/profile",
          authConfig
        );

        setForm(response.data);

        const savedUser = JSON.parse(
          sessionStorage.getItem("studentUser") || "{}"
        );

        sessionStorage.setItem(
          "studentUser",
          JSON.stringify({
            ...savedUser,
            ...response.data
          })
        );

      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Could not load your profile."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSaving(true);
    setMessage("");
    setError("");

    try {
      await api.put(
        "/student/profile",
        {
          name: form.name,
          registration_number: form.registration_number,
          course: form.course,
          year_of_study: Number(form.year_of_study)
        },
        authConfig
      );

      setMessage("Profile updated successfully.");

      const savedUser = JSON.parse(
        sessionStorage.getItem("studentUser") || "{}"
      );

      sessionStorage.setItem(
        "studentUser",
        JSON.stringify({
          ...savedUser,
          name: form.name,
          registration_number: form.registration_number,
          course: form.course,
          year_of_study: Number(form.year_of_study)
        })
      );

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Could not update your profile."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <p className="text-slate-500">Loading profile...</p>;
  }

  return (
    <div className="max-w-3xl space-y-6">

      <div>
        <h1 className="text-2xl font-bold text-slate-800">
          My Profile
        </h1>

        <p className="text-slate-500 text-sm mt-1">
          View and update your academic information.
        </p>
      </div>

      <div className="bg-white border rounded-xl shadow-sm p-6">

        <div className="flex items-center gap-3 mb-6">
          <div className="bg-blue-100 text-blue-600 p-3 rounded-full">
            <UserCircle size={28} />
          </div>

          <div>
            <h2 className="font-semibold text-slate-800">
              Personal and Academic Details
            </h2>

            <p className="text-xs text-slate-500">
              Your email address cannot be changed here.
            </p>
          </div>
        </div>

        {message && (
          <p className="bg-green-50 text-green-700 p-3 rounded-lg mb-5 text-sm">
            {message}
          </p>
        )}

        {error && (
          <p className="bg-red-50 text-red-700 p-3 rounded-lg mb-5 text-sm">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">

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
              className="w-full border rounded-lg p-3"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Email Address
            </label>

            <input
              type="email"
              value={form.email}
              disabled
              className="w-full border rounded-lg p-3 bg-slate-100 text-slate-500"
            />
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
              className="w-full border rounded-lg p-3"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Course
            </label>

            <input
              name="course"
              value={form.course || ""}
              onChange={handleChange}
              required
              maxLength={150}
              className="w-full border rounded-lg p-3"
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
              className="w-full border rounded-lg p-3 bg-white"
            >
              {[1, 2, 3, 4, 5, 6].map(year => (
                <option key={year} value={year}>
                  Year {year}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold disabled:opacity-50"
          >
            <Save size={18} />
            {saving ? "Saving..." : "Save Changes"}
          </button>

        </form>
      </div>
    </div>
  );
}
