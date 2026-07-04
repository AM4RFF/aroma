import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Star } from 'lucide-react';
import { fadeUp, staggerContainer, scaleIn, viewportOptions } from '@/lib/animations';

const BASE = "https://www.aromaschool.edu.np/wp-content/uploads/2020/08/";

const alumniImages = [
  `${BASE}image-174.jpg`, `${BASE}image-175.jpg`, `${BASE}image-176.jpg`,
  `${BASE}image-177-1.jpg`, `${BASE}image-180.jpg`, `${BASE}image-182.jpg`,
  `${BASE}image-181.jpg`, `${BASE}image-183.jpg`, `${BASE}image-184.jpg`,
  `${BASE}image-187.jpg`, `${BASE}image-185.jpg`, `${BASE}image-186.jpg`,
  `${BASE}image-189.jpg`, `${BASE}image-188.jpg`, `${BASE}image-190.jpg`,
  `${BASE}image-191.jpg`, `${BASE}image-192.jpg`, `${BASE}image-193.jpg`,
];

const alumni = [
  { name: 'Sabal Subedi', achievement: 'MBBS, MOE, TU', batch: '2075' },
  { name: 'Utsav Kiran Poudel', achievement: 'MBBS, Bangladesh Embassy', batch: '2075' },
  { name: 'Usha Kiran Binayee', achievement: 'MBBS, MOE, TU', batch: '2075' },
  { name: 'Aabhash Bhandari', achievement: 'Aerospace Engineering/Physics', batch: '2075' },
  { name: 'Suman Dhakal', achievement: 'Mech. Engineering', batch: '2075' },
  { name: 'Yogesh Laudari Bhat', achievement: 'S.T. Cloud State University, USA', batch: '2075' },
  { name: 'Aashish Thapa', achievement: 'MBBS, Army Medical', batch: '2074' },
  { name: 'Gagan Gautam', achievement: 'IIT, India', batch: '2074' },
  { name: 'Karuna Bhandari', achievement: 'IOM, BPH', batch: '2074' },
  { name: 'Unique Subedi', achievement: 'B.E. Civil', batch: '2073' },
  { name: 'Nischal Poudyal', achievement: 'B.E. Civil', batch: '2073' },
  { name: 'Nishan Poudel', achievement: 'B.E. Civil', batch: '2073' },
  { name: 'Anupama Raj Bhandari', achievement: 'MOE, B.Sc. Nursing', batch: '2073' },
  { name: 'Sandeep Bhusal', achievement: 'MBBS, PAHS', batch: '2072' },
  { name: 'Sunil Sharma', achievement: 'IOE Entrance 2nd Topper', batch: '2072' },
  { name: 'Kashish K. Shrestha', achievement: 'NIT, B.E. (Indian Embassy)', batch: '2072' },
  { name: 'Sudip Raj Dawadi', achievement: 'BDS, MOE', batch: '2072' },
  { name: 'Abhinab Subedi', achievement: 'BDS, MOE', batch: '2072' },
  { name: 'Sandesh Pd. Itani', achievement: 'B.Tech., Brindawan (Indian Embassy)', batch: '2071' },
  { name: 'Sadhana Bhattarai', achievement: 'MOE, B.Sc. Nursing', batch: '2071' },
  { name: 'Monika Chaudhary', achievement: 'MBBS, MOE', batch: '2070' },
  { name: 'Binod Poudel', achievement: 'B.E. (Indian Embassy)', batch: '2070' },
  { name: 'Gayatri Poudel', achievement: 'MBBS, MOE', batch: '2070' },
  { name: 'Shankar Shrestha', achievement: 'MBBS, MOE', batch: '2070' },
  { name: 'Sistu K.C.', achievement: 'MBBS, PAHS', batch: '2070' },
  { name: 'Chet Bdr. Ranabhat', achievement: 'MBBS, BPKIHS, Dharan', batch: '2068' },
];

// Group by batch year
const byBatch = alumni.reduce<Record<string, typeof alumni>>((acc, a) => {
  if (!acc[a.batch]) acc[a.batch] = [];
  acc[a.batch].push(a);
  return acc;
}, {});
const batches = Object.keys(byBatch).sort((a, b) => Number(b) - Number(a));

