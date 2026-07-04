import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Stethoscope, FlaskConical, Cpu } from 'lucide-react';
import { fadeUp, fadeLeft, staggerContainer, scaleIn, viewportOptions } from '@/lib/animations';

const BASE = "https://www.aromaschool.edu.np/wp-content/uploads/2020/08/";

const heroImg = `${BASE}image-042-1.jpg`;

const medical = [
  { name: 'Bhumika Acharya', award: 'MBBS, KU' },
  { name: 'Ranjan Yadav', award: 'MBBS, KU' },
  { name: 'Javed Alam', award: 'BDS, KU' },
  { name: 'Meera Karna', award: 'B.Sc. Nursing, PU' },
  { name: 'Rejina Chhetri', award: 'B.Sc. Nursing, PU' },
  { name: 'Simran Gurung', award: 'B.Sc. Nursing, PU' },
  { name: 'Yashika Darai', award: 'B.Sc. Nursing, PU' },
  { name: 'Swikriti Lohani', award: 'B.Pharm., TU' },
  { name: 'Sona Shrestha', award: 'B.Pharm., TU' },
  { name: 'Bishnu Bhattarai', award: 'B.Pharm., TU' },
];

const agriculture = [
  { name: 'Prasiddha Devkota', award: 'B.Sc. Ag, AFU — Entrance 2nd Topper' },
  { name: 'Prashant Lamichhane', award: 'B.V.Sc. & A.H., TU Rank 10 | B.Sc. Forestry, AFU Rank 6' },
  { name: 'Aliza Thapa', award: 'B.Sc. Ag, AFU' },
  { name: 'Archana Sharma', award: 'B.Sc. Ag, PU' },
  { name: 'Bindu Koirala', award: 'B.Sc. Ag, AFU' },
  { name: 'Binisha Poudel', award: 'B.Sc. Ag, AFU' },
  { name: 'Biraj Kandel', award: 'B.Sc. Ag, AFU' },
  { name: 'Garima Thapa', award: 'B.Sc. Ag, AFU' },
  { name: 'Kabita Poudel', award: 'B.Sc. Ag, AFU' },
  { name: 'Mahesh Dhakal', award: 'B.Sc. Ag, AFU' },
  { name: 'Nikita Thapa', award: 'B.Sc. Ag, AFU' },
  { name: 'Rashmi Sapkota', award: 'B.Sc. Ag, AFU' },
  { name: 'Bipana Ramdam', award: 'B.Sc. Ag, TU' },
  { name: 'Sandhya Yadav', award: 'B.Sc. Ag, TU' },
  { name: 'Sujan Thapa Magar', award: 'B.Sc. Ag, AFU' },
  { name: 'Abhinav Bhatta', award: 'B.Sc. Forestry, AFU' },
  { name: 'Barsha Pokhrel', award: 'B.Sc. Ag, AFU' },
  { name: 'Prativa Poudel', award: 'B.Sc. Forestry, AFU' },
  { name: 'Sankalpa Shedhain', award: 'B.Sc. Forestry, AFU' },
  { name: 'Sujana Dhakal', award: 'B.Sc. Forestry, AFU' },
  { name: 'Urusha Timilsina', award: 'B.Sc. Forestry, AFU' },
  { name: 'Abhishek Sharma', award: 'B.Tech. Food, TU' },
  { name: 'Seema Gurung', award: 'B.Tech. Food, TU' },
];

const engineering = [
  { name: 'Anish Sapkota', award: 'IOE, Pulchowk — Rank 35' },
  { name: 'Kushal Subedi', award: 'IOE, Pulchowk — Rank 39' },
  { name: 'Kapil Dhungana', award: 'Indian Embassy, IOE Rank 42' },
  { name: 'Sangam Adhikari', award: 'Indian Embassy' },
  { name: 'Rajib Adhikari', award: 'IOE, Pulchowk' },
  { name: 'Monika Gurung', award: 'IOE, Pulchowk' },
  { name: 'Srijan Poudel', award: 'IOE, Pulchowk' },
  { name: 'Anusmriti Dawadi', award: 'Thapathali Campus' },
  { name: 'Smriti Sigdel', award: 'Thapathali Campus' },
  { name: 'Amrit Subedi', award: 'WRC Campus' },
  { name: 'Anish Chaudhary', award: 'WRC Campus' },
  { name: 'Ashish Lamsal', award: 'WRC Campus' },
  { name: 'Binaya Neupane', award: 'WRC Campus' },
  { name: 'Diwas Silwal', award: 'WRC Campus' },
];

