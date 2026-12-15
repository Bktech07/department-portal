
import { useEffect, useState } from "react";
import { Megaphone, CalendarDays } from "lucide-react";
import api from "../../services/api";

export default function LecturerAnnouncements() {
    const [announcements, setAnnouncements] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchAnnouncements = async () => {
            try {
                const response = await api.get("/announcements");
                setAnnouncements(response.data);

            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Could not load announcements"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchAnnouncements();
    }, []);

    if (loading) {
        return <p className="text-gray-500">Loading announcements...</p>;
    }

    return (
        <div className="space-y-6">

            <div>
                <h1 className="text-2xl font-bold text-gray-900">
                    Department Announcements
                </h1>
                <p className="mt-1 text-gray-500">
                    Latest updates from the department administration.
                </p>
            </div>

            {error && (
                <div className="rounded-lg bg-red-50 p-4 text-red-700">
                    {error}
                </div>
            )}

            {!error && announcements.length === 0 && (
                <div className="rounded-xl border bg-white p-10 text-center">
                    <Megaphone
                        size={35}
                        className="mx-auto mb-3 text-gray-400"
                    />
                    <p className="text-gray-500">
                        No announcements available.
                    </p>
                </div>
            )}

            <div className="space-y-4">
                {announcements.map(item => (
                    <article
                        key={item.id}
                        className="rounded-xl border bg-white p-5 shadow-sm"
                    >
                        <div className="flex items-start gap-3">
                            <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
                                <Megaphone size={22} />
                            </div>

                            <div className="min-w-0 flex-1">
                                <h2 className="text-lg font-semibold text-gray-900">
                                    {item.title}
                                </h2>

                                <div className="mt-2 flex items-center gap-2 text-xs text-gray-500">
                                    <CalendarDays size={14} />
                                    {item.created_at
                                        ? new Date(item.created_at).toLocaleDateString()
                                        : "Date unavailable"}
                                </div>

                                <p className="mt-4 whitespace-pre-line text-sm leading-6 text-gray-700">
                                    {item.content}
                                </p>
                            </div>
                        </div>
                    </article>
                ))}
            </div>

        </div>
    );
}
