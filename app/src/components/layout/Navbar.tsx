import { useState } from 'react';
import { Menu, Sun, Moon, Puzzle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { motion } from 'framer-motion';

interface NavbarProps {
  scrolled: boolean;
}

const navLinks = [
  { label: 'Roadmaps', href: '#' },
  { label: 'Books', href: '#' },
  { label: 'Jobs', href: '#' },
  { label: 'Contest Tracker', href: '#' },
  { label: 'Placement Training', href: '#', active: true },
];

export function Navbar({ scrolled }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-200'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
              <Puzzle className="w-5 h-5 text-white" />
            </div>
            <span className={`font-bold text-lg ${scrolled ? 'text-gray-900' : 'text-white'}`}>
              InterviewCafe
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  link.active
                    ? 'text-purple-600 bg-purple-50'
                    : scrolled
                    ? 'text-gray-600 hover:text-purple-600 hover:bg-gray-50'
                    : 'text-gray-300 hover:text-white hover:bg-white/10'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            {/* AI Mock Interview Button */}
            <a
              href="#"
              className={`hidden sm:flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg border transition-colors ${
                scrolled
                  ? 'border-purple-600 text-purple-600 hover:bg-purple-50'
                  : 'border-purple-400 text-purple-300 hover:bg-purple-500/20'
              }`}
            >
              AI Mock Interview
            </a>

            {/* Theme Toggle */}
            <button
              onClick={() => setIsDark(!isDark)}
              className={`p-2 rounded-lg transition-colors ${
                scrolled
                  ? 'text-gray-600 hover:text-purple-600 hover:bg-gray-100'
                  : 'text-gray-300 hover:text-white hover:bg-white/10'
              }`}
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Login Button */}
            <Button
              className="hidden sm:flex bg-purple-600 hover:bg-purple-700 text-white"
            >
              Login
            </Button>

            {/* Mobile Menu */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild className="lg:hidden">
                <button
                  className={`p-2 rounded-lg transition-colors ${
                    scrolled
                      ? 'text-gray-600 hover:bg-gray-100'
                      : 'text-white hover:bg-white/10'
                  }`}
                >
                  <Menu className="w-6 h-6" />
                </button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] bg-white">
                <div className="flex flex-col gap-6 mt-8">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
                      <Puzzle className="w-5 h-5 text-white" />
                    </div>
                    <span className="font-bold text-lg text-gray-900">InterviewCafe</span>
                  </div>

                  <nav className="flex flex-col gap-2">
                    {navLinks.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        onClick={() => setIsOpen(false)}
                        className={`px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                          link.active
                            ? 'text-purple-600 bg-purple-50'
                            : 'text-gray-600 hover:text-purple-600 hover:bg-gray-50'
                        }`}
                      >
                        {link.label}
                      </a>
                    ))}
                  </nav>

                  <div className="flex flex-col gap-3">
                    <a
                      href="#"
                      className="flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium rounded-lg border border-purple-600 text-purple-600 hover:bg-purple-50"
                    >
                      AI Mock Interview
                    </a>
                    <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white">
                      Login
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
