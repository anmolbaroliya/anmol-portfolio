import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  ExternalLink,
  Github,
  Linkedin,
  Send,
  Sparkles,
  MessageCircle,
} from "lucide-react";
import profile from "../data/profile.json";
import socialLinks from "../data/social-links.json";

/** Contact details and mailto-based enquiry form. */
export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`);
    const body = encodeURIComponent(
      `${form.message}\n\nFrom: ${form.name}\nEmail: ${form.email}`,
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section className="contact section section-wrap" id="contact">
      <div className="contact-panel">
        <div className="contact-copy">
          <span className="section-kicker">05 / WHAT&apos;S NEXT</span>
          <h2>
            Have a good idea?
            <br />
            <em>Let&apos;s build it.</em>
          </h2>
          <p>
            Whether you have a product to develop, a complex problem to solve,
            or an opportunity to discuss — I&apos;d love to hear from you.
          </p>
          <a className="email-link" href={`mailto:${profile.email}`}>
            {profile.email}
            <ArrowUpRight size={16} />
          </a>

          <div className="social-links">
            <a href={socialLinks.whatsapp} target="_blank" rel="noreferrer">
              <MessageCircle size={16} />
              WhatsApp
              <ExternalLink size={11} />
            </a>
            <a href={socialLinks.github} target="_blank" rel="noreferrer">
              <Github size={16} />
              GitHub
              <ExternalLink size={11} />
            </a>
            <a href={socialLinks.linkedin} target="_blank" rel="noreferrer">
              <Linkedin size={16} />
              LinkedIn
              <ExternalLink size={11} />
            </a>
          </div>
        </div>

        <form className="contact-form" onSubmit={submit}>
          <div className="form-heading">
            <Sparkles size={16} />
            SEND A MESSAGE
          </div>
          <label>
            Your name
            <input
              required
              value={form.name}
              onChange={(event) =>
                setForm({ ...form, name: event.target.value })
              }
              placeholder="Your name"
            />
          </label>
          <label>
            Email address
            <input
              required
              type="email"
              value={form.email}
              onChange={(event) =>
                setForm({ ...form, email: event.target.value })
              }
              placeholder="you@company.com"
            />
          </label>
          <label>
            Message
            <textarea
              required
              rows={3}
              value={form.message}
              onChange={(event) =>
                setForm({ ...form, message: event.target.value })
              }
              placeholder="Tell me a little about your project..."
            />
          </label>
          <button className="button-primary submit-button" type="submit">
            {sent ? "Opening your email app…" : "Send enquiry"}
            <Send size={14} />
          </button>
          <small>Opens your email app with the message pre-filled.</small>
        </form>
      </div>
    </section>
  );
}
