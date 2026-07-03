import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { useListTeachers } from '@workspace/api-client-react';
import { BookOpen, Target, Heart, GraduationCap, Award, Compass, Loader2 } from 'lucide-react';
import aboutStudentsImg from "@assets/generated_images/about-students.jpg";
import heroCampusImg from "@assets/generated_images/hero-campus.jpg";

export default function About() {
  const { data: teachers, isLoading } = useListTeachers();

  return (
    <div className="flex flex-col min-h-screen pb-24">
      {/* Hero Section */}
      <section className="relative w-full h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden bg-primary">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroCampusImg} 
            alt="Campus" 
            className="w-full h-full object-cover opacity-30 mix-blend-luminosity"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-transparent" />
        </div>
        <div className="container relative z-10 mx-auto px-4 text-center text-white">
          <h1 className="text-4xl md:text-6xl font-serif font-bold mb-4 drop-shadow-md">About Aroma School</h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto font-light">
            Dedicated to fostering academic excellence, critical thinking, and character development since our founding.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/20 text-secondary font-bold text-xs uppercase tracking-widest">
                <Target className="h-4 w-4" /> Our Mission
              </div>
              <h2 className="text-3xl font-serif font-bold text-primary">Empowering Minds, Inspiring Hearts</h2>
              <p className="text-muted-foreground leading-relaxed text-lg">
                To provide a stimulating and inclusive learning environment that empowers students to reach their full potential academically, socially, and emotionally, preparing them to be responsible and contributing members of a global society.
              </p>
              <ul className="space-y-3 mt-6">
                <li className="flex gap-3">
                  <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5"><div className="h-2 w-2 rounded-full bg-primary" /></div>
                  <span className="text-foreground">Fostering critical thinking and innovation</span>
                </li>
                <li className="flex gap-3">
                  <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5"><div className="h-2 w-2 rounded-full bg-primary" /></div>
                  <span className="text-foreground">Promoting ethical values and integrity</span>
                </li>
                <li className="flex gap-3">
                  <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5"><div className="h-2 w-2 rounded-full bg-primary" /></div>
                  <span className="text-foreground">Encouraging collaborative and experiential learning</span>
                </li>
              </ul>
            </div>
            
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary font-bold text-xs uppercase tracking-widest">
                <Compass className="h-4 w-4" /> Our Vision
              </div>
              <h2 className="text-3xl font-serif font-bold text-primary">A Legacy of Excellence</h2>
              <p className="text-muted-foreground leading-relaxed text-lg">
                To be a premier educational institution recognized for academic excellence, holistic development, and the cultivation of future leaders who will positively impact the world.
              </p>
              
              <div className="grid grid-cols-2 gap-4 mt-8">
                <Card className="border-none bg-muted/30 shadow-none">
                  <CardContent className="p-6">
                    <Heart className="h-8 w-8 text-secondary mb-3" />
                    <h4 className="font-bold text-primary mb-1">Compassion</h4>
                    <p className="text-sm text-muted-foreground">Nurturing empathy and kindness.</p>
                  </CardContent>
                </Card>
                <Card className="border-none bg-muted/30 shadow-none">
                  <CardContent className="p-6">
                    <Award className="h-8 w-8 text-secondary mb-3" />
                    <h4 className="font-bold text-primary mb-1">Excellence</h4>
                    <p className="text-sm text-muted-foreground">Striving for the highest standards.</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* History/Story section */}
      <section className="py-20 bg-muted/50 border-y border-border">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="lg:w-1/2 relative">
              <div className="absolute inset-0 bg-secondary transform -translate-x-4 translate-y-4 rounded-2xl"></div>
              <img src={aboutStudentsImg} alt="Students" className="relative rounded-2xl shadow-xl w-full h-[400px] object-cover" />
            </div>
            <div className="lg:w-1/2 space-y-6">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary">Our Journey</h2>
              <p className="text-muted-foreground leading-relaxed">
                Founded with a vision to provide quality education, Aroma English Secondary School has grown from a humble beginning into one of Kathmandu's most respected educational institutions. Over the past 25 years, we have continuously evolved our curriculum and methodologies to meet global standards while staying rooted in our rich cultural heritage.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Today, our alumni can be found excelling in various fields across the globe, a testament to the strong foundation they received during their formative years at Aroma.
              </p>
              <div className="pt-4 flex gap-8">
                <div>
                  <h4 className="text-4xl font-serif font-bold text-secondary">25+</h4>
                  <p className="text-sm font-semibold text-primary uppercase tracking-wider mt-1">Years History</p>
                </div>
                <div>
                  <h4 className="text-4xl font-serif font-bold text-secondary">10k+</h4>
                  <p className="text-sm font-semibold text-primary uppercase tracking-wider mt-1">Alumni Worldwide</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Faculty Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-serif font-bold text-primary mb-4">Our Dedicated Faculty</h2>
            <p className="text-lg text-muted-foreground">
              Our educators are more than just teachers; they are mentors, guides, and facilitators of learning who are passionate about their students' success.
            </p>
          </div>

          {isLoading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="h-10 w-10 animate-spin text-primary" />
            </div>
          ) : !teachers || teachers.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              Faculty information is currently being updated.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
              {teachers.map((teacher) => (
                <Card key={teacher.id} className="border-none shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
                  <div className="h-32 bg-primary/5 flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-primary opacity-0 group-hover:opacity-10 transition-opacity"></div>
                    <GraduationCap className="h-16 w-16 text-primary/20 group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  <CardContent className="p-6 text-center -mt-8 relative z-10">
                    <div className="h-20 w-20 mx-auto rounded-full bg-white p-1 shadow-md mb-4">
                      <div className="h-full w-full rounded-full bg-muted flex items-center justify-center text-xl font-bold text-primary">
                        {teacher.name.charAt(0)}
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-primary mb-1">{teacher.name}</h3>
                    <p className="text-secondary font-semibold text-sm mb-3">{teacher.subject || 'Faculty Member'}</p>
                    {teacher.qualification && (
                      <p className="text-xs text-muted-foreground mb-4">{teacher.qualification}</p>
                    )}
                    {teacher.bio && (
                      <p className="text-sm text-muted-foreground line-clamp-3">{teacher.bio}</p>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

    </div>
  );
}
