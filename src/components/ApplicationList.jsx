import ApplicationCard from "./ApplicationCard";

export default function ApplicationList({
  applications,
  onEdit,
  onDelete,
}) {
  return (
    <div className="grid gap-4">
      {applications.map((app, index) => (
        <ApplicationCard
          key={app.id || index}
          app={app}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
