
import { useEffect, useState } from "react";
import api from "../services/api";
import PageHeader from "../components/PageHeader";
import AnnouncementCard from "../components/AnnouncementCard";

export default function Announcements() {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAnnouncements = async () => {
      try {
        const response = await api.get("/announcements");
        setAnnouncements(response.data);
      } catch {
        setError("Unable to load announcements.");
      } finally {
        setLoading(false);
      }
    };

    fetchAnnouncements();
  }, []);

  return (
    <section className="max-w-7xl mx-auto px-6 py-12">
      <PageHeader
        title="Department Announcements"
        description="Stay informed about the latest departmental updates."
      />

      {loading && <p>Loading announcements...</p>}

      {error && (
        <p className="text-red-600">{error}</p>
      )}

      {!loading && !error && announcements.length === 0 && (
        <div className="bg-white p-10 rounded-xl text-center text-slate-500">
          No announcements have been published yet.
        </div>
      )}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {announcements.map((item) => (
          <AnnouncementCard
            key={item.id}
            announcement={item}
          />
        ))}
      </div>
    </section>
  );
}
