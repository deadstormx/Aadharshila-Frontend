import PageHero from "../components/common/PageHero";
import ContactForm from "../components/forms/ContactForm";
import { useCompanySettingsData, useWebsiteContentData } from "../hooks/useCmsData";

const DEFAULT_INSTAGRAM = "https://www.instagram.com/aadharshila.construction/";

export default function ContactPage() {
  const [content] = useWebsiteContentData();
  const [settings] = useCompanySettingsData();

  const address = (content.address || settings.address || "Nepal").trim();
  const phone = (content.phone || settings.phone || "").trim();
  const email = (content.email || settings.email || "").trim();
  const instagram = (content.instagram || settings.instagram || DEFAULT_INSTAGRAM).trim();

  return (
    <>
      <PageHero
        label="START A CONVERSATION"
        title={
          <>
            Tell us what
            <br />
            you want to <em>build.</em>
          </>
        }
        text="Share what you know so far. We’ll begin with your priorities, context and questions."
      />
      <section className="contact-layout section">
        <div className="contact-details">
          <p className="eyebrow">CONTACT DETAILS</p>
          <h2>Every project begins with listening.</h2>
          <div>
            <span>Practice</span>
            <p>{address}</p>
          </div>
          {phone && (
            <div>
              <span>Call</span>
              <p>
                <a href={`tel:${phone.replace(/\s+/g, "")}`}>{phone}</a>
              </p>
            </div>
          )}
          {email && (
            <div>
              <span>Write</span>
              <p>
                <a href={`mailto:${email}`}>{email}</a>
              </p>
            </div>
          )}
          {instagram && (
            <div>
              <span>Instagram</span>
              <p>
                <a href={instagram} target="_blank" rel="noreferrer">
                  @aadharshila.construction ↗
                </a>
              </p>
            </div>
          )}
          <small>
            {phone || email
              ? "Consultations are arranged by appointment."
              : "Send your project details through the inquiry form or reach out via Instagram."}
          </small>
        </div>
        <ContactForm />
      </section>
     <section className="contact-map">
  <iframe
    title={`Map showing ${address}`}
    src={
      content.mapsUrl?.includes("google.com/maps/embed")
        ? content.mapsUrl
        : `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`
    }
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
    allowFullScreen
  />
  <div className="contact-map-card">
    <span>VISIT THE STUDIO</span>
    <strong>{address}</strong>
    <div>
      <a
        href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`}
        target="_blank"
        rel="noreferrer"
      >
        Get directions ↗
      </a>
      {content.mapsUrl && !content.mapsUrl.includes("/maps/embed") && (
        <a href={content.mapsUrl} target="_blank" rel="noreferrer">
          Open in Google Maps ↗
        </a>
      )}
    </div>
  </div>
</section>
    </>
  );
}
