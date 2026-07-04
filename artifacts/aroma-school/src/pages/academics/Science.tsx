import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Microscope, FlaskConical, Atom, BookOpen, Phone, CheckCircle2 } from 'lucide-react';
import { fadeUp, fadeLeft, fadeRight, staggerContainer, scaleIn, viewportOptions } from '@/lib/animations';

const images = {
  biology: "https://www.aromaschool.edu.np/wp-content/uploads/2020/09/BIOLOGY-LAB-1-1024x683.jpg",
  chemistry: "https://www.aromaschool.edu.np/wp-content/uploads/2020/09/CHEMISTRY-LAB-1024x683.jpg",
  physics: "https://www.aromaschool.edu.np/wp-content/uploads/2020/09/PHYSICS-lAB-1024x683.jpg",
  hero1: "https://www.aromaschool.edu.np/wp-content/uploads/2020/08/image-495.jpg",
  hero2: "https://www.aromaschool.edu.np/wp-content/uploads/2020/08/image-490.jpg",
};

const streams = [
  {
    label: 'PCM',
    full: 'Physics, Chemistry & Mathematics',
    icon: <Atom className="h-7 w-7" />,
    desc: 'Ideal for students aiming for Engineering, IT, or Mathematics-based careers. Strong foundation in analytical and quantitative thinking.',
    careers: ['Engineering (IOE/IIT)', 'Computer Science', 'Mathematics & Statistics', 'Architecture'],
  },
  {
    label: 'PCB',
    full: 'Physics, Chemistry & Biology',
    icon: <Microscope className="h-7 w-7" />,
    desc: 'Designed for aspiring doctors, nurses, and health professionals. Emphasises life sciences and biomedical knowledge.',
    careers: ['MBBS / BDS', 'B.Sc. Nursing', 'B.Pharm', 'B.Sc. Agriculture'],
  },
  {
    label: 'PCMB',
    full: 'Physics, Chemistry, Mathematics & Biology',
    icon: <FlaskConical className="h-7 w-7" />,
    desc: 'The broadest stream — keeps all career doors open simultaneously in both engineering and medical fields.',
    careers: ['Medicine & Engineering', 'Biotechnology', 'Environmental Science', 'Research & PhD'],
  },
];

