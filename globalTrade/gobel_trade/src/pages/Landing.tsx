import { motion } from "framer-motion";
import { ArrowRight, CalendarDays, QrCode, MapPin, LayoutGrid, Ticket, Store, TrendingUp, Utensils, Building, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useEvents } from "@/hooks/useApi";
import type { Event } from "@/lib/types";

const Landing = () => {
  const { data: eventsResponse, loading } = useEvents();
  const events: Event[] = eventsResponse?.results || [];

  const totalVisitors = events.reduce((sum, event) => sum + event.visitorsRegistered, 0);
  const totalExhibitors = events.reduce((sum, event) => sum + event.exhibitorsConfirmed, 0);
  const activeCities = new Set(events.map((event) => event.city)).size;

  return (
    <div className="page-shell">
      <Navbar />

      <section className="px-4 pb-16 pt-16 sm:px-6 lg:pt-24 lg:pb-20">
        <div className="container">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="mb-6 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl lg:text-[56px] lg:leading-[1.1]">
              Modern trade event operations with a cleaner, sharper command center.
            </h1>
            <p className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Launch events, onboard exhibitors, and issue visitor passes from one professional interface designed around clarity, speed, and trust.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link to="/visitor" className="button-primary">
                Get Visitor Pass
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/events" className="button-secondary bg-white text-slate-900 border border-slate-200">
                Browse Events
              </Link>
            </div>
          </div>

          <div className="mx-auto mt-20 grid max-w-5xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Active Events", value: loading ? "-" : events.length, icon: CalendarDays, live: true },
              { label: "Cities Covered", value: loading ? "-" : activeCities, icon: MapPin, live: true },
              { label: "Exhibitors Confirmed", value: loading ? "-" : totalExhibitors, icon: Store, live: false },
              { label: "Passes Generated", value: loading ? "-" : totalVisitors.toLocaleString(), icon: Ticket, live: false },
            ].map((stat, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="section-card p-6">
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary/10 text-secondary">
                    <stat.icon className="h-5 w-5" />
                  </div>
                  {stat.live && <span className="rounded-full bg-red-100 px-2 py-0.5 text-[10px] font-bold tracking-wider text-red-600 flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-red-600"></span>LIVE</span>}
                </div>
                <p className="text-2xl font-bold text-slate-950">{stat.value}</p>
                <p className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">World-Class Event Experience</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">Discover the premium facilities and well-managed services we provide to ensure a seamless exhibition experience for everyone.</p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="section-card flex flex-col justify-center p-10 bg-secondary/5 border-none">
              <h3 className="mb-4 text-2xl font-bold text-slate-950">About The Global Trade Exhibition</h3>
              <p className="mb-6 text-slate-600 leading-relaxed">
                Our platform brings together the world's most innovative companies and industry leaders. We focus on providing a highly organized, secure, and technologically advanced environment for networking and business growth.
              </p>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 text-slate-700 font-medium">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-sm text-secondary"><ShieldCheck className="h-4 w-4" /></div>
                  Well-Managed & Secure Environment
                </li>
                <li className="flex items-center gap-3 text-slate-700 font-medium">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-sm text-secondary"><Building className="h-4 w-4" /></div>
                  Premium Venue Facilities
                </li>
                <li className="flex items-center gap-3 text-slate-700 font-medium">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-sm text-secondary"><Utensils className="h-4 w-4" /></div>
                  Exclusive Food & Beverage Passes
                </li>
              </ul>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="section-card p-6 flex flex-col">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <h4 className="mb-2 text-lg font-bold text-slate-950">Expert Management</h4>
                <p className="text-sm text-slate-500 leading-relaxed">Dedicated on-ground teams ensuring smooth operations and rapid assistance throughout the event.</p>
              </div>
              <div className="section-card p-6 flex flex-col">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-green-600">
                  <Building className="h-6 w-6" />
                </div>
                <h4 className="mb-2 text-lg font-bold text-slate-950">Premium Facilities</h4>
                <p className="text-sm text-slate-500 leading-relaxed">State-of-the-art conference halls, VIP lounges, and high-speed Wi-Fi across the venue.</p>
              </div>
              <div className="section-card sm:col-span-2 p-6 flex flex-col sm:flex-row items-center gap-6">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-orange-50 text-orange-600">
                  <Utensils className="h-8 w-8" />
                </div>
                <div>
                  <h4 className="mb-2 text-lg font-bold text-slate-950">Gourmet Food Passes</h4>
                  <p className="text-sm text-slate-500 leading-relaxed">Skip the lines with our digital food passes. Enjoy curated meals and refreshments from top-tier catering services.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
            {[
              { title: "Smart Stall Booking", description: "Interactive floor plans allow exhibitors to seamlessly select and reserve their optimal stall locations in real-time.", icon: LayoutGrid },
              { title: "Visitor Management", description: "Automated ticketing, swift QR code check-ins, and secure credentialing for attendees, VIPs, and staff.", icon: QrCode },
              { title: "Real-time Analytics", description: "Comprehensive dashboard offering instant insights into foot traffic, registration metrics, and revenue generation.", icon: TrendingUp }
            ].map((feature, i) => (
              <div key={i} className="flex flex-col">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-secondary/10 text-secondary">
                  <feature.icon className="h-5 w-5" />
                </div>
                <h3 className="mb-3 text-lg font-bold text-slate-950">{feature.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Landing;
