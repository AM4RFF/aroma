import React from 'react';
import { Link, useLocation } from 'wouter';
import { Menu, X } from 'lucide-react';
import logoPath from "@assets/images_1783081562551.jpg";
import { Button } from '@/components/ui/button';

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [location] = useLocation();

  const links = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About Us' },
    { href: '/programs', label: 'Programs' },
    { href: '/gallery', label: 'Gallery' },
    { href: '/admissions', label: 'Admissions' },
    { href: '/contact', label: 'Contact' },
  ];

  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80 border-b border-border shadow-sm">
      <div className="container mx-auto px-4 md:px-8 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <img src={logoPath} alt="Aroma School Logo" className="h-12 w-auto object-contain" />
          <div className="flex flex-col">
            <span className="font-serif font-bold text-primary text-xl leading-tight tracking-tight">AROMA</span>
            <span className="text-xs font-semibold text-secondary uppercase tracking-widest leading-none">English Secondary School</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <div className="flex items-center gap-6">
            {links.map((link) => (
              <Link 
                key={link.href} 
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-primary ${location === link.href ? 'text-primary border-b-2 border-secondary pb-1' : 'text-muted-foreground'}`}
              >
                {link.label}
              </Link>
            ))}
          </div>
          <Link href="/admissions">
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold rounded-full px-6">
              Apply Now
            </Button>
          </Link>
        </div>

        {/* Mobile Nav Toggle */}
        <button 
          className="md:hidden text-primary p-2" 
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Nav Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-white border-b border-border shadow-lg py-4 px-4 flex flex-col gap-4">
          {links.map((link) => (
            <Link 
              key={link.href} 
              href={link.href}
              onClick={closeMenu}
              className={`block text-lg font-medium p-2 rounded-md ${location === link.href ? 'bg-primary/5 text-primary' : 'text-muted-foreground hover:bg-muted hover:text-primary'}`}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-2">
            <Link href="/admissions" onClick={closeMenu}>
              <Button className="w-full bg-primary text-primary-foreground font-semibold rounded-full">
                Apply Now
              </Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
