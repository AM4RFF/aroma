import React from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { useListTeachers } from "@workspace/api-client-react";
import {
  Target,
  Heart,
  GraduationCap,
  Award,
  Compass,
  Loader2,
  CheckCircle2,
  Star,
  Quote,
} from "lucide-react";
import {
  fadeUp,
  fadeLeft,
  fadeRight,
  staggerContainer,
  scaleIn,
  viewportOptions,
} from "@/lib/animations";

const heroCampusImg =
  "https://www.aromaschool.edu.np/wp-content/uploads/layerslider/NNEEWW/image-000-1-scaled.jpg";
const managementImg =
  "https://www.aromaschool.edu.np/wp-content/uploads/2020/09/Photos-of-Managment11-min1.jpg";
const schoolImg =
  "https://www.aromaschool.edu.np/wp-content/uploads/2020/08/image-010-1024x631.jpg";

// Person images from old website
const chairmanImg =
  "https://www.aromaschool.edu.np/wp-content/uploads/2020/08/image-039-300x300.jpg";
const principalImg =
  "https://www.aromaschool.edu.np/wp-content/uploads/2020/08/image-038-300x300.jpg";

const testimonials = [
  {
    img: "https://www.aromaschool.edu.np/wp-content/uploads/2020/08/image-047-300x300.jpg",
    name: "Prasiddha Devkota",
    role: "B.Sc. Agriculture, AFU — Entrance 2nd Topper",
    batch: "2076 Batch",
    quote:
      "Aroma provided me not just knowledge, but the mindset to excel. The faculty's dedication and the school's culture pushed me to be among the best in the national entrance examination.",
  },
  {
    img: "https://www.aromaschool.edu.np/wp-content/uploads/2017/10/image-051-300x300.jpg",
    name: "Anish Sapkota",
    role: "B.E., IOE Pulchowk — Rank 35",
    batch: "2076 Batch",
    quote:
      "The competitive environment and excellent teaching at Aroma helped me crack the IOE Pulchowk entrance. I owe my engineering journey to the strong foundation built here.",
  },
  {
    img: "https://www.aromaschool.edu.np/wp-content/uploads/2017/10/image-049-300x300.jpg",
    name: "Bhumika Acharya",
    role: "MBBS, Kathmandu University",
    batch: "2076 Batch",
    quote:
      "Aroma's Science stream gave me the depth and rigour I needed to clear the MBBS entrance at KU. The teachers here genuinely care about each student's success.",
  },
  {
    img: "https://www.aromaschool.edu.np/wp-content/uploads/2017/10/image-044-300x300.jpg",
    name: "Sabal Subedi",
    role: "MBBS, MOE — Tribhuvan University",
    batch: "2075 Batch",
    quote:
      "From the laboratories to the classrooms, every facility at Aroma is designed to help you achieve your goal. I am proud to be an Aroma alumnus.",
  },
  {
    img: "https://www.aromaschool.edu.np/wp-content/uploads/2017/09/image-045-150x150.jpg",
    name: "Gagan Gautam",
    role: "IIT, India",
    batch: "2074 Batch",
    quote:
      "Aroma instilled in me the values of hard work and discipline. Getting into IIT India was a dream, and Aroma made that dream possible with world-class teaching.",
  },
];

