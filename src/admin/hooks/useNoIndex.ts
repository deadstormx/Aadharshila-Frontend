import { useEffect } from "react";
import { ADMIN_LOGIN_PATH } from "../../config/adminPaths";

export function useNoIndex() {
  useEffect(() => {
    const tag = document.createElement("meta");
    tag.name = "robots";
    tag.content = "noindex, nofollow";
    document.head.appendChild(tag);
    return () => tag.remove();
  }, []);
}