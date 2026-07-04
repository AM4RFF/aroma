import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { TrendingUp, BarChart2, Users, Phone, BookOpen, CheckCircle2 } from 'lucide-react';
import { fadeUp, fadeLeft, fadeRight, staggerContainer, scaleIn, viewportOptions } from '@/lib/animations';

const heroImg = "https://www.aromaschool.edu.np/wp-content/uploads/2020/09/Photos-of-Managment11-min1.jpg";
const galleryImg1 = "https://www.aromaschool.edu.np/wp-content/uploads/2020/08/image-494.jpg";
const galleryImg2 = "https://www.aromaschool.edu.np/wp-content/uploads/2020/08/image-492.jpg";
const coverImg = "https://www.aromaschool.edu.np/wp-content/uploads/2020/09/COVER-PAGE-1-min-scaled.jpg";

const optionalSubjects = [
  { icon: <BarChart2 className="h-6 w-6" />, name: 'Accountancy', desc: 'Financial accounting, cost accounting and auditing fundamentals.' },
  { icon: <BookOpen className="h-6 w-6" />, name: 'Computer Science', desc: 'Programming, data structures and modern computing concepts.' },
  { icon: <TrendingUp className="h-6 w-6" />, name: 'Economics / Marketing', desc: 'Micro/macro economics and principles of modern marketing.' },
  { icon: <Users className="h-6 w-6" />, name: 'Mathematics / Business', desc: 'Business mathematics and quantitative techniques for management.' },
];

