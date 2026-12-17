interface StatusBadgeProps {
  status: string;
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  const tone = status.toLowerCase().replaceAll(" ", "-");
  return <span className={`admin-status admin-status--${tone}`}>{status}</span>;
}
