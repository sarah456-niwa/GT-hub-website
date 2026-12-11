import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Send, MessageCircle, Mail } from "lucide-react";
import { contactInfo, services } from "../data";

const INITIAL_FORM = {
  name: "",
  email: "",
  phone: "",
  service: "",
  message: "",
};

/**
 * Reusable contact/service request form that delivers submissions via FormSubmit
 * to contactInfo.email, with mailto and WhatsApp fallbacks on network error.
 */
export default function MessageForm({
  includeService = false,
  subjectPrefix = "New Website Message",
  submitLabel = "Send message",
  messageLabel = "Your message",
  messagePlaceholder = "Write your message here...",
}) {
  const [searchParams] = useSearchParams();
  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState("idle");
  const [sentName, setSentName] = useState("");
  const [errorText, setErrorText] = useState("");

  useEffect(() => {
    const paramService = searchParams.get("service") || "";
    const paramSystem = searchParams.get("system") || "";
    if (!paramService && !paramSystem) return;

    setForm((prev) => ({
      ...prev,
      service: includeService && paramService ? paramService : prev.service,
      message:
        !prev.message && paramSystem
          ? `I would like to inquire about: ${paramSystem}.`
          : prev.message,
    }));
  }, [searchParams, includeService]);

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const buildFallbackBody = () =>
    [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      form.phone ? `Phone: ${form.phone}` : null,
      includeService && form.service ? `Service: ${form.service}` : null,
      "",
      form.message,
    ]
      .filter(Boolean)
      .join("\n");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    setErrorText("");

    const subject =
      includeService && form.service
        ? `${subjectPrefix}: ${form.service} (${form.name})`
        : `${subjectPrefix} from ${form.name}`;

    const payload = {
      name: form.name,
      email: form.email,
      _replyto: form.email,
      phone: form.phone || "Not provided",
      ...(includeService ? { service: form.service } : {}),
      message: form.message,
      _subject: subject,
      _template: "table",
      _captcha: "false",
    };

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${contactInfo.email}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      const result = await response.json().catch(() => ({}));
      const failed =
        !response.ok ||
        result?.success === false ||
        result?.success === "false";

      if (failed) {
        throw new Error(
          result?.message || "Unable to send your message right now."
        );
      }

      setSentName(form.name);
      setForm(INITIAL_FORM);
      setStatus("sent");
    } catch (err) {
      setErrorText(
        err?.message || "Network error while sending. Please try again."
      );
      setStatus("error");
    }
  };

  const mailtoHref = `mailto:${contactInfo.email}?subject=${encodeURIComponent(
    `${subjectPrefix} from ${form.name || "Website Visitor"}`
  )}&body=${encodeURIComponent(buildFallbackBody())}`;

  const whatsappHref = `https://wa.me/${contactInfo.whatsappDigits}?text=${encodeURIComponent(
    buildFallbackBody()
  )}`;

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <label>
        Full name
        <input
          name="name"
          value={form.name}
          onChange={update}
          required
          placeholder="Your full name"
        />
      </label>
      <label>
        Email address
        <input
          name="email"
          type="email"
          value={form.email}
          onChange={update}
          required
          placeholder="you@example.com"
        />
      </label>
      <label>
        Phone number
        <input
          name="phone"
          value={form.phone}
          onChange={update}
          placeholder="+256..."
        />
      </label>
      {includeService && (
        <label>
          Service required
          <select
            name="service"
            value={form.service}
            onChange={update}
            required
          >
            <option value="">Select a service</option>
            {services.map((s) => (
              <option key={s.title}>{s.title}</option>
            ))}
            <option>Other</option>
          </select>
        </label>
      )}
      <label>
        {messageLabel}
        <textarea
          name="message"
          value={form.message}
          onChange={update}
          required
          rows="5"
          placeholder={messagePlaceholder}
        />
      </label>
      <button
        className="btn"
        type="submit"
        disabled={status === "sending"}
      >
        <Send size={16} />
        {status === "sending" ? "Sending..." : submitLabel}
      </button>

      {status === "sent" && (
        <p className="success-message">
          Thank you, {sentName}! Your message has been sent to{" "}
          <strong>{contactInfo.email}</strong>. We will get back to you soon.
        </p>
      )}

      {status === "error" && (
        <div className="error-message">
          <p>{errorText}</p>
          <div className="error-actions">
            <a className="btn btn-small" href={mailtoHref}>
              <Mail size={15} /> Send via Email App
            </a>
            <a
              className="btn btn-small btn-whatsapp"
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={15} /> Send via WhatsApp
            </a>
          </div>
        </div>
      )}
    </form>
  );
}

