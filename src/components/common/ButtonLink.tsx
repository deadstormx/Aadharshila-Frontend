import { Link } from "react-router";
import type { ButtonLinkProps } from "../../types/common.types";
import Arrow from "./Arrow";

export default function ButtonLink({
  to,
  children,
  light = false,
  outline = false,
}: ButtonLinkProps) {
  return (
    <Link
      to={to}
      className={`button ${light ? "button-light" : ""} ${outline ? "button-outline" : ""}`}
    >
      <span>{children}</span>
      <Arrow diagonal />
    </Link>
  );
}
