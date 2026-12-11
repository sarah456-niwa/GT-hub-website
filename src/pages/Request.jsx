import { MessageCircle } from "lucide-react";
import { PageHero } from "../components/Sections";
import MessageForm from "../components/MessageForm";
import { contactInfo } from "../data";

export default function Request() {
  return (
    <>
      <PageHero
        eyebrow="REQUEST A SERVICE"
        title="Tell us what you need."
        text="Share a few details about your project or application. We'll use this information to understand how we can help."
      />
      <section className="section">
        <div className="container form-layout">
          <div>
            <span className="eyebrow">LET'S GET STARTED</span>
            <h2>Your idea starts with a conversation.</h2>
            <p>
              Complete the form and our team will receive your request directly
              by email to discuss your requirements, timeline and next steps.
            </p>
            <div className="notice">
              <b>Before you submit</b>
              <p>
                Please do not include passwords, OTPs, bank details or other
                highly sensitive information in this form.
              </p>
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
            includeService
            subjectPrefix="Service Request"
            submitLabel="Submit request"
            messageLabel="Tell us about your request"
            messagePlaceholder="Briefly describe what you need..."
          />
        </div>
      </section>
    </>
  );
}
