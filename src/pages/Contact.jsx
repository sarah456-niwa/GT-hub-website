import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import { PageHero } from "../components/Sections";
import MessageForm from "../components/MessageForm";
import { contactInfo } from "../data";

export default function Contact() {
  return (
    <>
      <PageHero
        eyebrow="CONTACT US"
        title="Let's talk."
        text="Have a question, need a service or want to discuss a project? We'd love to hear from you."
      />
      <section className="section">
        <div className="container contact-layout">
          <div>
            <span className="eyebrow">GET IN TOUCH</span>
            <h2>We are ready to hear from you.</h2>
            <p>
              Reach out using the contact details below, chat with us directly
              on WhatsApp, or send us a message using the form.
            </p>
            <div className="contact-list">
              <a href={`mailto:${contactInfo.email}`}>
                <Mail />{" "}
                <span>
                  <b>Email</b>
                  <small>{contactInfo.email}</small>
                </span>
              </a>
              <a href={contactInfo.phoneHref}>
                <Phone />{" "}
                <span>
                  <b>Phone</b>
                  <small>{contactInfo.phoneDisplay}</small>
                </span>
              </a>
              <a
                href={contactInfo.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle />{" "}
                <span>
                  <b>WhatsApp</b>
                  <small>{contactInfo.whatsappDisplay}</small>
                </span>
              </a>
              <div>
                <MapPin />
                <span>
                  <b>Location</b>
                  <small>{contactInfo.location}</small>
                </span>
              </div>
            </div>
            <div className="contact-actions">
              <a
                className="btn btn-whatsapp"
                href={contactInfo.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={18} /> Chat on WhatsApp
              </a>
            </div>
          </div>
          <MessageForm
            subjectPrefix="Contact Message"
            submitLabel="Send message"
            messageLabel="Your message"
            messagePlaceholder="How can we help you?"
          />
        </div>
      </section>
    </>
  );
}
