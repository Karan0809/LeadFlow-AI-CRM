interface Props {
  title: string;
  lead: string;
  dueDate: string;
  priority: string;
  status: string;
}

export default function ReminderCard({
  title,
  lead,
  dueDate,
  priority,
  status,
}: Props) {

  const priorityClass =
    priority === "Urgent"
      ? "badge-error"
      : priority === "High"
      ? "badge-warning"
      : priority === "Medium"
      ? "badge-info"
      : "badge-success";

  const statusClass =
    status === "Completed"
      ? "badge-success"
      : status === "Overdue"
      ? "badge-error"
      : "badge-warning";

  return (

    <div className="bg-base-100 rounded-3xl p-6 shadow-sm hover:shadow-md transition-all duration-300">

      <div className="flex items-start justify-between">

        <div>

          <h2 className="text-xl font-bold">
            {title}
          </h2>

          <p className="text-base-content/70 mt-2">
            Lead: {lead}
          </p>

        </div>

        <div className="flex gap-2">

          <span className={`badge ${priorityClass}`}>
            {priority}
          </span>

          <span className={`badge ${statusClass}`}>
            {status}
          </span>

        </div>

      </div>

      <div className="divider"></div>

      <div className="flex items-center justify-between">

        <div>

          <p className="text-sm text-slate-400">
            Due Date
          </p>

          <h3 className="font-semibold mt-1">
            {dueDate}
          </h3>

        </div>

        <button className="btn btn-primary btn-sm rounded-xl">

          View

        </button>

      </div>

    </div>
  );
}