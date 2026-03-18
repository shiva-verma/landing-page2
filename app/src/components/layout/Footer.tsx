import { Puzzle, Linkedin, Youtube, Instagram, Twitter, MessageCircle, Phone } from 'lucide-react';

const quickLinks = [
  { label: 'Placement Training', href: '#' },
  { label: 'Blogs', href: '#' },
  { label: 'Roadmaps', href: '#' },
  { label: 'Books', href: '#' },
  { label: 'Contact Us', href: '#' },
];

const policyLinks = [
  { label: 'Privacy Policy', href: '#' },
  { label: 'Terms & Conditions', href: '#' },
  { label: 'Shipping Policy', href: '#' },
  { label: 'Cancellations & Refunds', href: '#' },
];

const socialLinks = [
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Youtube, href: '#', label: 'YouTube' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Twitter, href: '#', label: 'X' },
  { icon: MessageCircle, href: '#', label: 'Discord' },
];

export function Footer() {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
                <Puzzle className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-lg">InterviewCafe</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Helping ambitious learners upskill themselves & shift to FAANG & top product based companies.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-9 h-9 bg-slate-800 rounded-lg flex items-center justify-center text-gray-400 hover:bg-purple-600 hover:text-white transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-gray-400 text-sm hover:text-purple-400 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h3 className="font-semibold text-white mb-4">Policies</h3>
            <ul className="space-y-3">
              {policyLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-gray-400 text-sm hover:text-purple-400 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-white mb-4">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <div className="w-9 h-9 bg-slate-800 rounded-lg flex items-center justify-center">
                  <Phone className="w-4 h-4 text-purple-400" />
                </div>
                <span className="text-gray-400 text-sm">+91-9701101993</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-9 h-9 bg-slate-800 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="w-4 h-4 text-purple-400" />
                </div>
                <span className="text-gray-400 text-sm">info@interviewcafe.io</span>
              </li>
              <li className="text-gray-400 text-sm leading-relaxed">
                Aakriti Esta, Besided Divino Villas, Tellapur, Hyderabad, Telangana - 502032
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-gray-500 text-sm">
            Copyright {new Date().getFullYear()} InterviewCafe. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