const batchColors: Record<string, string> = {
  '2075': 'bg-primary/10 text-primary',
  '2074': 'bg-secondary/20 text-secondary-foreground',
  '2073': 'bg-purple-100 text-purple-800',
  '2072': 'bg-blue-100 text-blue-800',
  '2071': 'bg-green-100 text-green-800',
  '2070': 'bg-amber-100 text-amber-800',
  '2068': 'bg-rose-100 text-rose-800',
};

export default function Alumni() {
  return (
    <div className="flex flex-col min-h-screen pb-24">

      {/* Hero */}
      <section className="relative w-full h-[42vh] min-h-[280px] flex items-center justify-center overflow-hidden bg-primary">
        <div className="absolute inset-0 z-0">
          <img
            src={alumniImages[0]}
            alt="Alumni"
            className="w-full h-full object-cover opacity-20"
            onError={(e) => { (e.target as HTMLImageElement).style.opacity = '0'; }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/90 to-primary" />
        </div>
        <motion.div
          className="container relative z-10 mx-auto px-4 text-center text-white"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <GraduationCap className="h-10 w-10 text-secondary" />
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold mb-4">Our Alumni</h1>
          <p className="text-white/85 text-base sm:text-lg max-w-2xl mx-auto">
            Aroma graduates excelling across medicine, engineering, technology and beyond — at institutions worldwide.
          </p>
        </motion.div>
      </section>

      {/* Photo Strip */}
      <section className="py-10 bg-muted/30 border-b border-border overflow-hidden">
        <div className="container mx-auto px-4 md:px-8">
          <motion.p className="text-center text-muted-foreground text-sm mb-5 font-medium uppercase tracking-widest"
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOptions}
          >Alumni Memories</motion.p>
          <div className="flex gap-3 overflow-x-auto pb-2">
            {alumniImages.map((src, i) => (
              <motion.img
                key={i}
                src={src}
                alt={`Alumni ${i + 1}`}
                className="h-32 sm:h-40 w-auto rounded-xl object-cover shrink-0 shadow-md hover:scale-105 transition-transform duration-300"
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04, duration: 0.5 }}
                onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Alumni by batch */}
      <section className="py-16 sm:py-20 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div className="text-center mb-14" variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOptions}>
            <span className="text-secondary font-bold uppercase tracking-widest text-sm">Hall of Fame</span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-primary mt-2">Distinguished Alumni</h2>
            <p className="text-muted-foreground mt-3 max-w-2xl mx-auto">
              Our proud graduates who have made a mark in medicine, engineering, and sciences across Nepal and abroad.
            </p>
          </motion.div>

          <div className="space-y-12">
            {batches.map((batch) => (
              <motion.div key={batch} variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOptions}>
                <div className="flex items-center gap-4 mb-6">
                  <div className="h-px flex-1 bg-border" />
                  <div className="flex items-center gap-2 px-4 py-1.5 bg-primary text-white rounded-full font-bold text-sm">
                    <Star className="h-4 w-4 text-secondary fill-current" />
                    Batch {batch} B.S.
                  </div>
                  <div className="h-px flex-1 bg-border" />
                </div>
                <motion.div
                  className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportOptions}
                >
                  {byBatch[batch].map((a, i) => (
                    <motion.div
                      key={i}
                      variants={scaleIn}
                      whileHover={{ y: -3, scale: 1.02, transition: { duration: 0.2 } }}
                      className="bg-white rounded-xl border border-border shadow-sm hover:shadow-md transition-all p-4 flex items-start gap-3"
                    >
                      <div className={`h-9 w-9 rounded-full flex items-center justify-center shrink-0 text-sm font-bold ${batchColors[batch] || 'bg-muted text-muted-foreground'}`}>
                        {a.name.charAt(0)}
                      </div>
                      <div className="min-w-0">
                        <p className="font-bold text-primary text-sm leading-tight truncate">{a.name}</p>
                        <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{a.achievement}</p>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
