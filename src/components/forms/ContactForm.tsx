import { useMemo, useState, type FormEvent } from "react";
import { useServicesData } from "../../hooks/useCmsData";
import type { ContactFormState } from "../../types/common.types";
import Arrow from "../common/Arrow";

type FieldErrors = Partial<
  Record<"name" | "email" | "phone" | "service" | "location" | "message", string>
>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactForm() {
  const [services] = useServicesData();
  const [sending, setSending] = useState(false);
const [sendError, setSendError] = useState("");
  const [state, setState] = useState<ContactFormState>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});

  const availableServices = useMemo(
    () =>
      [...services]
        .filter((service) => service.publishStatus === "Published")
        .sort((a, b) => a.order - b.order),
    [services],
  );

  const clearFieldError = (field: keyof FieldErrors) => {
    if (!errors[field]) return;
    setErrors((current) => {
      const next = { ...current };
      delete next[field];
      return next;
    });
  };

const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const service = String(data.get("service") ?? "").trim();
    const location = String(data.get("location") ?? "").trim();
    const budget = String(data.get("budget") ?? "").trim() || "Prefer to discuss";
    const message = String(data.get("message") ?? "").trim();

    const nextErrors: FieldErrors = {};
    if (name.length < 2) {
      nextErrors.name = "Please enter your full name (at least 2 characters).";
    }
    if (!EMAIL_PATTERN.test(email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (phone.replace(/\D/g, "").length < 7) {
      nextErrors.phone = "Please enter a valid phone number (at least 7 digits).";
    }
    if (!service) {
      nextErrors.service = "Please select a service.";
    }
    if (location.length < 2) {
      nextErrors.location = "Please enter your project location.";
    }
    if (message.length < 10) {
      nextErrors.message = "Please share a few details about your project (at least 10 characters).";
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setState("error");
      return;
    }

       setSending(true);
    setSendError("");
    setState("idle");

    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/inquiries`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          website: String(data.get("website") ?? ""),
          customerName: name,
          email,
          phone,
          service,
          location,
          budget,
          message,
        }),
      });

         if (!res.ok) {
        const data = await res.json().catch(() => null);
        setSendError(
          res.status === 429
            ? "Too many attempts. Please try again in 15 minutes."
            : res.status === 400 && data?.message
              ? data.message
              : "We couldn't send your inquiry. Please try again.",
        );
        return;
      }

      form.reset();
      setState("success");
    } catch {
      setSendError("We couldn't connect. Please check your internet and try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <input
  name="website"
  tabIndex={-1}
  autoComplete="off"
  aria-hidden="true"
  style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }}
/>
      <div className="field">
        <label htmlFor="name">Full name *</label>
        <input
          id="name"
          name="name"
          placeholder="Your name"
          aria-invalid={Boolean(errors.name)}
          onChange={() => clearFieldError("name")}
          required
        />
        {errors.name && (
          <small style={{ display: "block", marginTop: "0.4rem", color: "#8F2F24", fontSize: "0.68rem" }}>
            {errors.name}
          </small>
        )}
      </div>
      <div className="field">
        <label htmlFor="email">Email *</label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="Your email address"
          aria-invalid={Boolean(errors.email)}
          onChange={() => clearFieldError("email")}
          required
        />
        {errors.email && (
          <small style={{ display: "block", marginTop: "0.4rem", color: "#8F2F24", fontSize: "0.68rem" }}>
            {errors.email}
          </small>
        )}
      </div>
      <div className="field">
        <label htmlFor="phone">Phone number *</label>
        <input
          id="phone"
          name="phone"
          type="tel"
          placeholder="+977"
          aria-invalid={Boolean(errors.phone)}
          onChange={() => clearFieldError("phone")}
          required
        />
        {errors.phone && (
          <small style={{ display: "block", marginTop: "0.4rem", color: "#8F2F24", fontSize: "0.68rem" }}>
            {errors.phone}
          </small>
        )}
      </div>
      <div className="field">
        <label htmlFor="service">Service required *</label>
        <select
          id="service"
          name="service"
          defaultValue=""
          aria-invalid={Boolean(errors.service)}
          onChange={() => clearFieldError("service")}
        >
          <option value="" disabled>
            Select a service
          </option>
          {availableServices.map((item) => (
            <option key={item.id} value={item.title}>
              {item.title}
            </option>
          ))}
          <option value="General Inquiry">General Inquiry</option>
        </select>
        {errors.service && (
          <small style={{ display: "block", marginTop: "0.4rem", color: "#8F2F24", fontSize: "0.68rem" }}>
            {errors.service}
          </small>
        )}
      </div>
      <div className="field">
        <label htmlFor="location">Project location *</label>
        <input
          id="location"
          name="location"
          placeholder="City / District"
          aria-invalid={Boolean(errors.location)}
          onChange={() => clearFieldError("location")}
          required
        />
        {errors.location && (
          <small style={{ display: "block", marginTop: "0.4rem", color: "#8F2F24", fontSize: "0.68rem" }}>
            {errors.location}
          </small>
        )}
      </div>
      <div className="field">
        <label htmlFor="budget">
          Estimated budget <span>Optional</span>
        </label>
        <select id="budget" name="budget" defaultValue="">
          <option value="">Prefer to discuss</option>
          <option>Under NPR 50 lakh</option>
          <option>NPR 50 lakh – 1 crore</option>
          <option>NPR 1 crore+</option>
        </select>
      </div>
      <div className="field field-full">
        <label htmlFor="message">Tell us about your project *</label>
        <textarea
          id="message"
          name="message"
          rows={5}
          placeholder="What are you hoping to create?"
          aria-invalid={Boolean(errors.message)}
          onChange={() => clearFieldError("message")}
          required
        />
        {errors.message && (
          <small style={{ display: "block", marginTop: "0.4rem", color: "#8F2F24", fontSize: "0.68rem" }}>
            {errors.message}
          </small>
        )}
      </div>
           <button className="button form-submit" type="submit" disabled={sending}>
        <span>{sending ? "Sending…" : "Submit inquiry"}</span>
        <Arrow diagonal />
      </button>
      {sendError && (
        <p className="form-message error" role="alert">
          {sendError}
        </p>
      )}
      {state === "success" && (
        <p className="form-message success" role="status">
                  Thank you. Your inquiry has been received.
        </p>
      )}
      {state === "error" && (
        <p className="form-message error" role="alert">
          Please review the highlighted fields before submitting your inquiry.
        </p>
      )}
    </form>
  );
}
