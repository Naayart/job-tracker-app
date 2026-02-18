import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function ApplicationCard({ app, onEdit, onDelete }) {
  const cardRef = useRef(null);

//   useEffect(() => {
//     gsap.from(cardRef.current, {
//       y: 20,
//       opacity: 0,
//       duration: 0.3,
//       ease: "power2.out",
//     });
//   }, []);

  return (
    <div
      ref={cardRef}
      className="bg-[#075bf79d] p-6 rounded-lg shadow-lg border border-gray-200  transform hover:-translate-y-1 transition-all duration-200"
    >
      <h3 className="text-lg font-semibold text-white">{app.company}</h3>
      <p className="text-sm text-gray-700">{app.role}</p>

      <span className="inline-block mt-2 text-xs px-2 py-1 rounded bg-gray-100 text-gray-800 border border-gray-200">
        {app.status}
      </span>

      <div className="mt-4 flex gap-4">
        <button
          onClick={() => onEdit(app)}
          className="text-sm text-black hover:underline"
        >
          Edit
        </button>

        <button
          onClick={() => onDelete(app)}
          className="text-sm text-red-600 hover:underline"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
