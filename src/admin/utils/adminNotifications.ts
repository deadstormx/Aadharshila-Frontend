export interface AdminToastDetail {
  message: string;
  tone?: "success" | "warning";
}

export function notifyAdmin(message: string, tone: AdminToastDetail["tone"] = "success") {
  window.dispatchEvent(new CustomEvent<AdminToastDetail>("admin-toast", { detail: { message, tone } }));
}
