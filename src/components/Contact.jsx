import { useState } from "react";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";
import { siteConfig } from "../data/siteConfig";
import SectionHeading from "./SectionHeading";

const emptyForm = { name: "", email: "", subject: "", message: "" };

// Checks the form and returns an object of error messages (empty object = valid).
function validate(values) {
  const errors = {};
  if (values.name.trim().length < 2) errors.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = "Please enter a valid email address.";
  if (values.subject.trim().length < 3) errors.subject = "Please add a short subject.";
  if (values.message.trim().length < 10) errors.message = "Your message should be at least 10 characters.";
  return errors;
}

export default function Contact() {
  const [values, setValues] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  // status: "idle" | "sending" | "success" | "error"
  const [status, setStatus] = useState("idle");

  const handleChange = (event) => {
    setValues({ ...values, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const foundErrors = validate(values);
    setErrors(foundErrors);
    if (Object.keys(foundErrors).length > 0) return; // stop if something is invalid

    // Option 1: no form service set up yet -> open the visitor's email app with the message filled in.
    if (!siteConfig.formEndpoint) {
      const body = `${values.message}\n\nFrom: ${values.name} (${values.email})`;
      window.location.href = `mailto:${siteConfig.email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(body)}`;
      setStatus("success");
      setValues(emptyForm);
      return;
    }

    // Option 2: send the form to a form service such as Formspree.
    setStatus("sending");
    try {
      const response = await fetch(siteConfig.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(values),
      });
      if (!response.ok) throw new Error("Request failed");
      setStatus("success");
      setValues(emptyForm);
    } catch (error) {
      setStatus("error");
    }
  };

  const fieldClass = (name) =>
    `w-full rounded-xl border bg-white/5 px-4 py-3 text-slate-100 placeholder-slate-500 transition focus:border-accent-sky focus:outline-none ${
      errors[name] ? "border-red-400/70" : "border-white/10"
    }`;

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <SectionHeading
        id="contact-title"
        title="Get in touch"
        subtitle="Have a project, an internship or a question? Send me a message."
      />

      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <form onSubmit={handleSubmit} noValidate className="glass space-y-5 p-6 sm:p-8">
          {[
            { name: "name", label: "Name", type: "text", autoComplete: "name" },
            { name: "email", label: "Email", type: "email", autoComplete: "email" },
            { name: "subject", label: "Subject", type: "text", autoComplete: "off" },
          ].map((field) => (
            <div key={field.name}>
              <label htmlFor={field.name} className="mb-1.5 block text-sm font-medium text-slate-200">
                {field.label}
              </label>
              <input
                id={field.name}
                name={field.name}
                type={field.type}
                autoComplete={field.autoComplete}
                value={values[field.name]}
                onChange={handleChange}
                aria-invalid={Boolean(errors[field.name])}
                className={fieldClass(field.name)}
              />
              {errors[field.name] && <p className="mt-1.5 text-sm text-red-300">{errors[field.name]}</p>}
            </div>
          ))}

          <div>
            <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-slate-200">Message</label>
            <textarea
              id="message"
              name="message"
              rows={5}
              value={values.message}
              onChange={handleChange}
              aria-invalid={Boolean(errors.message)}
              className={fieldClass("message")}
            />
            {errors.message && <p className="mt-1.5 text-sm text-red-300">{errors.message}</p>}
          </div>

          <button type="submit" disabled={status === "sending"} className="btn-primary w-full disabled:opacity-60 sm:w-auto">
            {status === "sending" ? "Sending..." : "Send Message"}
          </button>

          {/* aria-live makes screen readers announce the result */}
          <div aria-live="polite">
            {status === "success" && (
              <p className="rounded-xl border border-emerald-400/30 bg-emerald-400/10 p-4 text-sm text-emerald-200">
                {siteConfig.formEndpoint
                  ? "Thanks! Your message was sent. I'll reply as soon as I can."
                  : "Your email app should now open with your message ready to send. If it didn't, email me directly at the address on this page."}
              </p>
            )}
            {status === "error" && (
              <p className="rounded-xl border border-red-400/30 bg-red-400/10 p-4 text-sm text-red-200">
                Something went wrong and your message was not sent. Please try again, or email me directly.
              </p>
            )}
          </div>
        </form>

        <div className="space-y-4">
          <ContactLink icon={FaEnvelope} label="Email" text={siteConfig.email} href={`mailto:${siteConfig.email}`} />
          <ContactLink icon={FaLinkedin} label="LinkedIn" text="rohankumar005" href={siteConfig.linkedin} external />
          <ContactLink icon={FaGithub} label="GitHub" text={siteConfig.githubUsername} href={siteConfig.github} external />
        </div>
      </div>
    </section>
  );
}

function ContactLink({ icon: Icon, label, text, href, external }) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className="glass flex items-center gap-4 p-5 transition hover:-translate-y-0.5 hover:border-accent-sky/40"
    >
      <Icon className="text-2xl text-accent-sky" aria-hidden="true" />
      <span className="min-w-0">
        <span className="block text-sm text-slate-500">{label}</span>
        <span className="block truncate text-slate-100">{text}</span>
      </span>
    </a>
  );
}
