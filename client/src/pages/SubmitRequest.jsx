
import { useEffect, useState } from "react";
import { CheckCircle, ClipboardList } from "lucide-react";
import api from "../services/api";
import PageHeader from "../components/PageHeader";

export default function SubmitRequest() {
  const [categories, setCategories] = useState([]);
  const [reference, setReference] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    category_id: "",
    student_name: "",
    registration_number: "",
    email: "",
    description: ""
  });

  useEffect(() => {
    api.get("/requests/categories")
      .then(res => setCategories(res.data))
      .catch(() => setError("Unable to load request categories."));
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setReference("");

    try {
      const response = await api.post("/requests", form);

      setReference(response.data.reference);

      setForm({
        category_id: "",
        student_name: "",
        registration_number: "",
        email: "",
        description: ""
      });

    } catch (err) {
      setError(
        err.response?.data?.message || "Request submission failed."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="max-w-3xl mx-auto px-6 py-12">
      <PageHeader
        title="Submit a Service Request"
        description="Provide your details and describe how the department can assist you."
      />

      {error && (
        <div className="bg-red-50 text-red-700 p-4 rounded-lg mb-5">
          {error}
        </div>
      )}

      {reference && (
        <div className="bg-green-50 border border-green-200 rounded-xl p-6 mb-6">
          <CheckCircle className="text-green-600 mb-2" size={30} />

          <h3 className="font-bold text-green-800">
            Request Submitted Successfully!
          </h3>

          <p className="text-green-700 mt-2">
            Your tracking reference is:
          </p>

          <p className="text-xl font-bold text-green-800 mt-2">
            {reference}
          </p>

          <p className="text-sm text-green-700 mt-2">
            Keep this reference and your email address to track progress.
          </p>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="bg-white border border-slate-200 rounded-2xl shadow-sm p-7 space-y-5"
      >
        <div className="flex items-center gap-3 border-b pb-4">
          <ClipboardList className="text-blue-600" size={25} />

          <h2 className="font-bold text-lg">
            Student Request Form
          </h2>
        </div>

        <div>
          <label className="block font-medium mb-2">
            Student Name
          </label>

          <input
            name="student_name"
            value={form.student_name}
            onChange={handleChange}
            required
            maxLength={100}
            className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="Enter full name"
          />
        </div>

        <div>
          <label className="block font-medium mb-2">
            Registration Number
          </label>

          <input
            name="registration_number"
            value={form.registration_number}
            onChange={handleChange}
            required
            maxLength={50}
            className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="Enter registration number"
          />
        </div>

        <div>
          <label className="block font-medium mb-2">
            Email Address
          </label>

          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
            maxLength={150}
            className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="Enter email address"
          />
        </div>

        <div>
          <label className="block font-medium mb-2">
            Request Category
          </label>

          <select
            name="category_id"
            value={form.category_id}
            onChange={handleChange}
            required
            className="w-full border rounded-lg p-3 bg-white"
          >
            <option value="">Select category</option>

            {categories.map(category => (
              <option key={category.id} value={category.id}>
                {category.category_name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block font-medium mb-2">
            Description
          </label>

          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            required
            minLength={5}
            maxLength={2000}
            rows={5}
            className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="Describe your enquiry or request..."
          />
        </div>

        <button
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-semibold p-3 rounded-lg"
        >
          {loading ? "Submitting..." : "Submit Request"}
        </button>
      </form>
    </section>
  );
}
