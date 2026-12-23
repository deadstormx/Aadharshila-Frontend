// Turns a phone number into a WhatsApp chat link, or null if it can't be one
export function whatsappLink(phone: string, name: string, service: string) {
  const raw = phone.trim();
  let digits = raw.replace(/\D/g, "");

  if (raw.startsWith("+")) {
    // already has a country code
  } else if (digits.startsWith("00")) {
    digits = digits.slice(2);
  } else if (digits.length === 10 && digits.startsWith("9")) {
    digits = `977${digits}`; // Nepal mobile number
  } else if (digits.length === 11 && digits.startsWith("09")) {
    digits = `977${digits.slice(1)}`;
  }

  if (digits.length < 10 || digits.length > 15) return null;

  const firstName = name.trim().split(" ")[0];
  const text = `Hello ${firstName}, this is Aadharshila Construction. Thank you for your inquiry about ${service}. How can we help you today?`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}