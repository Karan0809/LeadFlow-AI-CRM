interface Props {
  priority: string;
}

export default function PriorityBadge({
  priority,
}: Props) {

  const priorityClass =
    priority === "Urgent"
      ? "badge-error"
      : priority === "High"
      ? "badge-warning"
      : priority === "Medium"
      ? "badge-info"
      : "badge-success";

  return (
    <span className={`badge ${priorityClass}`}>
      {priority}
    </span>
  );
}