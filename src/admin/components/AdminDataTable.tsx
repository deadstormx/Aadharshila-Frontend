import type { AdminTableColumn } from "../types/admin.types";

interface AdminDataTableProps<T extends { id: string }> {
  columns: AdminTableColumn<T>[];
  rows: T[];
  emptyTitle?: string;
  emptyText?: string;
}

export default function AdminDataTable<T extends { id: string }>({
  columns,
  rows,
  emptyTitle = "Nothing here yet",
  emptyText = "Create your first item to get started.",
}: AdminDataTableProps<T>) {
  if (rows.length === 0) {
    return (
      <div className="admin-empty-state">
        <span>+</span>
        <h3>{emptyTitle}</h3>
        <p>{emptyText}</p>
      </div>
    );
  }

  return (
    <div className="admin-table-wrap">
      <table className="admin-table">
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.key} className={column.className}>
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              {columns.map((column) => (
                <td key={column.key} data-label={column.label} className={column.className}>
                  {column.render(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
