import React from 'react';
import { Link } from 'wouter';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, CheckCircle2, GraduationCap, Users, BookOpen, Trophy, Star, Quote, Microscope, TrendingUp, UtensilsCrossed } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { fadeUp, fadeLeft, fadeRight, staggerContainer, scaleIn, viewportOptions } from '@/lib/animations';

const heroCampusImg = "https://www.aromaschool.edu.np/wp-content/uploads/layerslider/NNEEWW/image-000-1-scaled.jpg";
const aboutStudentsImg = "https://www.aromaschool.edu.np/wp-content/uploads/2020/08/image-010-1024x631.jpg";
const managementImg = "https://www.aromaschool.edu.np/wp-content/uploads/2020/09/Photos-of-Managment11-min1.jpg";

const testimonials = [
  {
    img: "https://www.aromaschool.edu.np/wp-content/uploads/2020/08/image-047-300x300.jpg",
    name: "Prasiddha Devkota", role: "B.Sc. Ag, AFU — 2nd Topper", batch: "Batch 2076",
    quote: "Aroma gave me the mindset to excel. The faculty's dedication pushed me to rank among the best in the national entrance."
  },
  {
    img: "https://www.aromaschool.edu.np/wp-content/uploads/2017/10/image-051-300x300.jpg",
    name: "Anish Sapkota", role: "B.E., IOE Pulchowk — Rank 35", batch: "Batch 2076",
    quote: "The competitive environment at Aroma helped me crack the IOE entrance. I owe my engineering journey to the strong foundation built here."
  },
  {
    img: "https://www.aromaschool.edu.np/wp-content/uploads/2017/10/image-049-300x300.jpg",
    name: "Bhumika Acharya", role: "MBBS, Kathmandu University", batch: "Batch 2076",
    quote: "Aroma's Science stream gave me the depth I needed to clear the MBBS entrance at KU. The teachers genuinely care about each student."
  },
];

// Animated counter component
function Counter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const step = target / 60;
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, target]);

  return <span ref={ref}>{isInView ? count : 0}{suffix}</span>;
}

