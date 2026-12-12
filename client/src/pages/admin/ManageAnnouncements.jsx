
import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import api from "../../services/api";

export default function ManageAnnouncements() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({
    title: "",
    content: ""
  });

  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const loadItems = async () => {
    try {
      const response = await api.get("/announcements");
      setItems(response.data);
    } catch {
      setError("Could not retrieve announcements.");
    }
  };

  useEffect(() => {
    loadItems();
  }, []);

  const resetForm = () => {
    setForm({ title: "", content: "" });
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      if (editingId) {
        await api.put(
          `/announcements/${editingId}`,
          form
        );

        setSuccess("Announcement updated successfully.");
      } else {
        await api.post("/announcements", form);

        setSuccess("Announcement published successfully.");
      }

      resetForm();
      await loadItems();

    } catch (err) {
      setError(
        err.response?.data?.message || "Operation failed."
      );
    } finally {
      setLoading(false);
    }
  };

  const editItem = (item) => {
    setEditingId(item.id);

    setForm({
      title: item.title,
      content: item.content
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const deleteItem = async (id) => {
    if (!window.confirm("Delete this announcement?")) return;

    try {
      await api.delete(`/announcements/${id}`);

      setSuccess("Announcement deleted.");
      await loadItems();

      if (editingId === id) resetForm();

    } catch {
      setError("Could not delete announcement.");
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-2">
        Manage Announcements
      </h1>

      <p className="text-slate-500 mb-8">
        Publish and manage departmental updates.
      </p>

      {error && (
        <div className="bg-red-50 text-red-700 p-3 rounded-lg mb-5">
          {error}
        </div>
      )}

      {success && (
        <div className="bg-green-50 text-green-700 p-3 rounded-lg mb-5">
          {success}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="bg-white border rounded-xl p-6 mb-8 space-y-4"
      >
        <div className="flex justify-between items-center">
          <h2 className="font-bold text-xl">
            {editingId ? "Edit Announcement" : "Create Announcement"}
          </h2>

          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="text-slate-500"
              aria-label="Cancel editing"
            >
              <X />
            </button>
          )}
        </div>

        <div>
          <label className="block font-medium mb-2">
            Title
          </label>

          <input
            required
            maxLength={200}
            value={form.title}
            onChange={e => setForm({
              ...form,
              title: e.target.value
            })}
            className="w-full border p-3 rounded-lg"
            placeholder="Enter announcement title"
          />
        </div>

        <div>
          <label className="block font-medium mb-2">
            Content
          </label>

          <textarea
            required
            rows={5}
            value={form.content}
            onChange={e => setForm({
              ...form,
              content: e.target.value
            })}
            className="w-full border p-3 rounded-lg"
            placeholder="Write announcement..."
          />
        </div>

        <button
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg"
        >
          <Plus className="inline mr-2" size={18} />
          {loading
            ? "Saving..."
            : editingId
              ? "Update Announcement"
              : "Publish Announcement"
          }
        </button>
      </form>

      <div className="bg-white border rounded-xl overflow-hidden">
        <div className="p-5 border-b">
          <h2 className="font-bold text-lg">
            Published Announcements ({items.length})
          </h2>
        </div>

        <div className="divide-y">
          {items.map(item => (
            <div
              key={item.id}
              className="p-5 flex flex-col md:flex-row justify-between gap-4"
            >
              <div>
                <h3 className="font-semibold text-lg">
                  {item.title}
                </h3>

                <p className="text-slate-500 text-sm mt-2">
                  {item.content}
                </p>
              </div>

              <div className="flex gap-2 shrink-0">
                <button
                  onClick={() => editItem(item)}
                  className="bg-blue-50 text-blue-700 p-2 rounded-lg"
                  aria-label="Edit announcement"
                >
                  <Pencil size={18} />
                </button>

                <button
                  onClick={() => deleteItem(item.id)}
                  className="bg-red-50 text-red-700 p-2 rounded-lg"
                  aria-label="Delete announcement"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}

          {items.length === 0 && (
            <p className="p-8 text-center text-slate-500">
              No announcements available.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
