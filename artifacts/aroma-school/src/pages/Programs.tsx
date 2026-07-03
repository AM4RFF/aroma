import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { useListPrograms } from '@workspace/api-client-react';
import { Loader2, BookOpen, Clock, Layers, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'wouter';
import heroCampusImg from "@assets/generated_images/hero-campus.jpg";

export default function Programs() {
  const { data: programs, isLoading } = useListPrograms();

  return (
    <div className="flex flex-col min-h-screen pb-24 bg-muted/10">
      {/* Hero Section */}
      <section className="relative w-full h-[50vh] min-h-[350px] flex items-center justify-center overflow-hidden bg-primary">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroCampusImg} 
            alt="Programs" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary to-transparent" />
        </div>
        <div className="container relative z-10 mx-auto px-4 text-center text-white">
          <h1 className="text-4xl md:text-6xl font-serif font-bold mb-4">Academic Programs</h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto font-light">
            Comprehensive curricula designed to challenge and inspire students at every level of their educational journey.
          </p>
        </div>
      </section>

      {/* Programs Listing */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-8">
          
          {isLoading ? (
            <div className="flex justify-center py-20">
              <Loader2 className="h-12 w-12 animate-spin text-primary" />
            </div>
          ) : !programs || programs.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-2xl shadow-sm border border-border">
              <BookOpen className="h-16 w-16 text-muted-foreground mx-auto mb-4 opacity-50" />
              <h3 className="text-2xl font-serif font-bold text-primary mb-2">Programs Updating</h3>
              <p className="text-muted-foreground max-w-md mx-auto">
                We are currently updating our academic program information. Please check back later or contact admissions for details.
              </p>
              <div className="mt-6">
                <Link href="/contact">
                  <Button className="bg-primary text-white">Contact Us</Button>
                </Link>
              </div>
            </div>
          ) : (
            <div className="space-y-12">
              {programs.sort((a, b) => a.sortOrder - b.sortOrder).map((program, index) => (
                <Card key={program.id} className="overflow-hidden border-none shadow-xl bg-white hover:shadow-2xl transition-shadow duration-300">
                  <div className="flex flex-col md:flex-row">
                    
                    {/* Visual Indicator side */}
                    <div className="md:w-1/3 bg-primary/5 p-8 flex flex-col justify-center items-center text-center border-b md:border-b-0 md:border-r border-border/50 relative overflow-hidden">
                      <div className="absolute -right-8 -top-8 w-32 h-32 bg-primary/5 rounded-full blur-2xl"></div>
                      <div className="absolute -left-8 -bottom-8 w-32 h-32 bg-secondary/10 rounded-full blur-2xl"></div>
                      
                      <div className="h-20 w-20 bg-white rounded-full shadow-sm flex items-center justify-center mb-6 relative z-10">
                        {program.icon ? (
                          <span className="text-4xl">{program.icon}</span>
                        ) : (
                          <BookOpen className="h-8 w-8 text-primary" />
                        )}
                      </div>
                      <div className="inline-block px-4 py-1 rounded-full bg-primary text-primary-foreground text-xs font-bold uppercase tracking-wider mb-3 relative z-10">
                        {program.level}
                      </div>
                      <h2 className="text-2xl md:text-3xl font-serif font-bold text-primary relative z-10">{program.name}</h2>
                    </div>
                    
                    {/* Content side */}
                    <div className="md:w-2/3 p-8 flex flex-col">
                      <p className="text-muted-foreground text-lg leading-relaxed mb-8 flex-1">
                        {program.description || "A comprehensive curriculum tailored to the developmental needs of students at this stage."}
                      </p>
                      
                      <div className="grid sm:grid-cols-2 gap-6 mb-8 pt-6 border-t border-border">
                        {program.duration && (
                          <div className="flex items-start gap-3">
                            <Clock className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                            <div>
                              <h4 className="font-bold text-foreground text-sm">Duration</h4>
                              <p className="text-muted-foreground text-sm">{program.duration}</p>
                            </div>
                          </div>
                        )}
                        {program.subjects && (
                          <div className="flex items-start gap-3">
                            <Layers className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                            <div>
                              <h4 className="font-bold text-foreground text-sm">Key Subjects</h4>
                              <p className="text-muted-foreground text-sm">{program.subjects}</p>
                            </div>
                          </div>
                        )}
                      </div>
                      
                      <div className="mt-auto flex justify-end">
                        <Link href="/admissions">
                          <Button className="bg-primary hover:bg-primary/90 text-white font-semibold rounded-full px-6 group">
                            Apply for {program.name} 
                            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Call to action */}
      <section className="py-16 bg-white border-y border-border">
        <div className="container mx-auto px-4 text-center max-w-2xl">
          <h2 className="text-3xl font-serif font-bold text-primary mb-4">Not sure which program is right?</h2>
          <p className="text-muted-foreground mb-8 text-lg">
            Our admissions counselors are here to help you understand our curriculum and find the perfect fit for your child's educational journey.
          </p>
          <Link href="/contact">
            <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary/5 rounded-full px-8 font-bold">
              Speak with a Counselor
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
