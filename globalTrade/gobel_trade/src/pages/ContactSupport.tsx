import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock, MessageSquare, Send, CheckCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const contactMethods = [
  {
    icon: Mail,
    title: "Email Support",
    detail: "support@globaltrade.com",
    sub: "We reply within 24 hours",
    href: "mailto:support@globaltrade.com",
  },
  {
    icon: Phone,
    title: "Phone Support",
    detail: "+91 98765 43210",
    sub: "Mon–Fri, 9 AM – 6 PM IST",
    href: "tel:+919876543210",
  },
  {
    icon: MapPin,
    title: "Office Address",
    detail: "123 Exhibition Road, Tech District",
    sub: "New Delhi, India 110001",
    href: "https://maps.google.com",
  },
  {
    icon: Clock,
    title: "Support Hours",
    detail: "Mon–Fri: 9 AM – 6 PM",
    sub: "Sat: 10 AM – 2 PM IST",
    href: null,
  },
];

const topics = [
  "Event Information",
  "Visitor Pass Registration",
  "Exhibitor Stall Request",
  "Organizer Account",
  "Technical Issue",
  "Billing & Payments",
  "Other",
];

const ContactSupport = () => {
  const [form, setForm] = useState({ name: "", email: "", topic: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <div className="page-shell">
      <Navbar />

      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-950 via-slate-900 to-secondary py-20 text-white">
        <div className="container px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto max-w-2xl text-center"
          >
            <p className="mb-3 inline-flex rounded-full bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em]">
              Support
            </p>
            <h1 className="mb-4 text-5xl font-semibold">Contact Support</h1>
            <p className="text-slate-300">
              Get in touch with our team. We're here to help with events, stalls, passes, and everything in between.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="container px-4 py-16 sm:px-6">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {contactMethods.map((method, i) => {
            const content = (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                className="section-card p-6 text-center transition-shadow hover:shadow-md"
              >
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary/12 text-secondary">
                  <method.icon className="h-5 w-5" />
                </div>
                <p className="font-semibold text-slate-950">{method.title}</p>
                <p className="mt-1 text-sm text-slate-700">{method.detail}</p>
                <p className="mt-1 text-xs text-muted-foreground">{method.sub}</p>
              </motion.div>
            );
            return method.href ? (
              <a key={method.title} href={method.href} target={method.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                {content}
              </a>
            ) : (
              <div key={method.title}>{content}</div>
            );
          })}
        </div>
      </section>

      {/* Contact Form */}
      <section className="container px-4 pb-20 sm:px-6">
        <div className="mx-auto max-w-3xl">
          <div className="section-card overflow-hidden">
            <div className="grid lg:grid-cols-[1fr_1.6fr]">
              {/* Left panel */}
              <div className="bg-gradient-to-br from-slate-950 to-slate-800 p-8 text-white lg:p-10">
                <MessageSquare className="mb-5 h-8 w-8 text-secondary" />
                <h2 className="mb-3 text-2xl font-semibold">Send us a message</h2>
                <p className="text-sm leading-relaxed text-slate-300">
                  Fill out the form and our support team will get back to you within one business day.
                </p>
                <div className="mt-8 space-y-4 text-sm text-slate-400">
                  <p>📌 For urgent issues, please call us directly.</p>
                  <p>📧 You'll receive a confirmation email when your message is received.</p>
                  <p>⏱ Average response time: under 24 hours.</p>
                </div>
              </div>

              {/* Right panel — form */}
              <div className="p-8 lg:p-10">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex h-full flex-col items-center justify-center gap-4 text-center"
                  >
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-success/12 text-success">
                      <CheckCircle className="h-8 w-8" />
                    </div>
                    <h3 className="text-xl font-semibold text-slate-950">Message Sent!</h3>
                    <p className="text-sm text-muted-foreground">
                      Thank you, <span className="font-medium text-slate-950">{form.name}</span>. We'll get back to you at{" "}
                      <span className="font-medium text-slate-950">{form.email}</span> within 24 hours.
                    </p>
                    <button
                      onClick={() => { setSubmitted(false); setForm({ name: "", email: "", topic: "", message: "" }); }}
                      className="button-secondary mt-2"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label className="mb-2 block text-sm font-semibold">Full Name</label>
                        <input
                          type="text"
                          placeholder="Your name"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          className="input-modern"
                          required
                        />
                      </div>
                      <div>
                        <label className="mb-2 block text-sm font-semibold">Email Address</label>
                        <input
                          type="email"
                          placeholder="you@example.com"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          className="input-modern"
                          required
                        />
                      </div>
                    </div>
                    <div>
                      <label className="mb-2 block text-sm font-semibold">Topic</label>
                      <select
                        value={form.topic}
                        onChange={(e) => setForm({ ...form, topic: e.target.value })}
                        className="select-modern"
                        required
                      >
                        <option value="">Select a topic...</option>
                        {topics.map((t) => <option key={t} value={t}>{t}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="mb-2 block text-sm font-semibold">Message</label>
                      <textarea
                        placeholder="Describe your issue or question in detail..."
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        rows={5}
                        className="textarea-modern resize-none"
                        required
                      />
                    </div>
                    <button type="submit" disabled={submitting} className="button-primary w-full">
                      <Send className="h-4 w-4" />
                      {submitting ? "Sending..." : "Send Message"}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ContactSupport;
