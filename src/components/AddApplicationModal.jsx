import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

export default function AddApplicationModal({ onClose, onAdd }) {
  const modalRef = useRef(null);
  const [formData, setFormData] = useState({
    company: "",
    role: "",
    status: "Applied",
  });

  // useEffect(() => {
  //   gsap.fromTo(
  //     modalRef.current,
  //     { scale: 0.9, opacity: 0 },
  //     { scale: 1, opacity: 1, duration: 0.25, ease: "power2.out" },
  //   );
  // }, []);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const newApp = {
      ...formData,
      id: Date.now(),
    };
    onAdd(newApp);
    onClose();
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <form
        ref={modalRef}
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg w-full max-w-md"
      >
        <h2 className="text-xl font-semibold mb-4 text-blue-700">Add Application</h2>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-1 text-blue-700">Company</label>
          <input
            type="text"
            name="company"
            value={formData.company}
            onChange={handleChange}
            required
            className="w-full border rounded px-3 py-2 border-blue-600 hover:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none transition"
            placeholder="Company name"
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-1 text-blue-700">Role</label>
          <input
            type="text"
            name="role"
            value={formData.role}
            onChange={handleChange}
            required
            className="w-full border rounded px-3 py-2 border-blue-600 hover:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none transition"
            placeholder="Job title"
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-1 text-blue-700">Status</label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2 border-blue-600 hover:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none transition"
          >
            <option>Applied</option>
            <option>Interview</option>
            <option>Rejected</option>
            <option>Offer</option>
          </select>
        </div>

        <div className="flex gap-2 justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-gray-600 border rounded hover:bg-gray-50 border-blue-500"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-blue-700 text-white rounded hover:bg-blue-800"
          >
            Add
          </button>
        </div>
      </form>
    </div>
  );
}
