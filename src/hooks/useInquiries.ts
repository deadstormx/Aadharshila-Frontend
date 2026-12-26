import { useCallback, useEffect, useState } from "react";
import { api } from "../lib/api";
import type { AdminInquiry, InquiryStatus } from "../admin/types/admin.types";

export function useInquiries() {
  const [inquiries, setInquiries] = useState<AdminInquiry[]>([]);

  const load = useCallback(async () => {
    try {
      const data = await api("/inquiries");
      setInquiries(
        data.map((item: any) => ({
          ...item,
          id: item._id,
          submittedAt: item.createdAt.slice(0, 10),
          demo: false,
        })),
      );
    } catch (err) {
      console.error(err);
    }
  }, []);

  useEffect(() => {
    load();
    const timer = window.setInterval(load, 60_000);
    window.addEventListener("inquiries-changed", load);
    window.addEventListener("focus", load);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("inquiries-changed", load);
      window.removeEventListener("focus", load);
    };
  }, [load]);

  const change = async (id: string, options: RequestInit) => {
    await api(`/inquiries/${id}`, options);
    window.dispatchEvent(new Event("inquiries-changed"));
  };

  return {
    inquiries,
    updateStatus: (id: string, status: InquiryStatus) =>
      change(id, { method: "PATCH", body: JSON.stringify({ status }) }),
    remove: (id: string) => change(id, { method: "DELETE" }),
  };
}