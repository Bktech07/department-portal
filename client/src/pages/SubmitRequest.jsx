
import { useEffect, useState } from "react";
import { CheckCircle, ClipboardList } from "lucide-react";
import api from "../services/api";
import PageHeader from "../components/PageHeader";

export default function SubmitRequest() {
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Stores the submission response from the backend
  const [message, setMessage] = useState({
    type: "",
    text: "",
    reference: ""
  });

  // Stores the form input values
  const [form, setForm] = useState({
    category_id: "",
    student_name: "",
    registration_number: "",
    email: "",
    description: ""
  });

  // Load request categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await api.get("/requests/categories");
        setCategories(response.data);
      } catch (err) {
        setError("Unable to load request categories.");
      }
    };

    fetchCategories();
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previousForm) => ({
      ...previousForm,
      [name]: value
    }));
  };

  // Submit request
  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    // Clear previous submission message
    setMessage({
      type: "",
      text: "",
      reference: ""
    });

    try {
      // Send form data to Express backend
      const response = await api.post("/requests", form);

      // Display backend response and tracking reference
      setMessage({
        type: response.data.emailSent ? "success" : "warning",
        text: response.data.message,
        reference: response.data.reference
      });

      // Clear form after successful submission
      setForm({
        category_id: "",
        student_name: "",
        registration_number: "",
        email: "",
        description: ""
      });

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Request submission failed. Please try again."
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

      {/* Error message */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-lg mb-5">
          {error}
        </div>
      )}

      {/* Submission response */}
      {message.text && (
        <div
          className={`mt-4 mb-5 rounded-lg border p-4 ${
            message.type === "success"
              ? "bg-green-50 border-green-200 text-green-800"
              : "bg-yellow-50 border-yellow-200 text-yellow-800"
          }`}
        >
          <div className="flex items-start gap-3">
            <CheckCircle
              size={22}
              className={
                message.type === "success"
                  ? "text-green-600"
                  : "text-yellow-600"
              }
            />

            <div className="flex-1">
              <p className="font-semibold">
                {message.text}
              </p>

              {/* Tracking reference */}
              {message.reference && (
                <div className="mt-4 rounded-lg bg-blue-50 border border-blue-200 p-4">
                  <p className="font-semibold text-blue-900">
                    Your tracking reference
                  </p>

                  <p className="mt-2 text-xl font-bold text-blue-700">
                    {message.reference}
                  </p>

                  <p className="mt-2 text-sm text-blue-800">
                    Keep this reference safe. You will need it
                    to track the progress of your request.
                  </p>

                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard.writeText(message.reference);
                    }}
                    className="mt-3 text-sm font-semibold text-blue-700 hover:text-blue-900 underline"
                  >
                    Copy tracking reference
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Request form */}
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

        {/* Student Name */}
        <div>
          <label className="block font-medium mb-2">
            Student Name
          </label>

          <input
            type="text"
            name="student_name"
            value={form.student_name}
            onChange={handleChange}
            required
            maxLength={100}
            className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="Enter full name"
          />
        </div>

        {/* Registration Number */}
        <div>
          <label className="block font-medium mb-2">
            Registration Number
          </label>

          <input
            type="text"
            name="registration_number"
            value={form.registration_number}
            onChange={handleChange}
            required
            maxLength={50}
            className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="Enter registration number"
          />
        </div>

        {/* Email */}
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

        {/* Request Category */}
        <div>
          <label className="block font-medium mb-2">
            Request Category
          </label>

          <select
            name="category_id"
            value={form.category_id}
            onChange={handleChange}
            required
            className="w-full border rounded-lg p-3 bg-white focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="">
              Select category
            </option>

            {categories.map((category) => (
              <option
                key={category.id}
                value={category.id}
              >
                {category.category_name}
              </option>
            ))}
          </select>
        </div>

        {/* Description */}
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

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading || categories.length === 0}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold p-3 rounded-lg transition"
        >
          {loading ? "Submitting..." : "Submit Request"}
        </button>
      </form>
    </section>
  );
}
