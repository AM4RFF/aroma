import React from 'react';
import { Link } from 'wouter';
import { MapPin, Phone, Mail, Facebook } from 'lucide-react';
import logoPath from "@assets/images_1783081562551.jpg";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Brand */}
          <div className="flex flex-col gap-5 sm:col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 bg-white/10 p-2 rounded-lg w-fit">
              <img src={logoPath} alt="Aroma School Logo" className="h-10 w-auto object-contain bg-white rounded p-1" />
              <div className="flex flex-col">
                <span className="font-serif font-bold text-white text-lg leading-tight tracking-tight">AROMA</span>
                <span className="text-[10px] font-semibold text-secondary uppercase tracking-widest leading-none">English Higher Secondary School</span>
              </div>
            </Link>
            <p className="text-primary-foreground/80 text-sm leading-relaxed max-w-xs">
              Education par Excellence. A premier institution dedicated to academic brilliance, character formation, and holistic development in Chitwan, Nepal. <em>"From P.G. to P.G."</em>
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.facebook.com/aromachitwan"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="h-10 w-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary hover:text-primary transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-5 text-white border-b-2 border-secondary inline-block pb-1">Quick Links</h3>
            <ul className="flex flex-col gap-3">
              {[
                { href: '/', label: 'Home' },
                { href: '/about', label: 'About Us' },
                { href: '/academics/science', label: 'Science Stream' },
                { href: '/academics/management', label: 'Management Stream' },
                { href: '/academics/hotel-management', label: 'Hotel Management' },
                { href: '/gallery', label: 'Gallery' },
                { href: '/admissions', label: 'Admissions' },
              ].map(l => (
                <li key={l.href}>
                  <Link href={l.href} className="text-primary-foreground/80 hover:text-secondary hover:translate-x-1 inline-block transition-all text-sm">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Students */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-5 text-white border-b-2 border-secondary inline-block pb-1">Students</h3>
            <ul className="flex flex-col gap-3">
              {[
                { href: '/students/achievers', label: 'Achievers' },
                { href: '/students/alumni', label: 'Alumni' },
                { href: '/contact', label: 'Contact Us' },
              ].map(l => (
                <li key={l.href}>
                  <Link href={l.href} className="text-primary-foreground/80 hover:text-secondary hover:translate-x-1 inline-block transition-all text-sm">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-5 text-white border-b-2 border-secondary inline-block pb-1">Contact Info</h3>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                <span className="text-primary-foreground/80 text-sm">Balmandir Road, Bharatpur-10<br />Chitwan, Nepal</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                <div className="flex flex-col gap-1">
                  <a href="tel:+97756595593" className="text-primary-foreground/80 hover:text-white text-sm">056-595593 / 595993</a>
                  <a href="tel:+97756595545" className="text-primary-foreground/80 hover:text-white text-sm">056-595545 (Mgmt)</a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-secondary shrink-0" />
                <a href="mailto:aromachitwan@gmail.com" className="text-primary-foreground/80 hover:text-white text-sm">aromachitwan@gmail.com</a>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <p className="text-primary-foreground/60 text-xs sm:text-sm">
            &copy; 2020 Copyright Aroma English Higher Secondary School. Designed and Developed by Amar.
          </p>
        </div>
      </div>
    </footer>
  );
}
