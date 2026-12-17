import type { BlogStatus } from "../../../types/blog.types";

interface BlogStatusBadgeProps {
  status: BlogStatus;
}

export default function BlogStatusBadge({ status }: BlogStatusBadgeProps) {
  return <span className={`admin-blog-status status-${status.toLowerCase()}`}>{status}</span>;
}
