import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function DeleteConfirmModal({
  application,
  onConfirm,
  onCancel,
}) {
  const containerRef = useRef(null);

  // Entrance animation
  useEffect(() => {
    gsap.fromTo(
      containerRef.current,
      { scale: 0.9, opacity: 0, y: 10 },
      { scale: 1, opacity: 1, y: 0, duration: 0.25, ease: "power2.out" }
    );
  }, []);

  // Optional: smooth exit before calling onCancel / onConfirm
  const handleCancel = () => {
    gsap.to(containerRef.current, {
      scale: 0.9,
      opacity: 0,
      y: 10,
      duration: 0.2,
      ease: "power2.in",
      onComplete: onCancel, // only after animation
    });
  };

  const handleConfirm = () => {
    gsap.to(containerRef.current, {
      scale: 0.9,
      opacity: 0,
      y: 10,
      duration: 0.2,
      ease: "power2.in",
      onComplete: () => onConfirm(application.id), // after animation
    });
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div
        ref={containerRef}
        className="bg-white p-6 rounded-lg w-full max-w-sm"
      >
        <h2 className="text-lg font-bold mb-2 text-blue-700">
          Delete Application
        </h2>

        <p className="text-sm text-gray-600 mb-6">
          Are you sure you want to delete the application for{" "}
          <span className="font-semibold">{application.company}</span>?
        </p>

        <div className="flex justify-end gap-2">
          <button
            onClick={handleCancel}
            className="px-3 py-1 border rounded"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            className="px-3 py-1 bg-red-600 text-white rounded"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
