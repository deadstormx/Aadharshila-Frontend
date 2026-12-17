import { FaWhatsapp } from "react-icons/fa";
import { useCompanySettingsData } from "../../hooks/useCmsData";

export default function WhatsAppButton() {
  const [settings] = useCompanySettingsData();

  const digits = settings.phone.replace(/\D/g, "");
  // Adds Nepal's country code to a 10-digit mobile number
  const number = digits.length === 10 && digits.startsWith("9") ? `977${digits}` : digits;

  if (number.length < 10) return null;

  const message = encodeURIComponent("Hello Aadharshila, I'd like to ask about a project.");

  return (
    <a
      className="whatsapp-button"
      href={`https://wa.me/${number}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
    >
      <FaWhatsapp aria-hidden="true" />
    </a>
  );
}