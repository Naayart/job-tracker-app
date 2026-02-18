export default function FilterBar({
  searchTerm,
  onSearchChange,
}) {
  return (
    <div className="mb-4 flex flex-col md:flex-row gap-3">
      <input
        type="text"
        placeholder="Search by company or role..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        className="w-full md:w-1/2 mb-4 p-2 border rounded border-blue-600 hover:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none transition"
      />
    </div>
  );
}