export default function About() {
  const { data: teachers, isLoading } = useListTeachers();

  return (
    <div className="flex flex-col min-h-screen pb-24">
      {/* Hero */}
      <section className="relative w-full h-[50vh] min-h-[340px] flex items-center justify-center overflow-hidden bg-primary">
        <div className="absolute inset-0 z-0">
          <img
            src={heroCampusImg}
            alt="Campus"
            className="w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/70 to-transparent" />
        </div>
        <motion.div
          className="container relative z-10 mx-auto px-4 text-center text-white"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 2, ease: [0.9, 2, 0.9, 2] }}
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold mb-4 drop-shadow-md">
            About Aroma
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-white/85 max-w-2xl mx-auto font-light">
            A legacy of academic excellence since 2054 B.S. — nurturing leaders
            from Chitwan to the world.
          </p>
        </motion.div>
      </section>

      {/* About Aroma */}
      <section className="py-16 sm:py-20 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-center">
            <motion.div
              className="lg:w-1/2 relative"
              variants={fadeLeft}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOptions}
            >
              <div className="absolute -inset-2 bg-secondary/30 rounded-2xl rotate-1" />
              <img
                src={schoolImg}
                alt="Aroma School"
                className="relative rounded-2xl shadow-2xl w-full h-[280px] sm:h-[360px] lg:h-[420px] object-cover"
              />
            </motion.div>
            <motion.div
              className="lg:w-1/2 space-y-5"
              variants={fadeRight}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOptions}
            >
              <span className="inline-block text-secondary font-bold tracking-widest uppercase text-xs sm:text-sm">
                About Us
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-primary leading-tight">
                Aroma English Higher Secondary School
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Establishment of Aroma in <strong>2054 B.S.</strong> was with a
                genuine view to fulfill the void between the learning aspirants
                and the quality education required in this region. In keeping
                with the growing demand, our institution is a pioneer option and
                has already proved itself as an institution with the best
                learning culture.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Situated in the heart of Bharatpur city, Aroma has been
                undertaken and administered by a group of prominent
                professionals and experts having long experience in diverse
                disciplines. Its deep-seated aim is to enhance behavioural
                education at home in international standard so as to prepare
                competent, creative and motivated students to fit globally and
                compete the challenges as per the need of time.
              </p>
              <div className="pt-2">
                <p className="text-primary font-semibold italic text-lg">
                  "From P.G. to P.G." — Play Group to Post Graduate
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Aroma is guided by */}
      <section className="py-14 sm:py-20 bg-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white via-transparent to-transparent pointer-events-none" />
        <div className="container mx-auto px-4 md:px-8">
          <motion.div
            className="text-center mb-12"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
          >
            <h2 className="text-3xl sm:text-4xl font-serif font-bold mb-3">
              Aroma is Guided by the Following Values
            </h2>
            <p className="text-white/75 max-w-xl mx-auto">
              Our core values form the foundation of everything we do at Aroma.
            </p>
          </motion.div>
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
          >
            {[
              {
                icon: "🤝",
                label: "Teamwork",
                desc: "Collaborative spirit in every endeavour.",
              },
              {
                icon: "🌍",
                label: "Social Responsibility",
                desc: "Contributing positively to society.",
              },
              {
                icon: "💪",
                label: "Empowerment",
                desc: "Building confidence and capability.",
              },
              {
                icon: "📈",
                label: "Continuous Improvement",
                desc: "Always striving to be better.",
              },
              {
                icon: "⚖️",
                label: "Integrity",
                desc: "Honesty and ethics in all actions.",
              },
            ].map((v, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="bg-white/10 hover:bg-white/20 transition-colors rounded-2xl p-6 text-center cursor-default"
              >
                <div className="text-4xl mb-3">{v.icon}</div>
                <h4 className="font-bold text-secondary text-lg mb-2">
                  {v.label}
                </h4>
                <p className="text-white/70 text-sm leading-relaxed">
                  {v.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section
        id="vision-mission"
        className="py-16 sm:py-20 bg-background scroll-mt-24"
      >
        <div className="container mx-auto px-4 md:px-8">
          <motion.div
            className="text-center mb-14"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
          >
            <span className="text-secondary font-bold tracking-widest uppercase text-xs sm:text-sm">
              Our Foundation
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-primary mt-2">
              Vision &amp; Mission
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            {[
              {
                icon: <Compass className="h-8 w-8 text-secondary" />,
                label: "Our Vision",
                title: "Shaping a Centre of Excellence",
                text: "To establish and develop Aroma as an academic center where the blend of Science and Management stands as the bedrock in the pursuit of the national goal of career building.",
                color: "bg-secondary/10 border-secondary/30",
              },
              {
                icon: <Target className="h-8 w-8 text-primary" />,
                label: "Our Mission",
                title: "International Standard Education",
                text: "Aroma undertakes the mission of providing international standard education with an excellent learning environment and proper individual care by a highly qualified, devoted and self-motivated teaching team.",
                color: "bg-primary/5 border-primary/20",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={i === 0 ? fadeLeft : fadeRight}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOptions}
                className={`rounded-2xl border-2 ${item.color} p-8 space-y-4`}
              >
                <div className="flex items-center gap-3">
                  {item.icon}
                  <span className="font-bold uppercase tracking-widest text-xs text-muted-foreground">
                    {item.label}
                  </span>
                </div>
                <h3 className="text-2xl font-serif font-bold text-primary">
                  {item.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed text-base">
                  {item.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Aroma */}
      <section
        id="why-aroma"
        className="py-16 sm:py-20 bg-muted/40 border-y border-border scroll-mt-24"
      >
        <div className="container mx-auto px-4 md:px-8">
          <motion.div
            className="text-center mb-14"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
          >
            <span className="text-secondary font-bold tracking-widest uppercase text-xs sm:text-sm">
              Our Advantages
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-primary mt-2">
              Why Choose Aroma?
            </h2>
            <p className="text-muted-foreground mt-3 max-w-2xl mx-auto">
              Here's what makes Aroma the preferred choice for students across
              Chitwan and beyond.
            </p>
          </motion.div>
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
          >
            {[
              {
                emoji: "🏫",
                title: "Heart of the City",
                desc: "Conveniently located at Balmandir Road, Bharatpur — easily accessible from all parts of Chitwan.",
              },
              {
                emoji: "👩‍🏫",
                title: "Expert Faculty",
                desc: "Highly qualified, devoted and self-motivated teachers committed to individual student growth.",
              },
              {
                emoji: "🔬",
                title: "Modern Laboratories",
                desc: "Fully equipped Chemistry, Biology, and Physics labs for practical, hands-on learning.",
              },
              {
                emoji: "🏆",
                title: "Proven Track Record",
                desc: "Consistent top performers in IOE, IOM, MBBS and national scholarship examinations year after year.",
              },
              {
                emoji: "🎓",
                title: "All Three Streams",
                desc: "Offering Science, Management and Hotel Management — catering to diverse career aspirations.",
              },
              {
                emoji: "🌐",
                title: "Global Exposure",
                desc: "Alumni thriving in top institutions worldwide — from IIT India to international medical colleges.",
              },
              {
                emoji: "🚌",
                title: "Transportation",
                desc: "School transport service available covering major routes across Bharatpur and surrounding areas.",
              },
              {
                emoji: "⚽",
                title: "Sports & Activities",
                desc: "Comprehensive sports facilities and extracurricular programs for holistic student development.",
              },
              {
                emoji: "🤝",
                title: "Inclusive Environment",
                desc: "A welcoming, inclusive community that nurtures every student's unique potential and aspirations.",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={scaleIn}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-shadow border border-border/50"
              >
                <div className="text-3xl mb-3">{item.emoji}</div>
                <h4 className="font-bold text-primary text-lg mb-2">
                  {item.title}
                </h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Message from Chairman */}
      <section
        id="chairman"
        className="py-16 sm:py-20 bg-background scroll-mt-24"
      >
        <div className="container mx-auto px-4 md:px-8">
          <motion.div
            className="text-center mb-12"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
          >
            <span className="text-secondary font-bold tracking-widest uppercase text-xs sm:text-sm">
              Leadership
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-primary mt-2">
              Message from the Chairman
            </h2>
          </motion.div>
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-center max-w-5xl mx-auto">
            <motion.div
              className="flex flex-col items-center gap-4 shrink-0"
              variants={fadeLeft}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOptions}
            >
              <div className="relative">
                <div className="absolute -inset-3 bg-secondary/20 rounded-full" />
                <img
                  src={chairmanImg}
                  alt="Chairman"
                  className="relative w-40 h-40 sm:w-52 sm:h-52 rounded-full object-cover border-4 border-white shadow-2xl"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      "https://www.aromaschool.edu.np/wp-content/uploads/2020/09/Photos-of-Managment11-min1.jpg";
                  }}
                />
              </div>
              <div className="text-center">
                <h3 className="font-bold text-primary text-xl">
                  Shyam Prasad Dhakal
                </h3>
                <p className="text-secondary font-semibold text-sm">
                  Chairman, Aroma EHSS
                </p>
              </div>
            </motion.div>
            <motion.div
              className="space-y-5"
              variants={fadeRight}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOptions}
            >
              <Quote className="h-10 w-10 text-secondary/40" />
              <p className="text-muted-foreground leading-relaxed text-base sm:text-lg">
                When Aroma was established in 2054 B.S., our vision was clear —
                to create an institution that would bridge the gap between
                quality education and the aspirations of students in the Chitwan
                region. Over the years, we have grown not just in size, but in
                purpose and impact.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Today, Aroma stands as a testament to what dedication, teamwork
                and a commitment to excellence can achieve. Our students
                consistently rank among the top performers nationally, and our
                alumni are making us proud in every corner of the world. We
                remain committed to our founding mission: providing an education
                that is not just academic, but truly transformative.
              </p>
              <p className="text-primary font-semibold italic">
                — I invite you to be part of the Aroma family and experience
                education par excellence.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Message from Principal */}
      <section
        id="principal"
        className="py-16 sm:py-20 bg-muted/40 border-y border-border scroll-mt-24"
      >
        <div className="container mx-auto px-4 md:px-8">
          <motion.div
            className="text-center mb-12"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
          >
            <span className="text-secondary font-bold tracking-widest uppercase text-xs sm:text-sm">
              Principal's Note
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-primary mt-2">
              Message from the Principal
            </h2>
          </motion.div>
          <div className="flex flex-col lg:flex-row-reverse gap-10 lg:gap-16 items-center max-w-5xl mx-auto">
            <motion.div
              className="flex flex-col items-center gap-4 shrink-0"
              variants={fadeRight}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOptions}
            >
              <div className="relative">
                <div className="absolute -inset-3 bg-primary/10 rounded-full" />
                <img
                  src={principalImg}
                  alt="Principal"
                  className="relative w-40 h-40 sm:w-52 sm:h-52 rounded-full object-cover border-4 border-white shadow-2xl"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      "https://www.aromaschool.edu.np/wp-content/uploads/2020/08/image-010-1024x631.jpg";
                  }}
                />
              </div>
              <div className="text-center">
                <h3 className="font-bold text-primary text-xl">
                  Narayan Prasad Poudel
                </h3>
                <p className="text-secondary font-semibold text-sm">
                  Principal, Aroma EHSS
                </p>
              </div>
            </motion.div>
            <motion.div
              className="space-y-5"
              variants={fadeLeft}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOptions}
            >
              <Quote className="h-10 w-10 text-primary/20" />
              <p className="text-muted-foreground leading-relaxed text-base sm:text-lg">
                Education at Aroma is a holistic journey. We don't merely teach
                subjects — we build character, ignite curiosity, and empower
                young minds to face the world with confidence and competence.
                Every student who walks through our doors is a unique
                individual, and our faculty is dedicated to unlocking their
                fullest potential.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our results speak for themselves — year after year, Aroma
                graduates secure scholarships and placements at the nation's top
                institutions in medicine, engineering, and beyond. But what
                makes me truly proud is seeing our students grow into
                responsible, compassionate citizens. That is the real measure of
                our success.
              </p>
              <ul className="space-y-2 pt-2">
                {[
                  "Personalised attention to each student",
                  "Regular assessments and feedback",
                  "Strong parent-teacher communication",
                  "Career counselling and guidance",
                ].map((item, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-2 text-sm text-foreground"
                  >
                    <CheckCircle2 className="h-4 w-4 text-secondary shrink-0" />{" "}
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What Our Students Say */}
      <section className="py-16 sm:py-20 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div
            className="text-center mb-14"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
          >
            <span className="text-secondary font-bold tracking-widest uppercase text-xs sm:text-sm">
              Testimonials
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-primary mt-2">
              What Our Students Say
            </h2>
            <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
              Hear from the achievers who built their foundation at Aroma.
            </p>
          </motion.div>
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
          >
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className="bg-white rounded-2xl border border-border shadow-sm hover:shadow-xl transition-shadow p-6 sm:p-7 flex flex-col gap-4"
              >
                <div className="flex items-center gap-1 text-secondary">
                  {[...Array(5)].map((_, s) => (
                    <Star key={s} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed flex-1 italic">
                  "{t.quote}"
                </p>
                <div className="flex items-center gap-3 pt-2 border-t border-border/50">
                  <img
                    src={t.img}
                    alt={t.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-secondary/30 shrink-0"
                    onError={(e) => {
                      const el = e.target as HTMLImageElement;
                      el.style.display = "none";
                    }}
                  />
                  <div>
                    <h4 className="font-bold text-primary text-sm">{t.name}</h4>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                    <p className="text-xs text-secondary font-semibold">
                      {t.batch}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Faculty Section */}
      <section
        id="faculty"
        className="py-16 sm:py-20 bg-muted/40 border-t border-border scroll-mt-24"
      >
        <div className="container mx-auto px-4 md:px-8">
          <motion.div
            className="text-center mb-14"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
          >
            <span className="text-secondary font-bold tracking-widest uppercase text-xs sm:text-sm">
              Our Team
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-primary mt-2">
              Faculties &amp; Staff
            </h2>
            <p className="text-muted-foreground mt-3 max-w-2xl mx-auto">
              Our educators are mentors, guides, and facilitators of learning
              who are passionate about their students' success.
            </p>
          </motion.div>

          {isLoading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="h-10 w-10 animate-spin text-primary" />
            </div>
          ) : !teachers || teachers.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              Faculty information is currently being updated.
            </div>
          ) : (
            <motion.div
              className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOptions}
            >
              {teachers.map((teacher) => (
                <motion.div
                  key={teacher.id}
                  variants={scaleIn}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                >
                  <Card className="border-none shadow-md hover:shadow-xl transition-shadow overflow-hidden group h-full">
                    <div className="h-28 bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center relative overflow-hidden">
                      <motion.div
                        className="h-16 w-16 rounded-full bg-white/20 flex items-center justify-center"
                        whileHover={{ scale: 1.1 }}
                      >
                        <GraduationCap className="h-8 w-8 text-white" />
                      </motion.div>
                    </div>
                    <CardContent className="p-5 text-center -mt-8 relative z-10">
                      <div className="h-16 w-16 mx-auto rounded-full bg-white border-4 border-white shadow-lg flex items-center justify-center text-xl font-bold text-primary mb-3">
                        {teacher.name.charAt(0)}
                      </div>
                      <h3 className="text-lg font-bold text-primary mb-0.5">
                        {teacher.name}
                      </h3>
                      {teacher.role === "head" && (
                        <span className="inline-block text-xs bg-secondary/20 text-secondary font-bold px-2 py-0.5 rounded-full mb-1">
                          Head Admin
                        </span>
                      )}
                      <p className="text-secondary font-semibold text-sm mb-2">
                        {teacher.subject || "Faculty Member"}
                      </p>
                      {teacher.qualification && (
                        <p className="text-xs text-muted-foreground mb-2">
                          {teacher.qualification}
                        </p>
                      )}
                      {teacher.bio && (
                        <p className="text-xs text-muted-foreground line-clamp-2">
                          {teacher.bio}
                        </p>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}
