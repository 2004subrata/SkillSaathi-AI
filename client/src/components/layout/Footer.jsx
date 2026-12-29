import { Link } from 'react-router-dom';
import { GraduationCap, Mail, MapPin, Phone } from 'lucide-react';

/**
 * Site footer with contact block, quick links, and language note (DESIGN.md).
 */
const Footer = () => (
  <footer className="border-t border-border bg-primary-navy text-white">
    <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4 lg:px-8">
      {/* Brand */}
      <div className="md:col-span-2">
        <div className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-btn bg-primary-blue">
            <GraduationCap className="h-5 w-5 text-white" />
          </span>
          <span className="text-lg font-bold">
            SkillSaathi <span className="text-accent-amber">AI</span>
          </span>
        </div>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-white/70">
          AI-powered vocational career counselling for Indian students and
          families — combining skill profiles, verified course data, and
          professional counsellor support.
        </p>
      </div>

      {/* Quick links */}
      <nav aria-label="Footer quick links" className="text-sm">
        <h4 className="mb-3 font-semibold text-accent-amber">Quick Links</h4>
        <ul className="space-y-2">
          <li>
            <Link to="/" className="text-white/70 transition-colors hover:text-white">
              Home
            </Link>
          </li>
          <li>
            <Link to="/career-explorer" className="text-white/70 transition-colors hover:text-white">
              Career Explorer
            </Link>
          </li>
          <li>
            <Link to="/about" className="text-white/70 transition-colors hover:text-white">
              About Us
            </Link>
          </li>
          <li>
            <Link to="/register" className="text-white/70 transition-colors hover:text-white">
              Create Account
            </Link>
          </li>
        </ul>
      </nav>

      {/* Contact */}
      <div className="text-sm">
        <h4 className="mb-3 font-semibold text-accent-amber">Contact</h4>
        <ul className="space-y-2 text-white/70">
          <li className="flex items-center gap-2">
            <Mail className="h-4 w-4 shrink-0" />
            support@skillsaathi.ai
          </li>
          <li className="flex items-center gap-2">
            <Phone className="h-4 w-4 shrink-0" />
            +91 00000 00000
          </li>
          <li className="flex items-center gap-2">
            <MapPin className="h-4 w-4 shrink-0" />
            India
          </li>
        </ul>
      </div>
    </div>
    <div className="border-t border-white/10">
      <p className="mx-auto max-w-7xl px-4 py-4 text-xs text-white/50 sm:px-6 lg:px-8">
        © {new Date().getFullYear()} SkillSaathi AI. Available in English,
        हिंदी and বাংলা. Demo UI — mock data shown for preview only.
      </p>
    </div>
  </footer>
);

export default Footer;
