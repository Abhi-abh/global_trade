import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FileText, Shield, Users, Globe, AlertCircle, Scale } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const sections = [
  {
    icon: FileText,
    title: "Acceptance of Terms",
    content: `By accessing or using the GlobalTrade platform, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using or accessing this platform. These terms apply to all users of the platform, including visitors, exhibitors, and organizers.`,
  },
  {
    icon: Users,
    title: "User Accounts & Roles",
    content: `GlobalTrade offers role-based access across three user types: Visitors, Exhibitors, and Organizers. Visitors may browse events and register for passes. Exhibitors may submit stall requests for approved events. Organizers may create and manage events after account verification. You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account.`,
  },
  {
    icon: Globe,
    title: "Use of the Platform",
    content: `You agree to use GlobalTrade solely for lawful purposes and in a manner that does not infringe the rights of, restrict, or inhibit anyone else's use and enjoyment of the platform. Prohibited usage includes but is not limited to: transmitting any unlawful, threatening, abusive, libellous, or defamatory content; attempting to gain unauthorised access to any portion of the platform; and using automated tools to scrape or harvest data.`,
  },
  {
    icon: Shield,
    title: "Intellectual Property",
    content: `All content on the GlobalTrade platform—including but not limited to text, graphics, logos, icons, and software—is the property of GlobalTrade or its content suppliers and is protected by applicable intellectual property laws. You may not reproduce, duplicate, copy, sell, or exploit any portion of the platform without express written permission from GlobalTrade.`,
  },
  {
    icon: AlertCircle,
    title: "Limitation of Liability",
    content: `GlobalTrade shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your access to or use of (or inability to access or use) the platform; any third-party conduct on the platform; or any unauthorised access, use, or alteration of your transmissions or content. Our total liability to you for any claim arising out of or relating to these terms or the platform shall not exceed the amount you paid to us in the twelve months preceding the claim.`,
  },
  {
    icon: Scale,
    title: "Governing Law & Disputes",
    content: `These Terms of Service shall be governed by and construed in accordance with the laws of India, without regard to its conflict of law provisions. Any disputes arising out of or in connection with these terms shall be subject to the exclusive jurisdiction of the courts located in New Delhi, India. You agree to resolve disputes through binding arbitration before resorting to litigation, except for matters involving intellectual property rights.`,
  },
];

const TermsOfService = () => (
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
          <h1 className="mb-4 text-5xl font-semibold">Terms of Service</h1>
          <p className="text-slate-300">Last updated: March 19, 2026</p>
        </motion.div>
      </div>
    </section>

    {/* Intro */}
    <section className="container px-4 py-16 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <div className="section-card mb-8 border-l-4 border-secondary p-6">
          <p className="text-sm leading-relaxed text-muted-foreground">
            Please read these Terms of Service carefully before using the GlobalTrade platform. These terms constitute a legally binding agreement between you and GlobalTrade. By using the platform you confirm that you have read, understood, and agree to be bound by these terms.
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
          Questions about our Terms?{" "}
          <Link to="/contact" className="font-medium text-secondary hover:underline">
            Contact our support team →
          </Link>
        </div>
      </div>
    </section>

    <Footer />
  </div>
);

export default TermsOfService;
