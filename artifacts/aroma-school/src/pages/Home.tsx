import React from 'react';
import { Link } from 'wouter';
import { ArrowRight, CheckCircle2, GraduationCap, Users, BookOpen, Trophy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
const heroCampusImg = "https://www.aromaschool.edu.np/wp-content/uploads/layerslider/NNEEWW/image-000-1-scaled.jpg";
const aboutStudentsImg = "https://www.aromaschool.edu.np/wp-content/uploads/2020/08/image-010-1024x631.jpg";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      
      {/* Hero Section */}
      <section className="relative w-full h-[85vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroCampusImg} 
            alt="Aroma Campus" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-primary/70 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent" />
        </div>
        
        <div className="container relative z-10 mx-auto px-4 md:px-8 text-center text-white mt-16">
          <div className="inline-block mb-6 px-4 py-1.5 rounded-full bg-secondary/20 border border-secondary/30 backdrop-blur-md">
            <span className="text-secondary font-semibold text-sm tracking-widest uppercase">Education par Excellence</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 leading-tight max-w-4xl mx-auto drop-shadow-lg">
            Shaping Leaders of <span className="text-secondary">Tomorrow</span>
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
            Aroma English Secondary School offers a transformative educational experience in the heart of Kathmandu, preparing students for global success.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/admissions">
              <Button size="lg" className="bg-secondary text-primary hover:bg-secondary/90 font-bold text-base px-8 h-14 rounded-full w-full sm:w-auto shadow-xl shadow-secondary/20 transition-all hover:scale-105">
                Apply Now
              </Button>
            </Link>
            <Link href="/programs">
              <Button size="lg" variant="outline" className="text-primary bg-white hover:bg-white/90 font-semibold border-white/20 text-base px-8 h-14 rounded-full w-full sm:w-auto backdrop-blur-sm transition-all hover:scale-105">
                Explore Programs <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white border-b border-border relative z-20 -mt-10 mx-4 md:mx-12 rounded-xl shadow-xl">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-border">
            <div className="text-center px-4">
              <h3 className="text-4xl font-serif font-bold text-primary mb-2">25+</h3>
              <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Years of Excellence</p>
            </div>
            <div className="text-center px-4">
              <h3 className="text-4xl font-serif font-bold text-primary mb-2">1.5k</h3>
              <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Enrolled Students</p>
            </div>
            <div className="text-center px-4">
              <h3 className="text-4xl font-serif font-bold text-primary mb-2">120+</h3>
              <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Expert Teachers</p>
            </div>
            <div className="text-center px-4">
              <h3 className="text-4xl font-serif font-bold text-primary mb-2">100%</h3>
              <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Success Rate</p>
            </div>
          </div>
        </div>
      </section>

      {/* Welcome Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <div className="relative">
                <img 
                  src={aboutStudentsImg} 
                  alt="Students studying" 
                  className="rounded-2xl shadow-2xl w-full object-cover h-[500px]"
                />
                <div className="absolute -bottom-8 -right-8 bg-primary text-white p-8 rounded-xl shadow-xl max-w-xs hidden md:block">
                  <Trophy className="h-10 w-10 text-secondary mb-4" />
                  <h4 className="font-serif text-xl font-bold mb-2">Top Ranked</h4>
                  <p className="text-sm text-white/80">Recognized as one of the top 10 secondary schools in Nepal by the Ministry of Education.</p>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2">
              <h4 className="text-secondary font-bold tracking-widest uppercase text-sm mb-3">Welcome to Aroma</h4>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6 leading-tight">
                A Tradition of <br/>Academic Excellence.
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                At Aroma English Secondary School, we believe in nurturing not just the intellect, but the character of every student. Our holistic approach to education ensures that our graduates are well-rounded, responsible global citizens.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  "State-of-the-art academic facilities",
                  "Comprehensive extracurricular programs",
                  "Dedicated and experienced faculty",
                  "Focus on moral and ethical development"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="h-6 w-6 text-secondary shrink-0" />
                    <span className="text-primary font-medium">{item}</span>
                  </li>
                ))}
              </ul>
              <Link href="/about">
                <Button className="rounded-full px-8 bg-primary hover:bg-primary/90 text-white">
                  Discover Our Story
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Overview */}
      <section className="py-24 bg-muted/30 border-t border-border">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h4 className="text-secondary font-bold tracking-widest uppercase text-sm mb-3">Our Academics</h4>
            <h2 className="text-4xl font-serif font-bold text-primary mb-6">Comprehensive Programs</h2>
            <p className="text-muted-foreground text-lg">We offer a robust curriculum designed to challenge students and prepare them for higher education and beyond.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-none shadow-lg hover:shadow-xl transition-shadow bg-white overflow-hidden group">
              <div className="h-3 bg-secondary"></div>
              <CardContent className="p-8">
                <div className="h-14 w-14 rounded-full bg-primary/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <BookOpen className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-primary mb-3">Primary Level</h3>
                <p className="text-muted-foreground mb-6 line-clamp-3">Laying a strong foundation in core subjects while encouraging curiosity and a love for learning in young minds.</p>
                <Link href="/programs" className="text-secondary font-bold hover:text-primary transition-colors inline-flex items-center">
                  Learn More <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg hover:shadow-xl transition-shadow bg-white overflow-hidden group relative transform md:-translate-y-4">
              <div className="h-3 bg-primary"></div>
              <CardContent className="p-8">
                <div className="h-14 w-14 rounded-full bg-primary/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Users className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-primary mb-3">Lower Secondary</h3>
                <p className="text-muted-foreground mb-6 line-clamp-3">Developing critical thinking and analytical skills through an expanded curriculum and interactive methodologies.</p>
                <Link href="/programs" className="text-primary font-bold hover:text-secondary transition-colors inline-flex items-center">
                  Learn More <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg hover:shadow-xl transition-shadow bg-white overflow-hidden group">
              <div className="h-3 bg-accent"></div>
              <CardContent className="p-8">
                <div className="h-14 w-14 rounded-full bg-primary/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <GraduationCap className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-primary mb-3">Secondary (+2)</h3>
                <p className="text-muted-foreground mb-6 line-clamp-3">Rigorous academic preparation for board exams with specialized streams in Science and Management.</p>
                <Link href="/programs" className="text-accent font-bold hover:text-primary transition-colors inline-flex items-center">
                  Learn More <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
        <div className="container mx-auto px-4 md:px-8 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Ready to Join Aroma?</h2>
          <p className="text-lg text-white/80 max-w-2xl mx-auto mb-10">
            Admissions are now open for the upcoming academic session. Secure your child's future at one of Nepal's leading educational institutions.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/admissions">
              <Button size="lg" className="bg-secondary text-primary hover:bg-secondary/90 font-bold rounded-full px-8 h-14 w-full sm:w-auto">
                Start Application
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="border-white text-primary bg-white hover:bg-white/90 font-bold rounded-full px-8 h-14 w-full sm:w-auto">
                Contact Admissions
              </Button>
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
