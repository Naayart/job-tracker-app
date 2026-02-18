import { useEffect, useState } from "react";
import FilterBar from "../components/FilterBar";
import ApplicationList from "../components/ApplicationList";
import AddApplicationModal from "../components/AddApplicationModal";
import EditApplicationModal from "../components/EditApplicationModal";
import DeleteConfirmModal from "../components/DeleteConfirmModal";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

const API_BASE =
  "https://698ca45621a248a273623267.mockapi.io/api/v1/applications";

export default function Dashboard() {
  const { user, setUser } = useAuth();

  if (!user) {
    return (
      <p className="text-center mt-20 text-white">
        Please log in to view your applications.
      </p>
    );
  }

  const [applications, setApplications] = useState([]);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editingApp, setEditingApp] = useState(null);
  const [deletingApp, setDeletingApp] = useState(null);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const ITEMS_PER_PAGE = 4;

  // Filter + pagination
  const filteredApplications = applications.filter(app => {
  const company = app.company?.toLowerCase() || "";
  const role = app.role?.toLowerCase() || "";

  return (
    company.includes(searchTerm.toLowerCase()) ||
    role.includes(searchTerm.toLowerCase())
  );
});


  const totalPages = Math.ceil(filteredApplications.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

  const paginatedApplications = filteredApplications.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  // Fetch applications
  useEffect(() => {
    async function fetchApplications() {
      try {
        setLoading(true);

        const res = await fetch(API_BASE);
        const data = await res.json();

        setApplications(data);
      } catch (err) {
        toast.error("Failed to load applications");
      } finally {
        setLoading(false);
      }
    }

    fetchApplications();
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  // ➜ ADD
  async function handleAdd(newApp) {
    const promise = fetch(API_BASE, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newApp),
    }).then((res) => res.json());

    toast.promise(promise, {
      loading: "Adding application...",
      success: "Application added!",
      error: "Failed to add application",
    });

    try {
      const savedApp = await promise;
      setApplications((prev) => [...prev, savedApp]);
      setIsAddOpen(false);
    } catch {}
  }

  // ➜ UPDATE
  async function handleUpdate(updatedApp) {
  if (!updatedApp?.id) {
    console.error("Missing ID during update:", updatedApp);
    return;
  }

  try {
    const res = await fetch(`${API_BASE}/${updatedApp.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedApp),
    });

    const data = await res.json();

    setApplications(prev =>
      prev.map(app => (app.id === data.id ? data : app))
    );

    toast.success("Application updated!");
    setEditingApp(null);

  } catch {
    toast.error("Update failed");
  }
}

  // ➜ DELETE
  async function handleDelete(id) {
    const promise = fetch(`${API_BASE}/${id}`, {
      method: "DELETE",
    });

    toast.promise(promise, {
      loading: "Deleting...",
      success: "Application deleted!",
      error: "Failed to delete application",
    });

    try {
      await promise;

      setApplications((prev) =>
        prev.filter((app) => app.id !== id)
      );

      setDeletingApp(null);
    } catch {}
  }

  return (
    <div
      className="min-h-screen bg-cover bg-center p-6"
      style={{
        backgroundImage:
          "url('https://cdn.pixabay.com/photo/2024/12/28/10/05/sail-9295699_1280.jpg')",
      }}
    >
      <header className="flex justify-between mb-6">
        <h1 className="text-2xl font-bold text-blue-700">
          Job Application Tracker
        </h1>

        <div className="flex gap-2">
          <button
            onClick={() => setIsAddOpen(true)}
            className="bg-[#25abe9] text-black px-4 py-2 rounded font-semibold hover:bg-[#1a8bc4] hover:scale-105 hover:shadow-lg transition-all"
          >
            Add Application
          </button>

          <button
            onClick={() => setUser(null)}
            className="bg-red-600 text-white px-4 py-2 rounded font-semibold hover:bg-red-700 hover:scale-105 hover:shadow-lg transition-all"
          >
            Logout
          </button>
        </div>
      </header>

      <FilterBar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
      />

      {loading && (
        <p className="text-center text-white">
          Loading applications…
        </p>
      )}

      {!loading && (
        <ApplicationList
          applications={paginatedApplications}
          onEdit={setEditingApp}
          onDelete={setDeletingApp}
        />
      )}

      <div className="flex justify-center gap-2 mt-6">
        {Array.from({ length: totalPages }).map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentPage(i + 1)}
            className={`px-3 py-1 border rounded ${
              currentPage === i + 1
                ? "bg-blue-600 text-white"
                : "bg-white"
            }`}
          >
            {i + 1}
          </button>
        ))}
      </div>

      {isAddOpen && (
        <AddApplicationModal
          onClose={() => setIsAddOpen(false)}
          onAdd={handleAdd}
        />
      )}

      {editingApp && (
        <EditApplicationModal
          application={editingApp}
          onClose={() => setEditingApp(null)}
          onUpdate={handleUpdate}
        />
      )}

      {deletingApp && (
        <DeleteConfirmModal
          application={deletingApp}
          onCancel={() => setDeletingApp(null)}
          onConfirm={handleDelete}
        />
      )}
    </div>
  );
}
