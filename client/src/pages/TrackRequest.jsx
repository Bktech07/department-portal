
import { useState } from "react";
import { Search, Clock, CheckCircle } from "lucide-react";
import api from "../services/api";
import PageHeader from "../components/PageHeader";

export default function TrackRequest() {
  const [reference, setReference] = useState("");
  const [email, setEmail] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const track = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await api.get(
        `/requests/track/${encodeURIComponent(reference.trim())}`,
        { params: { email: email.trim() } }
      );

      setResult(response.data);

    } catch (err) {
      setError(
        err.response?.data?.message || "Request not found."
      );
    } finally {
      setLoading(false);
    }
  };

  const statusStyle = {
    PENDING: "bg-yellow-100 text-yellow-800",
    IN_PROGRESS: "bg-blue-100 text-blue-800",
    RESOLVED: "bg-green-100 text-green-800"
  };

  return (
    <section className="max-w-2xl mx-auto px-6 py-12">
      <PageHeader
        title="Track Your Request"
        description="Check the progress of your submitted student service request."
      />

      <form
        onSubmit={track}
        className="bg-white rounded-2xl border p-7 shadow-sm space-y-5"
      >
        <div>
          <label className="block mb-2 font-medium">
            Tracking Reference
          </label>

          <input
            required
            value={reference}
            onChange={e => setReference(e.target.value)}
            className="w-full border rounded-lg p-3"
            placeholder="REQ-XXXXXXXXXX"
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">
            Registered Email
          </label>

          <input
            type="email"
            required
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="w-full border rounded-lg p-3"
            placeholder="Enter your email"
          />
        </div>

        <button
          disabled={loading}
          className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700"
        >
          <Search className="inline mr-2" size={18} />
          {loading ? "Searching..." : "Track Request"}
        </button>
      </form>

      {error && (
        <p className="bg-red-50 text-red-700 p-4 mt-5 rounded-lg">
          {error}
        </p>
      )}

      {result && (
        <div className="bg-white border rounded-xl p-6 mt-6 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            {result.status === "RESOLVED"
              ? <CheckCircle className="text-green-600" />
              : <Clock className="text-blue-600" />
            }

            <h2 className="font-bold text-xl">
              Request Information
            </h2>
          </div>

          <p className="text-sm text-slate-500">Reference</p>
          <p className="font-semibold mb-4">
            {result.reference_code}
          </p>

          <p className="text-sm text-slate-500">Student</p>
          <p className="font-semibold mb-4">
            {result.student_name}
          </p>

          <p className="text-sm text-slate-500">Category</p>
          <p className="font-semibold mb-4">
            {result.category_name}
          </p>

          <p className="text-sm text-slate-500">Description</p>
          <p className="mb-4">{result.description}</p>

          <span className={`inline-block px-4 py-2 rounded-full text-sm font-semibold ${statusStyle[result.status]}`}>
            {result.status.replace("_", " ")}
          </span>
        </div>
      )}
    </section>
  );
}