const achieverImages = [
  `${BASE}image-113.jpg`, `${BASE}image-114.jpg`, `${BASE}image-119.jpg`,
  `${BASE}image-120.jpg`, `${BASE}image-121.jpg`, `${BASE}image-115.jpg`,
  `${BASE}image-116.jpg`, `${BASE}image-117.jpg`, `${BASE}image-118.jpg`,
  `${BASE}image-123.jpg`, `${BASE}image-125.jpg`, `${BASE}image-127.jpg`,
  `${BASE}image-129.jpg`, `${BASE}image-131.jpg`, `${BASE}image-133.jpg`,
  `${BASE}image-135.jpg`, `${BASE}image-137.jpg`, `${BASE}image-140.jpg`,
  `${BASE}image-142.jpg`,
];

type Category = {
  label: string;
  icon: React.ReactNode;
  color: string;
  bg: string;
  items: { name: string; award: string }[];
};

const categories: Category[] = [
  { label: 'Medical Scholarship', icon: <Stethoscope className="h-6 w-6" />, color: 'text-rose-600', bg: 'bg-rose-50 border-rose-200', items: medical },
  { label: 'B.Sc. Ag, Vet, Forestry & Food Tech', icon: <FlaskConical className="h-6 w-6" />, color: 'text-green-600', bg: 'bg-green-50 border-green-200', items: agriculture },
  { label: 'B.E. Scholarship', icon: <Cpu className="h-6 w-6" />, color: 'text-blue-600', bg: 'bg-blue-50 border-blue-200', items: engineering },
];

export default function Achievers() {
  return (
    <div className="flex flex-col min-h-screen pb-24">

      {/* Hero */}
      <section className="relative w-full h-[42vh] min-h-[280px] flex items-center justify-center overflow-hidden bg-primary">
        <div className="absolute inset-0 z-0">
          <img src={heroImg} alt="Achievers" className="w-full h-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/90 to-primary" />
        </div>
        <motion.div
          className="container relative z-10 mx-auto px-4 text-center text-white"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Trophy className="h-10 w-10 text-secondary" />
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold mb-4">Outstanding Achievers</h1>
          <p className="text-white/85 text-base sm:text-lg max-w-2xl mx-auto">
            AROMA — Outstanding Achievers 2076. Celebrating the students who made us proud with national-level scholarship achievements.
          </p>
        </motion.div>
      </section>

      {/* Achievement photo grid */}
      <section className="py-12 bg-muted/30 border-b border-border overflow-hidden">
        <div className="container mx-auto px-4 md:px-8">
          <motion.p className="text-center text-muted-foreground text-sm mb-6 font-medium uppercase tracking-widest"
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOptions}
          >Batch 2076 Award Ceremony</motion.p>
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {achieverImages.map((src, i) => (
              <motion.img
                key={i}
                src={src}
                alt={`Achiever ${i + 1}`}
                className="h-36 sm:h-44 w-auto rounded-xl object-cover shrink-0 shadow-md hover:scale-105 transition-transform duration-300"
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

      {/* Categories */}
      <section className="py-16 sm:py-20 bg-background">
        <div className="container mx-auto px-4 md:px-8 space-y-14">
          {categories.map((cat, ci) => (
            <motion.div key={ci} variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOptions}>
              <div className={`inline-flex items-center gap-3 px-5 py-2.5 rounded-full border-2 ${cat.bg} ${cat.color} font-bold text-base mb-6`}>
                {cat.icon} {cat.label}
              </div>
              <motion.div
                className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOptions}
              >
                {cat.items.map((item, i) => (
                  <motion.div
                    key={i}
                    variants={scaleIn}
                    whileHover={{ y: -3, transition: { duration: 0.2 } }}
                    className="bg-white rounded-xl border border-border shadow-sm hover:shadow-md transition-shadow p-4 flex items-start gap-3"
                  >
                    <Trophy className={`h-5 w-5 shrink-0 mt-0.5 ${cat.color}`} />
                    <div>
                      <p className="font-bold text-primary text-sm">{item.name}</p>
                      <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{item.award}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </section>

    </div>
  );
}
