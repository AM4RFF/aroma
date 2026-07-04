import React from 'react';
import { Link, useLocation } from 'wouter';
import { Menu, X, ChevronDown } from 'lucide-react';
import logoPath from "@assets/images_1783081562551.jpg";
import { Button } from '@/components/ui/button';

const aboutLinks = [
  { href: '/about', label: 'About Aroma' },
  { href: '/about#why-aroma', label: 'Why Aroma?' },
  { href: '/about#vision-mission', label: 'Vision & Mission' },
  { href: '/about#chairman', label: "Chairman's Message" },
  { href: '/about#principal', label: "Principal's Message" },
  { href: '/about#faculty', label: 'Faculties & Staff' },
];

const academicsLinks = [
  { href: '/academics/science', label: 'Science Stream' },
  { href: '/academics/management', label: 'Management Stream' },
  { href: '/academics/hotel-management', label: 'Hotel Management' },
];

const studentsLinks = [
  { href: '/students/achievers', label: 'Achievers' },
  { href: '/students/alumni', label: 'Alumni' },
];

function DropdownMenu({
  label,
  links,
  currentPath,
}: {
  label: string;
  links: { href: string; label: string }[];
  currentPath: string;
}) {
  const [open, setOpen] = React.useState(false);
  const closeTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const ref = React.useRef<HTMLDivElement>(null);

  const isActive = links.some(
    (l) =>
      currentPath === l.href.split('#')[0] ||
      (l.href.split('#')[0] !== '/' && currentPath.startsWith(l.href.split('#')[0]))
  );

  // Cancel any pending close when entering the menu area
  const handleEnter = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(true);
  };

  // Delay close so the cursor has time to move from the button into the panel
  const handleLeave = () => {
    closeTimer.current = setTimeout(() => setOpen(false), 180);
  };

  // Clean up timer on unmount
  React.useEffect(() => () => { if (closeTimer.current) clearTimeout(closeTimer.current); }, []);

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <button
        className={`flex items-center gap-1 text-sm font-medium transition-colors hover:text-primary whitespace-nowrap ${
          isActive
            ? 'text-primary border-b-2 border-secondary pb-1'
            : 'text-muted-foreground'
        }`}
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="true"
        aria-expanded={open}
      >
        {label}
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div
          className="absolute top-full left-0 mt-1.5 w-56 bg-white rounded-xl shadow-2xl border border-border py-1.5 z-50"
          style={{ animation: 'fadeSlideDown 0.15s ease' }}
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block px-4 py-2.5 text-sm text-muted-foreground hover:bg-primary/5 hover:text-primary transition-colors first:rounded-t-xl last:rounded-b-xl"
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [location] = useLocation();
  const [scrolled, setScrolled] = React.useState(false);
  const [openMobile, setOpenMobile] = React.useState<string | null>(null);

  React.useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  // Close mobile menu on route change
  React.useEffect(() => {
    setIsOpen(false);
    setOpenMobile(null);
  }, [location]);

  const closeMenu = () => {
    setIsOpen(false);
    setOpenMobile(null);
  };

  const MobileGroup = ({
    label,
    links,
  }: {
    label: string;
    links: { href: string; label: string }[];
  }) => (
    <div>
      <button
        className="w-full text-left flex items-center justify-between text-base font-medium px-2 py-2.5 rounded-md text-muted-foreground hover:bg-muted hover:text-primary transition-colors"
        onClick={() => setOpenMobile(openMobile === label ? null : label)}
      >
        {label}
        <ChevronDown
          className={`h-4 w-4 transition-transform ${openMobile === label ? 'rotate-180' : ''}`}
        />
      </button>
      {openMobile === label && (
        <div className="ml-3 mt-0.5 flex flex-col gap-0.5 border-l-2 border-secondary/30 pl-3">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="block text-sm font-medium px-2 py-2 rounded-md text-muted-foreground hover:bg-primary/5 hover:text-primary transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Inline animation keyframe — tiny, no extra dep */}
      <style>{`
        @keyframes fadeSlideDown {
          from { opacity: 0; transform: translateY(-6px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <nav
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? 'bg-white shadow-md'
            : 'bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80 border-b border-border shadow-sm'
        }`}
      >
        {/* Top info bar — visible on md+ */}
        <div className="hidden md:flex bg-primary/5 border-b border-border/50 px-4 md:px-8 py-1.5 text-xs text-muted-foreground justify-between items-center">
          <span>📍 Balmandir Road, Bharatpur-10, Chitwan</span>
          <div className="flex gap-6">
            <a href="tel:+97756595593" className="hover:text-primary transition-colors">
              📞 056-595593 / 595993
            </a>
            <a href="mailto:aromachitwan@gmail.com" className="hover:text-primary transition-colors">
              ✉ aromachitwan@gmail.com
            </a>
          </div>
        </div>

        <div className="container mx-auto px-4 md:px-8 h-16 md:h-20 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 md:gap-3 shrink-0">
            <img
              src={logoPath}
              alt="Aroma School Logo"
              className="h-10 md:h-12 w-auto object-contain"
            />
            <div className="flex flex-col">
              <span className="font-serif font-bold text-primary text-lg md:text-xl leading-tight tracking-tight">
                AROMA
              </span>
              <span className="text-[9px] md:text-[10px] font-semibold text-secondary uppercase tracking-widest leading-none">
                English Higher Secondary School
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-8">
            <Link
              href="/"
              className={`text-sm font-medium transition-colors hover:text-primary whitespace-nowrap ${
                location === '/'
                  ? 'text-primary border-b-2 border-secondary pb-1'
                  : 'text-muted-foreground'
              }`}
            >
              Home
            </Link>

            <DropdownMenu label="About Us" links={aboutLinks} currentPath={location} />
            <DropdownMenu label="Academics" links={academicsLinks} currentPath={location} />

            <Link
              href="/gallery"
              className={`text-sm font-medium transition-colors hover:text-primary whitespace-nowrap ${
                location === '/gallery'
                  ? 'text-primary border-b-2 border-secondary pb-1'
                  : 'text-muted-foreground'
              }`}
            >
              Gallery
            </Link>

            <DropdownMenu label="Students" links={studentsLinks} currentPath={location} />

            <Link
              href="/contact"
              className={`text-sm font-medium transition-colors hover:text-primary whitespace-nowrap ${
                location === '/contact'
                  ? 'text-primary border-b-2 border-secondary pb-1'
                  : 'text-muted-foreground'
              }`}
            >
              Contact
            </Link>

            <Link href="/admissions">
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold rounded-full px-5 h-9 text-sm">
                Apply Now
              </Button>
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="lg:hidden text-primary p-2 -mr-1"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile drawer */}
        {isOpen && (
          <div className="lg:hidden absolute top-full left-0 w-full bg-white border-b border-border shadow-xl py-4 px-4 flex flex-col gap-1 max-h-[80vh] overflow-y-auto z-40">
            <Link
              href="/"
              onClick={closeMenu}
              className={`block text-base font-medium px-2 py-2.5 rounded-md transition-colors ${
                location === '/' ? 'bg-primary/5 text-primary' : 'text-muted-foreground hover:bg-muted hover:text-primary'
              }`}
            >
              Home
            </Link>

            <MobileGroup label="About Us" links={aboutLinks} />
            <MobileGroup label="Academics" links={academicsLinks} />

            <Link
              href="/gallery"
              onClick={closeMenu}
              className={`block text-base font-medium px-2 py-2.5 rounded-md transition-colors ${
                location === '/gallery' ? 'bg-primary/5 text-primary' : 'text-muted-foreground hover:bg-muted hover:text-primary'
              }`}
            >
              Gallery
            </Link>

            <MobileGroup label="Students" links={studentsLinks} />

            <Link
              href="/contact"
              onClick={closeMenu}
              className={`block text-base font-medium px-2 py-2.5 rounded-md transition-colors ${
                location === '/contact' ? 'bg-primary/5 text-primary' : 'text-muted-foreground hover:bg-muted hover:text-primary'
              }`}
            >
              Contact
            </Link>

            <div className="pt-2 pb-1">
              <Link href="/admissions" onClick={closeMenu}>
                <Button className="w-full bg-primary text-primary-foreground font-semibold rounded-full">
                  Apply Now
                </Button>
              </Link>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
