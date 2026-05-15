import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Eye, Lock, Database, Share2, UserCheck, Mail } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const sections = [
  {
    icon: Database,
    title: "Information We Collect",
    content: `We collect information you provide directly when registering for visitor passes, submitting stall requests, or creating organizer accounts. This includes: name, email address, phone number, company name, and event preferences. We also automatically collect usage data such as IP address, browser type, pages visited, and time spent on our platform through cookies and similar tracking technologies.`,
  },
  {
    icon: Eye,
    title: "How We Use Your Information",
    content: `Your information is used to process event registrations and stall requests; send confirmation emails and important updates; personalise your experience on the platform; improve our services and develop new features; communicate about events that may be relevant to your interests; and comply with legal obligations. We do not use your information for unsolicited marketing without your explicit consent.`,
  },
  {
    icon: Share2,
    title: "Information Sharing & Disclosure",
    content: `We do not sell, trade, or rent your personal information to third parties. We may share your information with event organisers for the specific events you register for or exhibit at; service providers who assist in platform operations under strict data processing agreements; and law enforcement or government authorities when required by law. All third parties are contractually obligated to keep your information confidential.`,
  },
  {
    icon: Lock,
    title: "Data Security",
    content: `We employ industry-standard security measures to protect your personal data from unauthorised access, alteration, disclosure, or destruction. These include encrypted data transmission (SSL/TLS), hashed password storage, access controls and audit logs, and regular security assessments. While we strive to protect your information, no method of transmission over the Internet is 100% secure.`,
  },
  {
    icon: UserCheck,
    title: "Your Rights",
    content: `You have the right to: access the personal data we hold about you; correct any inaccurate or incomplete data; request deletion of your account and associated data; withdraw consent for data processing at any time; and receive a copy of your data in a portable format. To exercise any of these rights, please contact our support team. We will respond to verifiable requests within 30 days.`,
  },
  {
    icon: Mail,
    title: "Cookies & Communications",
    content: `We use cookies to maintain your session, remember your preferences, and analyse platform usage. You can control cookie settings through your browser, although disabling certain cookies may affect functionality. By registering on the platform, you agree to receive transactional emails related to your activity. You may opt out of promotional communications at any time using the unsubscribe link in any email.`,
  },
];

const PrivacyPolicy = () => (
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
            Legal
          </p>
          <h1 className="mb-4 text-5xl font-semibold">Privacy Policy</h1>
          <p className="text-slate-300">Last updated: March 19, 2026</p>
        </motion.div>
      </div>
    </section>

    {/* Intro */}
    <section className="container px-4 py-16 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <div className="section-card mb-8 border-l-4 border-secondary p-6">
          <p className="text-sm leading-relaxed text-muted-foreground">
            GlobalTrade is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our platform. We encourage you to read this policy carefully. If you disagree with any of these terms, please discontinue use of the platform.
          </p>
        </div>

        <div className="space-y-6">
          {sections.map((section, i) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              className="section-card p-6 lg:p-8"
            >
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary/12 text-secondary">
                  <section.icon className="h-5 w-5" />
                </div>
                <h2 className="text-lg font-semibold text-slate-950">{section.title}</h2>
              </div>
              <p className="text-sm leading-7 text-muted-foreground">{section.content}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 text-center text-sm text-muted-foreground">
          Questions about your data?{" "}
          <Link to="/contact" className="font-medium text-secondary hover:underline">
            Reach out to our privacy team →
          </Link>
        </div>
      </div>
    </section>

    <Footer />
  </div>
);

export default PrivacyPolicy;
