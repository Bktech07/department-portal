
import { useEffect, useState } from "react";
import {
  Megaphone,
  ClipboardList,
  Clock,
  CheckCircle
} from "lucide-react";

import api from "../../services/api";
import StatCard from "../../components/StatCard";

export default function Dashboard() {
  const [announcements, setAnnouncements] = useState([]);
  const [requests, setRequests] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadData = async () => {
      try {
        const [announcementRes, requestRes] = await Promise.all([
          api.get("/announcements"),
          api.get("/requests")
        ]);

        setAnnouncements(announcementRes.data);
        setRequests(requestRes.data);

      } catch {
        setError("Unable to load dashboard information.");
      }
    };

    loadData();
  }, []);

  const pending = requests.filter(
    r => r.status === "PENDING"
  ).length;

  const resolved = requests.filter(
    r => r.status === "RESOLVED"
  ).length;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold">
          Dashboard Overview
        </h1>

        <p className="text-slate-500 mt-2">
          Welcome to the department administration panel.
        </p>
      </div>

      {error && (
        <p className="text-red-600 mb-5">{error}</p>
      )}

      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <StatCard
          title="Announcements"
          value={announcements.length}
          icon={Megaphone}
          color="blue"
        />

        <StatCard
          title="Total Requests"
          value={requests.length}
          icon={ClipboardList}
          color="purple"
        />

        <StatCard
          title="Pending Requests"
          value={pending}
          icon={Clock}
          color="orange"
        />

        <StatCard
          title="Resolved Requests"
          value={resolved}
          icon={CheckCircle}
          color="green"
        />
      </div>

      <div className="bg-white rounded-xl border p-6 mt-8">
        <h2 className="font-bold text-xl mb-5">
          Recent Student Requests
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50">
              <tr>
                <th className="p-3">Reference</th>
                <th className="p-3">Student</th>
                <th className="p-3">Category</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>

            <tbody>
              {requests.slice(0, 5).map(request => (
                <tr key={request.id} className="border-t">
                  <td className="p-3">{request.reference_code}</td>
                  <td className="p-3">{request.student_name}</td>
                  <td className="p-3">{request.category_name}</td>
                  <td className="p-3">
                    <span className="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
                      {request.status}
                    </span>
                  </td>
                </tr>
              ))}

              {requests.length === 0 && (
                <tr>
                  <td colSpan="4" className="p-6 text-center text-slate-500">
                    No student requests yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
