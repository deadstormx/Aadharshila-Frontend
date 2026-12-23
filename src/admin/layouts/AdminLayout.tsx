import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Navigate, Outlet, useLocation } from "react-router";
import AdminBreadcrumb from "../components/AdminBreadcrumb";
import AdminHeader from "../components/AdminHeader";
import AdminSidebar from "../components/AdminSidebar";
import { useAdminAuth } from "../hooks/useAdminAuth";
import type { AdminToastDetail } from "../utils/adminNotifications";
import "../styles/admin.css";
import { ADMIN_LOGIN_PATH, HIDE_ADMIN } from "../../config/adminPaths"

export default function AdminLayout() {
  const { isAuthenticated } = useAdminAuth();
  const { pathname } = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [toast, setToast] = useState<AdminToastDetail | null>(null);

  useEffect(() => {
    const handleToast = (event: Event) => {
      const customEvent = event as CustomEvent<AdminToastDetail>;
      setToast(customEvent.detail);
      window.setTimeout(() => setToast(null), 3200);
    };
    window.addEventListener("admin-toast", handleToast);
    return () => window.removeEventListener("admin-toast", handleToast);
  }, []);

  if (!isAuthenticated) {
    return HIDE_ADMIN ? (
  <Navigate to="/404" replace />
) : (
  <Navigate to={ADMIN_LOGIN_PATH} replace state={{ from: pathname }} />
);
  }

  return (
    <div className={`admin-shell ${collapsed ? "sidebar-collapsed" : ""}`}>
      <AdminSidebar
        open={drawerOpen}
        collapsed={collapsed}
        onClose={() => setDrawerOpen(false)}
      />
      <div className="admin-workspace">
        <AdminHeader
          onMenuClick={() => setDrawerOpen(true)}
          onCollapseClick={() => setCollapsed((value) => !value)}
        />
        <main className="admin-main">
          <AdminBreadcrumb />
          <AnimatePresence mode="wait">
            <motion.div
              key={pathname}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
      <AnimatePresence>
        {toast && (
          <motion.div
            className={`admin-toast ${toast.tone === "warning" ? "warning" : ""}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            role="status"
          >
            <span>{toast.tone === "warning" ? "!" : "✓"}</span>
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
