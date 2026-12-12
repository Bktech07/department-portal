
import { CalendarDays } from "lucide-react";

export default function AnnouncementCard({ announcement }) {
  return (
    <article className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition">
      <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
        DEPARTMENT UPDATE
      </span>

      <h3 className="text-xl font-bold mt-4 mb-3 text-slate-800">
        {announcement.title}
      </h3>

      <p className="text-slate-600 leading-7 whitespace-pre-wrap">
        {announcement.content}
      </p>

      <div className="flex items-center gap-2 mt-5 text-sm text-slate-400">
        <CalendarDays size={16} />

        {new Date(announcement.created_at).toLocaleDateString()}
      </div>

      <p className="text-xs text-slate-500 mt-2">
        Published by {announcement.author}
      </p>
    </article>
  );
}
