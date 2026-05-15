import { Link } from "react-router-dom";
import { Mail, Phone, Building } from "lucide-react";

const Footer = () => {
  return (
    <footer className="mt-12 bg-white px-4 py-12 border-t border-border/60 sm:px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link to="/" className="mb-4 inline-block">
              <span className="text-xl font-bold tracking-tight text-slate-950">
                Global<span className="text-secondary">Trade</span>
              </span>
            </Link>
            <p className="max-w-sm text-xs leading-relaxed text-slate-500">
              The leading exhibition management platform trusted by organizers worldwide to deliver flawless event experiences.
            </p>
          </div>
          
          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-slate-900">Quick Links</h3>
            <ul className="space-y-3 text-xs font-semibold text-slate-500">
              <li><Link to="/about" className="transition-colors hover:text-slate-900">About</Link></li>
              <li><Link to="/careers" className="transition-colors hover:text-slate-900">Careers</Link></li>
              <li><Link to="/support" className="transition-colors hover:text-slate-900">Support</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-slate-900">Resources</h3>
            <ul className="space-y-3 text-xs font-semibold text-slate-500">
              <li><Link to="/privacy" className="transition-colors hover:text-slate-900 hover:underline">Privacy Policy</Link></li>
              <li><Link to="/terms" className="transition-colors hover:text-slate-900 hover:underline">Terms of Service</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-1">
            <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-slate-900">Contact Us</h3>
            <ul className="space-y-3 text-xs font-semibold text-slate-500">
              <li className="flex items-center gap-2">
                <Phone className="h-3 w-3 text-slate-500" />
                <span>+1 (800) 555-0199</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-3 w-3 text-slate-500" />
                <a href="mailto:hello@globaltrade.io" className="hover:underline">hello@globaltrade.io</a>
              </li>
              <li className="flex items-start gap-2">
                <Building className="mt-0.5 h-3 w-3 text-slate-500" />
                <span>100 Innovation Way, Suite 400<br/>San Francisco, CA 94105</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="mt-16 text-center">
          <p className="text-[11px] font-semibold text-secondary">
            &copy; 2024 GlobalTrade Exhibition Management. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
