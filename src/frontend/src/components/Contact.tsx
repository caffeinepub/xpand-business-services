import {
  CheckCircle,
  Clock,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { useSubmitContactForm } from "../hooks/useQueries";

const services = [
  "Business Setup",
  "Free Zone Licensing",
  "Mainland Company Formation",
  "PRO Services",
  "Visa & Immigration",
  "Bank Account Opening",
  "Other / General Inquiry",
];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const mutation = useSubmitContactForm();

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await mutation.mutateAsync(form);
      setSubmitted(true);
    } catch (_) {
      // error handled via mutation.isError
    }
  };

  return (
    <section id="contact" className="py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-overline">Get In Touch</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mt-4 mb-5">
            Start Your Dubai Business Journey Today
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Speak with a specialist. First consultation is completely free — no
            obligations, just expert advice.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Form — 3 cols */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-3"
          >
            <div className="card-surface rounded-3xl p-8">
              {submitted ? (
                <div
                  className="flex flex-col items-center justify-center py-16 text-center space-y-4"
                  data-ocid="contact.success_state"
                >
                  <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center">
                    <CheckCircle size={32} className="text-gold" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-foreground">
                    Message Received!
                  </h3>
                  <p className="text-muted-foreground max-w-xs">
                    Thank you for reaching out. A member of our team will
                    contact you within 24 hours.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-5"
                  data-ocid="contact.panel"
                >
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label
                        htmlFor="contact-name"
                        className="text-muted-foreground text-sm font-medium"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="Your full name"
                        className="w-full bg-white/5 border border-border rounded-xl px-4 py-3 text-foreground placeholder-muted-foreground text-sm focus:border-gold/70 focus:ring-2 focus:ring-gold/15 focus:outline-none transition-all input-gold"
                        data-ocid="contact.input"
                      />
                    </div>
                    <div className="space-y-2">
                      <label
                        htmlFor="contact-phone"
                        className="text-muted-foreground text-sm font-medium"
                      >
                        WhatsApp / Phone *
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        required
                        placeholder="+971 50 000 0000"
                        className="w-full bg-white/5 border border-border rounded-xl px-4 py-3 text-foreground placeholder-muted-foreground text-sm focus:border-gold/70 focus:ring-2 focus:ring-gold/15 focus:outline-none transition-all input-gold"
                        data-ocid="contact.input"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="contact-email"
                      className="text-muted-foreground text-sm font-medium"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="your@email.com"
                      className="w-full bg-white/5 border border-border rounded-xl px-4 py-3 text-foreground placeholder-muted-foreground text-sm focus:border-gold/70 focus:ring-2 focus:ring-gold/15 focus:outline-none transition-all input-gold"
                      data-ocid="contact.input"
                    />
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="contact-service"
                      className="text-muted-foreground text-sm font-medium"
                    >
                      Service Required
                    </label>
                    <select
                      id="contact-service"
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      className="w-full bg-[oklch(0.14_0.022_240)] border border-border rounded-xl px-4 py-3 text-foreground text-sm focus:border-gold/70 focus:ring-2 focus:ring-gold/15 focus:outline-none transition-all appearance-none"
                      data-ocid="contact.select"
                    >
                      <option value="">Select a service…</option>
                      {services.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="contact-message"
                      className="text-muted-foreground text-sm font-medium"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Tell us about your business idea or any specific requirements…"
                      className="w-full bg-white/5 border border-border rounded-xl px-4 py-3 text-foreground placeholder-muted-foreground text-sm focus:border-gold/70 focus:ring-2 focus:ring-gold/15 focus:outline-none transition-all resize-none input-gold"
                      data-ocid="contact.textarea"
                    />
                  </div>

                  {mutation.isError && (
                    <p
                      className="text-red-400 text-sm"
                      data-ocid="contact.error_state"
                    >
                      Something went wrong. Please try again or call us
                      directly.
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={mutation.isPending}
                    className="btn-gold w-full py-4 rounded-2xl text-base font-semibold flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                    data-ocid="contact.submit_button"
                  >
                    {mutation.isPending ? (
                      <>
                        <Loader2 size={18} className="animate-spin" />
                        Sending…
                      </>
                    ) : (
                      <>
                        <Send size={18} />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>

          {/* Contact info — 2 cols */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-2 space-y-5"
          >
            {[
              {
                icon: Phone,
                label: "Phone / WhatsApp",
                value: "+971 4 346 6011",
                href: "tel:+97143466011",
              },
              {
                icon: Mail,
                label: "Email Us",
                value: "info@xpanduae.com",
                href: "mailto:info@xpanduae.com",
              },
              {
                icon: MapPin,
                label: "Office Address",
                value: "Single Business Tower, Office 601–602, Dubai, UAE",
                href: "https://maps.google.com/?q=Single+Business+Tower+Dubai",
              },
              {
                icon: Clock,
                label: "Business Hours",
                value: "Monday – Saturday: 9 AM – 6 PM",
                href: null,
              },
            ].map((item) => (
              <div
                key={item.label}
                className="card-surface rounded-2xl p-5 flex items-start gap-4 group card-hover"
              >
                <div className="w-11 h-11 rounded-xl bg-gold/10 flex items-center justify-center flex-shrink-0 group-hover:bg-gold/20 transition-colors">
                  <item.icon size={20} className="text-gold" />
                </div>
                <div>
                  <div className="text-muted-foreground text-xs font-medium uppercase tracking-wider mb-1">
                    {item.label}
                  </div>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="text-foreground text-sm font-medium hover:text-gold transition-colors"
                      target={
                        item.href.startsWith("http") ? "_blank" : undefined
                      }
                      rel="noreferrer"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <div className="text-foreground text-sm font-medium">
                      {item.value}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {/* Trust note */}
            <div className="card-surface rounded-2xl p-5 border-l-4 border-l-gold">
              <p className="text-muted-foreground text-sm leading-relaxed">
                🔒 Your information is 100% confidential and will never be
                shared with third parties.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
