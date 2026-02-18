import { useRef, useState, useEffect } from "react";
import { gsap } from "gsap";

export default function EditApplicationModal({
  application,
  onClose,
  onUpdate,
}) {
  const [company, setCompany] = useState(application.company);
  const [role, setRole] = useState(application.role);
  const [status, setStatus] = useState(application.status);

  const modalRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      modalRef.current,
      { scale: 0.9, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.25, ease: "power2.out" }
    );
  }, []);

  function handleSubmit(e) {
    e.preventDefault();

    onUpdate({
      ...application,
      company,
      role,
      status,
    });

    onClose();
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <form
        ref={modalRef}
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg w-full max-w-md"
      >
        <h2 className="text-lg font-bold mb-4">Edit Application</h2>

        <input
          className="w-full border p-2 mb-3 border-blue-600 hover:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none transition rounded-sm"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          required
        />

        <input
          className="w-full border p-2 mb-3 border-blue-600 hover:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none transition rounded-sm"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          required
        />

        <select
          className="w-full border p-2 mb-3 border-blue-600 hover:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none transition rounded-sm"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option>Applied</option>
          <option>Interview</option>
          <option>Offer</option>
          <option>Rejected</option>
        </select>

        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-1 border rounded border-blue-600 hover:border-blue-500"
          >
            Cancel
          </button>
          <button className="px-3 py-1 bg-blue-700 text-white rounded">
            Save
          </button>
        </div>
      </form>
    </div>
  );
}