const academicStreams = [
  { icon: <Microscope className="h-7 w-7" />, title: 'Science', desc: 'PCM, PCB & PCMB combinations preparing students for medicine, engineering and research careers.', href: '/academics/science', color: 'border-t-4 border-secondary' },
  { icon: <TrendingUp className="h-7 w-7" />, title: 'Management', desc: 'Business, finance, economics and marketing — the launchpad for a corporate career or entrepreneurship.', href: '/academics/management', color: 'border-t-4 border-primary' },
  { icon: <UtensilsCrossed className="h-7 w-7" />, title: 'Hotel Management', desc: 'Hospitality and tourism management for the world\'s fastest-growing industry.', href: '/academics/hotel-management', color: 'border-t-4 border-accent' },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">

      {/* Hero */}
      <section className="relative w-full h-[88vh] min-h-[560px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={heroCampusImg} alt="Aroma Campus" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-primary/65 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/40 to-transparent" />
        </div>

        <div className="container relative z-10 mx-auto px-4 md:px-8 text-center text-white mt-16">
          <motion.div
            className="inline-block mb-6 px-5 py-2 rounded-full bg-secondary/20 border border-secondary/30 backdrop-blur-sm"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            <span className="text-secondary font-bold text-sm tracking-widest uppercase">Education par Excellence</span>
          </motion.div>

          <motion.h1
            className="text-5xl sm:text-6xl md:text-7xl font-serif font-bold mb-6 leading-tight max-w-4xl mx-auto drop-shadow-lg"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            Shaping Leaders of{' '}
            <motion.span
              className="text-secondary"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
            >
              Tomorrow
            </motion.span>
          </motion.h1>

          <motion.p
            className="text-base sm:text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto font-light leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.6 }}
          >
            Aroma English Higher Secondary School — From P.G. to P.G. Bharatpur, Chitwan.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <Link href="/admissions">
              <Button size="lg" className="bg-secondary text-primary hover:bg-secondary/90 font-bold text-base px-8 h-14 rounded-full w-full sm:w-auto shadow-xl shadow-secondary/30 transition-all hover:scale-105 active:scale-95">
                Apply Now
              </Button>
            </Link>
            <Link href="/academics/science">
              <Button size="lg" variant="outline" className="text-white bg-white/10 hover:bg-white/20 border-white/30 text-base px-8 h-14 rounded-full w-full sm:w-auto backdrop-blur-sm transition-all hover:scale-105 active:scale-95">
                Explore Programs <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/60"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
        >
          <div className="w-0.5 h-10 bg-white/30 rounded-full relative overflow-hidden">
            <motion.div
              className="absolute top-0 left-0 w-full bg-secondary rounded-full"
              style={{ height: '40%' }}
              animate={{ top: ['0%', '60%', '0%'] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>
          <span className="text-xs uppercase tracking-widest">Scroll</span>
        </motion.div>
      </section>

      {/* Stats */}
      <motion.section
        className="py-10 bg-white border-b border-border relative z-20 -mt-12 mx-4 sm:mx-8 md:mx-16 rounded-2xl shadow-2xl"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.6 }}
      >
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-border">
            {[
              { val: 25, suffix: '+', label: 'Years of Excellence' },
              { val: 1500, suffix: '+', label: 'Enrolled Students' },
              { val: 120, suffix: '+', label: 'Expert Teachers' },
              { val: 100, suffix: '%', label: 'Success Rate' },
            ].map((s, i) => (
              <motion.div
                key={i}
                className="text-center px-4 py-6"
                variants={scaleIn}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOptions}
              >
                <h3 className="text-3xl sm:text-4xl font-serif font-bold text-primary mb-1">
                  <Counter target={s.val} suffix={s.suffix} />
                </h3>
                <p className="text-xs sm:text-sm font-semibold text-muted-foreground uppercase tracking-wider">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* About Aroma */}
      <section className="py-20 sm:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <motion.div className="lg:w-1/2" variants={fadeLeft} initial="hidden" whileInView="visible" viewport={viewportOptions}>
              <div className="relative">
                <img src={aboutStudentsImg} alt="Students studying" className="rounded-2xl shadow-2xl w-full object-cover h-[300px] sm:h-[420px]" />
                <motion.div
                  className="absolute -bottom-6 -right-4 sm:-right-8 bg-primary text-white p-6 rounded-xl shadow-xl max-w-[200px] sm:max-w-xs hidden sm:block"
                  initial={{ opacity: 0, scale: 0.8, x: 20 }}
                  whileInView={{ opacity: 1, scale: 1, x: 0 }}
                  viewport={viewportOptions}
                  transition={{ delay: 0.3, duration: 0.5 }}
                >
                  <Trophy className="h-8 w-8 text-secondary mb-3" />
                  <h4 className="font-serif text-lg font-bold mb-1">Top Ranked</h4>
                  <p className="text-xs text-white/80">Consistently producing national scholarship winners year after year.</p>
                </motion.div>
              </div>
            </motion.div>
            <motion.div className="lg:w-1/2 space-y-6" variants={fadeRight} initial="hidden" whileInView="visible" viewport={viewportOptions}>
              <span className="text-secondary font-bold tracking-widest uppercase text-sm">About Aroma</span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-primary leading-tight">
                A Tradition of <br />Academic Excellence.
              </h2>
              <p className="text-muted-foreground leading-relaxed text-base sm:text-lg">
                Established in 2054 B.S., Aroma was founded with a genuine view to fulfil the void between learning aspirants and quality education in the Chitwan region. Situated in the heart of Bharatpur, Aroma has been administered by prominent professionals dedicated to providing international-standard education.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                <em className="text-primary font-semibold">"From P.G. to P.G."</em> — Play Group to Post Graduate. Our deep-seated mission has guided us to prepare competent, creative and motivated students ready to compete globally.
              </p>
              <motion.ul className="space-y-3" variants={staggerContainer} initial="hidden" whileInView="visible" viewport={viewportOptions}>
                {[
                  'State-of-the-art Science & Computer labs',
                  'Dedicated and experienced faculty across all streams',
                  'Consistent national scholarship winners every year',
                  'Strong focus on character and values development',
                ].map((item, i) => (
                  <motion.li key={i} variants={fadeUp} className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-secondary shrink-0" />
                    <span className="text-primary font-medium text-sm sm:text-base">{item}</span>
                  </motion.li>
                ))}
              </motion.ul>
              <Link href="/about">
                <Button className="rounded-full px-8 bg-primary hover:bg-primary/90 text-white mt-2">Discover Our Story</Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Academics */}
      <section className="py-20 sm:py-24 bg-muted/30 border-t border-border">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div className="text-center max-w-3xl mx-auto mb-14" variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOptions}>
            <span className="text-secondary font-bold tracking-widest uppercase text-sm">Our Academics</span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-primary mt-2 mb-4">Three Streams of Excellence</h2>
            <p className="text-muted-foreground text-base sm:text-lg">Choose the stream that matches your passion and career goals.</p>
          </motion.div>

          <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8" variants={staggerContainer} initial="hidden" whileInView="visible" viewport={viewportOptions}>
            {academicStreams.map((stream, i) => (
              <motion.div key={i} variants={scaleIn} whileHover={{ y: -6, transition: { duration: 0.25 } }}>
                <Card className={`border-none shadow-lg hover:shadow-xl transition-shadow bg-white overflow-hidden h-full ${stream.color}`}>
                  <CardContent className="p-7 sm:p-8 flex flex-col h-full">
                    <div className="h-14 w-14 rounded-2xl bg-primary/5 flex items-center justify-center mb-5 text-primary">
                      {stream.icon}
                    </div>
                    <h3 className="text-2xl font-serif font-bold text-primary mb-3">{stream.title}</h3>
                    <p className="text-muted-foreground mb-6 leading-relaxed flex-1 text-sm sm:text-base">{stream.desc}</p>
                    <Link href={stream.href} className="text-secondary font-bold hover:text-primary transition-colors inline-flex items-center text-sm">
                      Learn More <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Student Testimonials */}
      <section className="py-20 sm:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div className="text-center max-w-2xl mx-auto mb-14" variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOptions}>
            <span className="text-secondary font-bold tracking-widest uppercase text-sm">Testimonials</span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-primary mt-2 mb-3">What Our Students Say</h2>
            <p className="text-muted-foreground">Real stories from students who achieved their dreams at Aroma.</p>
          </motion.div>
          <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" variants={staggerContainer} initial="hidden" whileInView="visible" viewport={viewportOptions}>
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                variants={scaleIn}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className="bg-white rounded-2xl border border-border shadow-sm hover:shadow-xl transition-all p-6 sm:p-7 flex flex-col gap-4"
              >
                <Quote className="h-8 w-8 text-secondary/40" />
                <div className="flex gap-1 text-secondary">
                  {[...Array(5)].map((_, s) => <Star key={s} className="h-4 w-4 fill-current" />)}
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed flex-1 italic">"{t.quote}"</p>
                <div className="flex items-center gap-3 pt-3 border-t border-border/50">
                  <img
                    src={t.img}
                    alt={t.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-secondary/30 shrink-0"
                    onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                  />
                  <div>
                    <h4 className="font-bold text-primary text-sm">{t.name}</h4>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                    <p className="text-xs text-secondary font-semibold">{t.batch}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
          <motion.div className="text-center mt-10" variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOptions}>
            <Link href="/students/achievers">
              <Button variant="outline" className="rounded-full px-8 border-primary text-primary hover:bg-primary hover:text-white">
                See All Achievers <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Management photo highlight */}
      <section className="py-20 sm:py-24 bg-muted/30 border-t border-border">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-center">
            <motion.div className="lg:w-1/2 space-y-6" variants={fadeLeft} initial="hidden" whileInView="visible" viewport={viewportOptions}>
              <span className="text-secondary font-bold tracking-widest uppercase text-sm">Our Campus</span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-primary leading-tight">A Place to Grow, Learn &amp; Thrive</h2>
              <p className="text-muted-foreground leading-relaxed">
                Located at Balmandir Road, Bharatpur-10 in the heart of Chitwan, our campus provides a vibrant, inclusive environment equipped with modern facilities — from science laboratories to a well-stocked library and spacious sports grounds.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  ['🔬', 'Science Labs', 'Biology, Chemistry, Physics'],
                  ['💻', 'Computer Lab', 'Modern hardware & software'],
                  ['📚', 'Library', 'Extensive academic collection'],
                  ['⚽', 'Sports', 'Grounds & extracurriculars'],
                ].map(([emoji, title, desc]) => (
                  <div key={title} className="bg-white rounded-xl p-4 border border-border/50 shadow-sm">
                    <span className="text-2xl block mb-2">{emoji}</span>
                    <h5 className="font-bold text-primary text-sm">{title}</h5>
                    <p className="text-xs text-muted-foreground mt-0.5">{desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div className="lg:w-1/2" variants={fadeRight} initial="hidden" whileInView="visible" viewport={viewportOptions}>
              <div className="relative">
                <div className="absolute -inset-3 bg-secondary/20 rounded-2xl rotate-2" />
                <img src={managementImg} alt="Management Block" className="relative rounded-2xl shadow-2xl w-full h-[280px] sm:h-[400px] object-cover" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-24 bg-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-secondary/10 rounded-full translate-x-1/3 translate-y-1/3" />
        </div>
        <div className="container mx-auto px-4 md:px-8 text-center relative z-10">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOptions}>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold mb-4">Ready to Join Aroma?</h2>
            <p className="text-base sm:text-lg text-white/80 max-w-2xl mx-auto mb-10">
              Admissions are open for the upcoming academic session. Secure your child's future at Chitwan's leading educational institution.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link href="/admissions">
                <Button size="lg" className="bg-secondary text-primary hover:bg-secondary/90 font-bold rounded-full px-8 h-14 w-full sm:w-auto text-base transition-all hover:scale-105 active:scale-95">
                  Start Application
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="border-white text-primary bg-white hover:bg-white/90 font-bold rounded-full px-8 h-14 w-full sm:w-auto text-base transition-all hover:scale-105 active:scale-95">
                  Contact Admissions
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
