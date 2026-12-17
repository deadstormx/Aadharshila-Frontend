import { Link } from "react-router";
import { useCompanySettingsData } from "../../hooks/useCmsData";

export default function Brand() {
  const [settings] = useCompanySettingsData();
  const companyName = settings.companyName.trim() || "Aadharshila Construction";
  const parts = companyName.split(" ");
  const primary = (parts[0] || "AADHARSHILA").toUpperCase();
  const secondary = (parts.slice(1).join(" ") || "CONSTRUCTION").toUpperCase();

  return (
    <Link to="/" className="brand" aria-label={`${companyName} home`}>
      <span className="brand-mark">
        {settings.logo ? (
          <img
            src={settings.logo}
            alt=""
            style={{ width: "100%", height: "100%", objectFit: "contain" }}
          />
        ) : (
          primary.charAt(0)
        )}
      </span>
      <span>
        <strong>{primary}</strong>
        <small>{secondary}</small>
      </span>
    </Link>
  );
}
