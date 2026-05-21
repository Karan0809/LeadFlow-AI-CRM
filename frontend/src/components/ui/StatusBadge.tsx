interface Props {
  status: string;
}

export default function StatusBadge({
  status,
}: Props) {

  const statusClass =
    status === "Converted"
      ? "badge-success"
      : status === "Interested"
      ? "badge-info"
      : status === "Closed"
      ? "badge-error"
      : "badge-warning";

  return (
    <span className={`badge ${statusClass}`}>
      {status}
    </span>
  );
}