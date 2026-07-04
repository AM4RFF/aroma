import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { UtensilsCrossed, Hotel, Globe, Star, Users, BookOpen, CheckCircle2 } from 'lucide-react';
import { fadeUp, fadeLeft, fadeRight, staggerContainer, scaleIn, viewportOptions } from '@/lib/animations';

const heroImg = "https://www.aromaschool.edu.np/wp-content/uploads/2020/08/image-077-800x611.jpg";
const galleryImg = "https://www.aromaschool.edu.np/wp-content/uploads/2020/09/Photos-of-Managment11-min1.jpg";

const subjects = [
  { icon: <UtensilsCrossed className="h-6 w-6" />, name: 'Food & Beverage Service', desc: 'Introduction to professional food service, restaurant operations and beverage management.' },
  { icon: <Hotel className="h-6 w-6" />, name: 'Front Office Management', desc: 'Hotel reception, reservations, customer relations and front-desk operations.' },
  { icon: <BookOpen className="h-6 w-6" />, name: 'Kitchen Operations', desc: 'Cookery, kitchen management, menu planning and food safety standards.' },
  { icon: <Users className="h-6 w-6" />, name: 'Hospitality Management', desc: 'Organisational management for hotels, resorts and tourism businesses.' },
  { icon: <Globe className="h-6 w-6" />, name: 'Tourism Studies', desc: 'Nepal and global tourism, travel trade, eco-tourism and sustainable practices.' },
  { icon: <Star className="h-6 w-6" />, name: 'Customer Relations', desc: 'Communication skills, etiquette, conflict resolution and service excellence.' },
];

const careers = [
  'Hotel Manager', 'Restaurant Manager', 'Resort Executive', 'Event Coordinator',
  'Tour & Travel Manager', 'Airline Crew', 'Cruise Ship Officer', 'Hospitality Consultant',
];

export default function HotelManagement() {
  return (
    <div className="flex flex-col min-h-screen pb-24">

      {/* Hero */}
      <section className="relative w-full h-[45vh] min-h-[300px] flex items-center justify-center overflow-hidden bg-primary">
        <div className="absolute inset-0 z-0">
          <img src={heroImg} alt="Hotel Management" className="w-full h-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/85 to-primary/50" />
        </div>
        <motion.div
          className="container relative z-10 mx-auto px-4 text-white"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-secondary font-bold uppercase tracking-widest text-sm mb-3">Academics</p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold mb-4">Hotel Management</h1>
          <p className="text-white/85 text-base sm:text-lg max-w-2xl">
            Enter the world's fastest-growing industry — hospitality and tourism — with a comprehensive foundation from Aroma.
          </p>
        </motion.div>
      </section>

      {/* About */}
      <section className="py-16 sm:py-20 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-center">
            <motion.div className="lg:w-1/2" variants={fadeLeft} initial="hidden" whileInView="visible" viewport={viewportOptions}>
              <div className="relative">
                <div className="absolute -inset-2 bg-secondary/20 rounded-2xl rotate-1" />
                <img src={galleryImg} alt="Hotel Management" className="relative rounded-2xl shadow-2xl w-full h-[280px] sm:h-[380px] object-cover" />
              </div>
            </motion.div>
            <motion.div className="lg:w-1/2 space-y-5" variants={fadeRight} initial="hidden" whileInView="visible" viewport={viewportOptions}>
              <span className="text-secondary font-bold uppercase tracking-widest text-sm">Overview</span>
              <h2 className="text-3xl font-serif font-bold text-primary">Hotel &amp; Hospitality Management</h2>
              <p className="text-muted-foreground leading-relaxed">
                Hotel and Hospitality Management as a field requires aspirants to possess good communication skills as well as an impressive personality. Due to globalisation, the hotel management industry is growing with leaps and bounds, offering thousands of new jobs annually — not just in Nepal but across international hotel chains worldwide.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Hospitality Management is a fruitful field to build a lifelong career in. In order to make a future in this sector, aspirants pursue a UG or PG programme from a reputed college. Aroma's Hotel Management stream provides the perfect launchpad with an industry-focused curriculum.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                {['Global Opportunities', 'Industry-Ready Curriculum', 'Practical Training', 'Career Placement Support'].map(tag => (
                  <span key={tag} className="flex items-center gap-1.5 text-sm text-primary font-semibold bg-primary/5 rounded-full px-4 py-1.5">
                    <CheckCircle2 className="h-4 w-4 text-secondary" /> {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Subjects */}
      <section className="py-16 sm:py-20 bg-muted/40 border-y border-border">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div className="text-center mb-12" variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOptions}>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-primary">What You Will Study</h2>
            <p className="text-muted-foreground mt-3">A comprehensive curriculum covering all aspects of the hospitality industry.</p>
          </motion.div>
          <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5" variants={staggerContainer} initial="hidden" whileInView="visible" viewport={viewportOptions}>
            {subjects.map((s, i) => (
              <motion.div key={i} variants={scaleIn} whileHover={{ y: -4, transition: { duration: 0.2 } }}>
                <Card className="border-none shadow-md hover:shadow-xl transition-shadow h-full">
                  <CardContent className="p-6 flex flex-col gap-3">
                    <div className="h-12 w-12 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center">{s.icon}</div>
                    <h4 className="font-bold text-primary">{s.name}</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Careers */}
      <section className="py-16 sm:py-20 bg-primary text-white">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div className="text-center mb-12" variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOptions}>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold mb-3">Career Opportunities</h2>
            <p className="text-white/75 max-w-xl mx-auto">Hotel Management opens doors to exciting careers across the globe.</p>
          </motion.div>
          <motion.div className="grid grid-cols-2 sm:grid-cols-4 gap-4" variants={staggerContainer} initial="hidden" whileInView="visible" viewport={viewportOptions}>
            {careers.map((c, i) => (
              <motion.div key={i} variants={scaleIn} className="bg-white/10 hover:bg-white/20 transition-colors rounded-xl p-5 text-center font-semibold text-sm">
                {c}
              </motion.div>
            ))}
          </motion.div>
          <motion.div className="mt-12 text-center" variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOptions}>
            <Link href="/admissions">
              <Button className="bg-secondary text-primary hover:bg-secondary/90 font-bold rounded-full px-8 h-12 text-base">
                Apply for Hotel Management
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