export default function Management() {
  return (
    <div className="flex flex-col min-h-screen pb-24">

      {/* Hero */}
      <section className="relative w-full h-[45vh] min-h-[300px] flex items-center justify-center overflow-hidden bg-primary">
        <div className="absolute inset-0 z-0">
          <img src={heroImg} alt="Management" className="w-full h-full object-cover opacity-25" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/85 to-primary/60" />
        </div>
        <motion.div
          className="container relative z-10 mx-auto px-4 text-white"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-secondary font-bold uppercase tracking-widest text-sm mb-3">Academics</p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold mb-4">Management Stream</h1>
          <p className="text-white/85 text-base sm:text-lg max-w-2xl">
            Build a strong foundation in business, finance, economics and marketing for a successful career in the corporate world.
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
                <img src={coverImg} alt="Management" className="relative rounded-2xl shadow-2xl w-full h-[280px] sm:h-[380px] object-cover" />
              </div>
            </motion.div>
            <motion.div className="lg:w-1/2 space-y-5" variants={fadeRight} initial="hidden" whileInView="visible" viewport={viewportOptions}>
              <span className="text-secondary font-bold uppercase tracking-widest text-sm">Overview</span>
              <h2 className="text-3xl font-serif font-bold text-primary">Management at Aroma</h2>
              <p className="text-muted-foreground leading-relaxed">
                Management degrees give students a broad foundation in topics relating to business, finance, economics and marketing. Most management degrees have a very practical focus, with opportunities to complete work placements and professional projects included as part of the program.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                For those more interested in the theory informing policies and best practices in management, there are also more research-orientated pathways to choose from. Whether you want to explore a particular management specialisation — human resources, hospitality, or entrepreneurship — Aroma's Management stream opens every door.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-2">
                {[['BBA / BBS', 'Business Degrees'], ['CA / ACCA', 'Accounting'], ['MBA', 'Post-Graduate'], ['Entrepreneurship', 'Startups']].map(([val, lbl]) => (
                  <div key={lbl} className="bg-primary/5 rounded-xl p-4 text-center">
                    <div className="font-bold text-primary text-base">{val}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">{lbl}</div>
                  </div>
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
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-primary">Curriculum</h2>
            <p className="text-muted-foreground mt-3">Designed to develop analytical, leadership and entrepreneurial skills.</p>
          </motion.div>

          <motion.div className="mb-10 bg-white rounded-2xl border border-border p-6 shadow-sm max-w-3xl mx-auto" variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOptions}>
            <div className="flex items-center gap-3 mb-4">
              <BookOpen className="h-6 w-6 text-primary" />
              <h3 className="font-bold text-primary text-lg">Compulsory Subjects</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {['English', 'Nepali', 'Social Studies'].map(s => (
                <span key={s} className="px-4 py-1.5 bg-primary/10 text-primary text-sm font-semibold rounded-full">{s}</span>
              ))}
            </div>
          </motion.div>

          <motion.div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto" variants={staggerContainer} initial="hidden" whileInView="visible" viewport={viewportOptions}>
            {optionalSubjects.map((s, i) => (
              <motion.div key={i} variants={scaleIn} whileHover={{ y: -4, transition: { duration: 0.2 } }}>
                <Card className="border-none shadow-md hover:shadow-xl transition-shadow h-full">
                  <CardContent className="p-6 flex gap-4 items-start">
                    <div className="h-12 w-12 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center shrink-0">{s.icon}</div>
                    <div>
                      <h4 className="font-bold text-primary mb-1">{s.name}</h4>
                      <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16 sm:py-20 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div className="text-center mb-10" variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOptions}>
            <h2 className="text-3xl font-serif font-bold text-primary">Photo Gallery</h2>
          </motion.div>
          <motion.div className="grid grid-cols-1 sm:grid-cols-3 gap-4" variants={staggerContainer} initial="hidden" whileInView="visible" viewport={viewportOptions}>
            {[heroImg, galleryImg1, galleryImg2].map((src, i) => (
              <motion.div key={i} variants={scaleIn} className="rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow group">
                <img src={src} alt={`Management ${i + 1}`} className="w-full h-52 object-cover transition-transform duration-700 group-hover:scale-110" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Directors & Contact */}
      <section className="py-16 sm:py-20 bg-primary text-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col lg:flex-row items-start justify-between gap-10">
            <motion.div variants={fadeLeft} initial="hidden" whileInView="visible" viewport={viewportOptions}>
              <h2 className="text-3xl font-serif font-bold mb-6">Program Directors</h2>
              <div className="space-y-4">
                {[{ name: 'Harish C. Dhakal', role: 'Program Director' }, { name: 'Er. Jeevan Kumar K.C', role: 'Faculty' }].map((d, i) => (
                  <div key={i} className="flex items-center gap-4 bg-white/10 rounded-xl px-5 py-4">
                    <div className="h-12 w-12 rounded-full bg-secondary/20 flex items-center justify-center text-secondary font-bold text-lg shrink-0">{d.name.charAt(0)}</div>
                    <div>
                      <div className="font-bold text-white">{d.name}</div>
                      <div className="text-white/70 text-sm">{d.role}</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div variants={fadeRight} initial="hidden" whileInView="visible" viewport={viewportOptions}>
              <h2 className="text-3xl font-serif font-bold mb-6">Contact Management Block</h2>
              <div className="space-y-3">
                {[
                  { label: 'School', value: '+977-056-523545' },
                  { label: 'Morning', value: '+977-9855046547' },
                  { label: 'Day', value: '+977-9851146459' },
                ].map((c, i) => (
                  <div key={i} className="flex items-center gap-3 bg-white/10 rounded-xl px-5 py-3">
                    <Phone className="h-5 w-5 text-secondary shrink-0" />
                    <span className="text-white/70 text-sm">{c.label}:</span>
                    <a href={`tel:${c.value.replace(/[-\s]/g, '')}`} className="text-white font-semibold hover:text-secondary transition-colors">{c.value}</a>
                  </div>
                ))}
              </div>
              <div className="pt-6">
                <Link href="/admissions"><Button className="bg-secondary text-primary hover:bg-secondary/90 font-bold rounded-full px-8">Apply Now</Button></Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

    </div>
  );
}
