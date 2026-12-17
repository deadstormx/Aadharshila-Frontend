import { AnimatePresence, motion } from "framer-motion";
import type { ReactNode } from "react";

interface AdminModalProps {
  open: boolean;
  title: string;
  description?: string;
  children?: ReactNode;
  confirmLabel?: string;
  tone?: "default" | "danger";
  onClose: () => void;
  onConfirm?: () => void;
}

export default function AdminModal({
  open,
  title,
  description,
  children,
  confirmLabel = "Confirm",
  tone = "default",
  onClose,
  onConfirm,
}: AdminModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="admin-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={onClose}
        >
          <motion.div
            className="admin-modal"
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            onMouseDown={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="admin-modal-title"
          >
            <button className="admin-modal-close" onClick={onClose} aria-label="Close dialog">
              ×
            </button>
            <span className="admin-modal-kicker">CONFIRM ACTION</span>
            <h2 id="admin-modal-title">{title}</h2>
            {description && <p>{description}</p>}
            {children}
            <div className="admin-modal-actions">
              <button className="admin-button secondary" onClick={onClose}>
                Cancel
              </button>
              {onConfirm && (
                <button
                  className={`admin-button ${tone === "danger" ? "danger" : "primary"}`}
                  onClick={onConfirm}
                >
                  {confirmLabel}
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