export default function Science() {
  return (
    <div className="flex flex-col min-h-screen pb-24">

      {/* Hero */}
      <section className="relative w-full h-[45vh] min-h-[300px] flex items-center justify-center overflow-hidden bg-primary">
        <div className="absolute inset-0 z-0">
          <img src={images.hero1} alt="Science" className="w-full h-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-primary/60" />
        </div>
        <motion.div
          className="container relative z-10 mx-auto px-4 text-white"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-secondary font-bold uppercase tracking-widest text-sm mb-3">Academics</p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold mb-4">Science Stream</h1>
          <p className="text-white/85 text-base sm:text-lg max-w-2xl">
            A multi-disciplined academic field for students aspiring to careers in medicine, engineering, research, and technology.
          </p>
        </motion.div>
      </section>

      {/* About */}
      <section className="py-16 sm:py-20 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-center">
            <motion.div className="lg:w-1/2" variants={fadeLeft} initial="hidden" whileInView="visible" viewport={viewportOptions}>
              <div className="grid grid-cols-2 gap-3">
                <img src={images.hero1} alt="Lab 1" className="rounded-xl shadow-lg w-full h-44 object-cover" />
                <img src={images.hero2} alt="Lab 2" className="rounded-xl shadow-lg w-full h-44 object-cover mt-6" />
              </div>
            </motion.div>
            <motion.div className="lg:w-1/2 space-y-5" variants={fadeRight} initial="hidden" whileInView="visible" viewport={viewportOptions}>
              <span className="text-secondary font-bold uppercase tracking-widest text-sm">Overview</span>
              <h2 className="text-3xl font-serif font-bold text-primary">Science at Aroma</h2>
              <p className="text-muted-foreground leading-relaxed">
                Science is a multi-disciplined academic field for students with subject combinations in Grade XI & XII. Whether it's PCM, PCB or PCMB — students at Aroma receive world-class instruction combined with hands-on laboratory experience.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Students looking forward to a career in Science have a wide range of options at both undergraduate and postgraduate levels — from BSc and MSc to PhD in a variety of Science branches and specialisations. Courses in science teach you how to look for answers. If you want to understand how things work, discover new frontiers, or solve real-world problems, a science degree is for you.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="bg-primary/5 rounded-xl p-4 text-center">
                  <div className="text-3xl font-serif font-bold text-primary">3</div>
                  <div className="text-xs text-muted-foreground font-medium uppercase tracking-wide mt-1">Specialised Labs</div>
                </div>
                <div className="bg-secondary/10 rounded-xl p-4 text-center">
                  <div className="text-3xl font-serif font-bold text-secondary">100+</div>
                  <div className="text-xs text-muted-foreground font-medium uppercase tracking-wide mt-1">Scholarship Holders</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Streams */}
      <section className="py-16 sm:py-20 bg-muted/40 border-y border-border">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div className="text-center mb-12" variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOptions}>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-primary">Subject Combinations</h2>
            <p className="text-muted-foreground mt-3 max-w-xl mx-auto">Choose the combination that aligns with your career goals.</p>
          </motion.div>

          {/* Compulsory */}
          <motion.div className="mb-10 bg-white rounded-2xl border border-border p-6 shadow-sm max-w-3xl mx-auto" variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOptions}>
            <div className="flex items-center gap-3 mb-4">
              <BookOpen className="h-6 w-6 text-primary" />
              <h3 className="font-bold text-primary text-lg">Compulsory Subjects (Grade XI)</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {['English', 'Nepali', 'Social Studies'].map(s => (
                <span key={s} className="px-4 py-1.5 bg-primary/10 text-primary text-sm font-semibold rounded-full">{s}</span>
              ))}
            </div>
          </motion.div>

          <motion.div className="grid grid-cols-1 md:grid-cols-3 gap-6" variants={staggerContainer} initial="hidden" whileInView="visible" viewport={viewportOptions}>
            {streams.map((s, i) => (
              <motion.div key={i} variants={scaleIn} whileHover={{ y: -5, transition: { duration: 0.2 } }}>
                <Card className="border-none shadow-md hover:shadow-xl transition-shadow h-full">
                  <CardContent className="p-6 sm:p-8 flex flex-col h-full">
                    <div className="h-14 w-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-5">{s.icon}</div>
                    <span className="text-3xl font-serif font-bold text-primary">{s.label}</span>
                    <p className="text-secondary font-semibold text-sm mb-4">{s.full}</p>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-5 flex-1">{s.desc}</p>
                    <div>
                      <p className="text-xs font-bold text-primary uppercase tracking-wider mb-2">Career Paths</p>
                      <ul className="space-y-1">
                        {s.careers.map((c, ci) => (
                          <li key={ci} className="flex items-center gap-2 text-xs text-muted-foreground">
                            <CheckCircle2 className="h-3.5 w-3.5 text-secondary shrink-0" /> {c}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Laboratories */}
      <section className="py-16 sm:py-20 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div className="text-center mb-12" variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOptions}>
            <span className="text-secondary font-bold uppercase tracking-widest text-sm">Facilities</span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-primary mt-2">Our Science Laboratories</h2>
            <p className="text-muted-foreground mt-3">State-of-the-art labs for practical, hands-on learning.</p>
          </motion.div>
          <motion.div className="grid grid-cols-1 sm:grid-cols-3 gap-6" variants={staggerContainer} initial="hidden" whileInView="visible" viewport={viewportOptions}>
            {[
              { img: images.chemistry, label: 'Chemistry Lab', desc: 'Equipped with modern apparatus for practical experiments in organic and inorganic chemistry.' },
              { img: images.biology, label: 'Biology Lab', desc: 'Fully equipped with microscopes, specimens and dissection tools for life science learning.' },
              { img: images.physics, label: 'Physics Lab', desc: 'Modern instruments for practical experiments in mechanics, optics, electricity and more.' },
            ].map((lab, i) => (
              <motion.div key={i} variants={scaleIn} className="rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow group">
                <div className="relative h-52 overflow-hidden">
                  <img src={lab.img} alt={lab.label} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <h3 className="absolute bottom-4 left-4 text-white font-bold text-xl font-serif">{lab.label}</h3>
                </div>
                <div className="bg-white p-5">
                  <p className="text-muted-foreground text-sm leading-relaxed">{lab.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Program Directors & Contact */}
      <section className="py-16 sm:py-20 bg-primary text-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
            <motion.div variants={fadeLeft} initial="hidden" whileInView="visible" viewport={viewportOptions}>
              <h2 className="text-3xl font-serif font-bold mb-6">Program Directors</h2>
              <div className="space-y-4">
                {[
                  { name: 'Bishnu Kharel', subject: 'Physics' },
                  { name: 'Netra Bhusal', subject: 'Chemistry' },
                ].map((d, i) => (
                  <div key={i} className="flex items-center gap-4 bg-white/10 rounded-xl px-5 py-4">
                    <div className="h-12 w-12 rounded-full bg-secondary/20 flex items-center justify-center text-secondary font-bold text-lg shrink-0">
                      {d.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-bold text-white">{d.name}</div>
                      <div className="text-white/70 text-sm">{d.subject} Faculty</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div className="space-y-4" variants={fadeRight} initial="hidden" whileInView="visible" viewport={viewportOptions}>
              <h2 className="text-3xl font-serif font-bold mb-6">Contact Science Block</h2>
              {[
                { label: 'School', value: '+977-056-524993' },
                { label: 'Morning', value: '+977-9851003602' },
                { label: 'Day', value: '+977-9855065426' },
              ].map((c, i) => (
                <div key={i} className="flex items-center gap-3 bg-white/10 rounded-xl px-5 py-3">
                  <Phone className="h-5 w-5 text-secondary shrink-0" />
                  <span className="text-white/70 text-sm">{c.label}:</span>
                  <a href={`tel:${c.value.replace(/[-\s]/g, '')}`} className="text-white font-semibold hover:text-secondary transition-colors">{c.value}</a>
                </div>
              ))}
              <div className="pt-4">
                <Link href="/admissions"><Button className="bg-secondary text-primary hover:bg-secondary/90 font-bold rounded-full px-8">Apply Now</Button></Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

    </div>
  );
}
