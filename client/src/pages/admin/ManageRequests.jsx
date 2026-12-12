
import { useEffect, useState } from "react";
import { Trash2, RefreshCw } from "lucide-react";
import api from "../../services/api";

export default function ManageRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadRequests = async () => {
    try {
      setLoading(true);

      const response = await api.get("/requests");

      setRequests(response.data);

    } catch {
      setError("Could not load student requests.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRequests();
  }, []);

  const updateStatus = async (id, status) => {
    setError("");
    setSuccess("");

    try {
      await api.put(`/requests/${id}`, { status });

      setSuccess("Request status updated.");
      await loadRequests();

    } catch (err) {
      setError(
        err.response?.data?.message || "Status update failed."
      );
    }
  };

  const deleteRequest = async (id) => {
    if (!window.confirm("Delete this student request?")) return;

    try {
      await api.delete(`/requests/${id}`);

      setSuccess("Request deleted.");
      await loadRequests();

    } catch {
      setError("Could not delete request.");
    }
  };

  const statusColors = {
    PENDING: "bg-yellow-100 text-yellow-800",
    IN_PROGRESS: "bg-blue-100 text-blue-800",
    RESOLVED: "bg-green-100 text-green-800"
  };

  return (
    <div>
      <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold">
            Student Requests
          </h1>

          <p className="text-slate-500 mt-2">
            Review and process student enquiries.
          </p>
        </div>

        <button
          onClick={loadRequests}
          className="bg-white border px-4 py-2 rounded-lg flex items-center gap-2"
        >
          <RefreshCw size={17} />
          Refresh
        </button>
      </div>

      {error && (
        <p className="bg-red-50 text-red-700 p-3 rounded-lg mb-4">
          {error}
        </p>
      )}

      {success && (
        <p className="bg-green-50 text-green-700 p-3 rounded-lg mb-4">
          {success}
        </p>
      )}

      <div className="bg-white border rounded-xl overflow-x-auto">
        {loading ? (
          <p className="p-8 text-center">
            Loading requests...
          </p>
        ) : (
          <table className="w-full min-w-[900px] text-left">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="p-4">Reference</th>
                <th className="p-4">Student</th>
                <th className="p-4">Category</th>
                <th className="p-4">Description</th>
                <th className="p-4">Status</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>

            <tbody>
              {requests.map(request => (
                <tr key={request.id} className="border-t">
                  <td className="p-4 text-sm font-medium">
                    {request.reference_code}
                  </td>

                  <td className="p-4">
                    <p className="font-medium">
                      {request.student_name}
                    </p>

                    <p className="text-xs text-slate-500">
                      {request.registration_number}
                    </p>
                  </td>

                  <td className="p-4 text-sm">
                    {request.category_name}
                  </td>

                  <td className="p-4 text-sm max-w-xs">
                    {request.description}
                  </td>

                  <td className="p-4">
                    <select
                      value={request.status}
                      onChange={e =>
                        updateStatus(request.id, e.target.value)
                      }
                      className={`text-xs font-semibold p-2 rounded-lg ${statusColors[request.status]}`}
                    >
                      <option value="PENDING">Pending</option>
                      <option value="IN_PROGRESS">In Progress</option>
                      <option value="RESOLVED">Resolved</option>
                    </select>
                  </td>

                  <td className="p-4">
                    <button
                      onClick={() => deleteRequest(request.id)}
                      className="bg-red-50 text-red-600 p-2 rounded-lg"
                      aria-label="Delete request"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}

              {requests.length === 0 && (
                <tr>
                  <td colSpan="6" className="p-8 text-center text-slate-500">
                    No student requests found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
