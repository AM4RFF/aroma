import React from 'react';
import { Link } from 'wouter';
import { MapPin, Phone, Mail, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import logoPath from "@assets/images_1783081562551.jpg";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          <div className="flex flex-col gap-6">
            <Link href="/" className="flex items-center gap-3 bg-white/10 p-2 rounded-lg inline-flex w-fit">
              <img src={logoPath} alt="Aroma School Logo" className="h-10 w-auto object-contain bg-white rounded p-1" />
              <div className="flex flex-col">
                <span className="font-serif font-bold text-white text-lg leading-tight tracking-tight">AROMA</span>
                <span className="text-[10px] font-semibold text-secondary uppercase tracking-widest leading-none">English Secondary School</span>
              </div>
            </Link>
            <p className="text-primary-foreground/80 text-sm leading-relaxed max-w-xs">
              Education par Excellence. A prestigious institution dedicated to academic brilliance, character formation, and holistic development in Kathmandu, Nepal.
            </p>
            <div className="flex gap-4">
              <a href="#" className="h-10 w-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary hover:text-primary transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="h-10 w-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary hover:text-primary transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="h-10 w-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary hover:text-primary transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-serif text-xl font-semibold mb-6 text-white border-b-2 border-secondary inline-block pb-1">Quick Links</h3>
            <ul className="flex flex-col gap-3">
              <li><Link href="/" className="text-primary-foreground/80 hover:text-secondary hover:translate-x-1 inline-block transition-all text-sm">Home</Link></li>
              <li><Link href="/about" className="text-primary-foreground/80 hover:text-secondary hover:translate-x-1 inline-block transition-all text-sm">About Us</Link></li>
              <li><Link href="/programs" className="text-primary-foreground/80 hover:text-secondary hover:translate-x-1 inline-block transition-all text-sm">Academic Programs</Link></li>
              <li><Link href="/gallery" className="text-primary-foreground/80 hover:text-secondary hover:translate-x-1 inline-block transition-all text-sm">School Gallery</Link></li>
              <li><Link href="/admissions" className="text-primary-foreground/80 hover:text-secondary hover:translate-x-1 inline-block transition-all text-sm">Admissions</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-xl font-semibold mb-6 text-white border-b-2 border-secondary inline-block pb-1">Information</h3>
            <ul className="flex flex-col gap-3">
              <li><Link href="/contact" className="text-primary-foreground/80 hover:text-secondary hover:translate-x-1 inline-block transition-all text-sm">Contact Us</Link></li>
              <li><a href="#" className="text-primary-foreground/80 hover:text-secondary hover:translate-x-1 inline-block transition-all text-sm">Notices & Events</a></li>
              <li><a href="#" className="text-primary-foreground/80 hover:text-secondary hover:translate-x-1 inline-block transition-all text-sm">Student Portal</a></li>
              <li><a href="#" className="text-primary-foreground/80 hover:text-secondary hover:translate-x-1 inline-block transition-all text-sm">Careers</a></li>
              <li><a href="#" className="text-primary-foreground/80 hover:text-secondary hover:translate-x-1 inline-block transition-all text-sm">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-xl font-semibold mb-6 text-white border-b-2 border-secondary inline-block pb-1">Contact Info</h3>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                <span className="text-primary-foreground/80 text-sm">Gairidhara, Kathmandu<br />Bagmati Province, Nepal</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-secondary shrink-0" />
                <a href="tel:+97714000000" className="text-primary-foreground/80 hover:text-white text-sm">+977-1-4000000</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-secondary shrink-0" />
                <a href="mailto:info@aromaschool.edu.np" className="text-primary-foreground/80 hover:text-white text-sm">info@aromaschool.edu.np</a>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-primary-foreground/60 text-sm">
            &copy; {new Date().getFullYear()} Aroma English Secondary School. All rights reserved.
          </p>
          <p className="text-primary-foreground/60 text-sm">
            Education par Excellence.
          </p>
        </div>
      </div>
    </footer>
  );
}
