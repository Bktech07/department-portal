
import { useEffect, useState } from "react";
import { ClipboardList, Send, RefreshCw } from "lucide-react";
import api from "../../services/api";

export default function MyRequests() {
  const [categories, setCategories] = useState([]);
  const [requests, setRequests] = useState([]);

  const [form, setForm] = useState({
    category_id: "",
    description: ""
  });

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const token = sessionStorage.getItem("studentToken");

  const authConfig = {
    headers: {
      Authorization: `Bearer ${token}`
    }
  };

  const loadData = async () => {
    setError("");

    try {
      const [categoryResponse, requestResponse] =
        await Promise.all([
          api.get("/requests/categories"),
          api.get("/student/my-requests", authConfig)
        ]);

      setCategories(categoryResponse.data);
      setRequests(requestResponse.data);

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Could not load your service requests."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");
    setSubmitting(true);

    try {
      const response = await api.post(
        "/student/my-requests",
        {
          category_id: form.category_id,
          description: form.description
        },
        authConfig
      );

      setMessage(
        `Request submitted successfully. Reference: ${response.data.request.reference_code}`
      );

      setForm({
        category_id: "",
        description: ""
      });

      await loadData();

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Could not submit your request."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const statusClass = (status) => {
    switch (status) {
      case "RESOLVED":
        return "bg-green-100 text-green-700";

      case "IN_PROGRESS":
        return "bg-blue-100 text-blue-700";

      default:
        return "bg-yellow-100 text-yellow-700";
    }
  };

  if (loading) {
    return <p className="text-slate-500">Loading requests...</p>;
  }

  return (
    <div className="space-y-7">

      <div>
        <h1 className="text-2xl font-bold text-slate-800">
          My Service Requests
        </h1>

        <p className="text-slate-500 text-sm mt-1">
          Submit a request and follow its progress.
        </p>
      </div>

      {message && (
        <div className="bg-green-50 border border-green-200 text-green-700 p-4 rounded-lg text-sm">
          {message}
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-lg text-sm">
          {error}
        </div>
      )}

      {/* Submit request */}
      <div className="bg-white border rounded-xl shadow-sm p-6">

        <h2 className="font-bold text-lg text-slate-800 mb-5">
          Submit New Request
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label className="block text-sm font-medium mb-2">
              Request Category
            </label>

            <select
              value={form.category_id}
              onChange={e =>
                setForm({
                  ...form,
                  category_id: e.target.value
                })
              }
              required
              className="w-full border rounded-lg p-3 bg-white"
            >
              <option value="">Select a category</option>

              {categories.map(category => (
                <option
                  key={category.id}
                  value={category.id}
                >
                  {category.category_name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Request Description
            </label>

            <textarea
              value={form.description}
              onChange={e =>
                setForm({
                  ...form,
                  description: e.target.value
                })
              }
              required
              maxLength={5000}
              rows={5}
              placeholder="Describe the service you need..."
              className="w-full border rounded-lg p-3 resize-y"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold disabled:opacity-50"
          >
            <Send size={18} />
            {submitting ? "Submitting..." : "Submit Request"}
          </button>

        </form>
      </div>

      {/* Request history */}
      <div className="bg-white border rounded-xl shadow-sm overflow-hidden">

        <div className="flex items-center justify-between p-5 border-b">
          <div className="flex items-center gap-2">
            <ClipboardList className="text-blue-600" />

            <h2 className="font-bold text-lg">
              Request History
            </h2>
          </div>

          <button
            onClick={loadData}
            className="text-blue-600 hover:bg-blue-50 p-2 rounded-lg"
            title="Refresh requests"
          >
            <RefreshCw size={18} />
          </button>
        </div>

        {requests.length === 0 ? (
          <div className="p-10 text-center text-slate-500">
            <ClipboardList
              size={40}
              className="mx-auto mb-3 text-slate-300"
            />

            <p>You have not submitted any requests yet.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">

              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  <th className="p-4">Reference</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Description</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Submitted</th>
                </tr>
              </thead>

              <tbody>
                {requests.map(request => (
                  <tr
                    key={request.id}
                    className="border-t hover:bg-slate-50"
                  >
                    <td className="p-4 font-semibold whitespace-nowrap">
                      {request.reference_code}
                    </td>

                    <td className="p-4">
                      {request.category_name}
                    </td>

                    <td className="p-4 min-w-48">
                      {request.description}
                    </td>

                    <td className="p-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${statusClass(request.status)}`}
                      >
                        {request.status.replace("_", " ")}
                      </span>
                    </td>

                    <td className="p-4 whitespace-nowrap">
                      {new Date(request.created_at).toLocaleDateString()}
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
