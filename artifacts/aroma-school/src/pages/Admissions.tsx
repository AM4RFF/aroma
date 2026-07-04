import React from "react";
import { useSubmitAdmission } from "@workspace/api-client-react";
import { useQuery } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import {
  CheckCircle2,
  Loader2,
  FileText,
  Calendar,
  School,
  User,
  XCircle,
} from "lucide-react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

const admissionSchema = z.object({
  studentName: z.string().min(2, "Student name must be at least 2 characters"),
  guardianName: z
    .string()
    .min(2, "Guardian name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  grade: z.string().min(1, "Please select a grade"),
  dateOfBirth: z.string().optional(),
  address: z.string().optional(),
  previousSchool: z.string().optional(),
  message: z.string().optional(),
});

type AdmissionFormValues = z.infer<typeof admissionSchema>;

export default function Admissions() {
  const submitAdmission = useSubmitAdmission();
  const { toast } = useToast();
  const [isSubmitted, setIsSubmitted] = React.useState(false);

  const { data: admissionsOpen, isLoading: settingLoading } = useQuery({
    queryKey: ["settings", "admissions_open"],
    queryFn: async () => {
      const res = await fetch("/api/settings/admissions_open");
      const json = await res.json();
      return json.value !== "false";
    },
  });

  const form = useForm<AdmissionFormValues>({
    resolver: zodResolver(admissionSchema),
    defaultValues: {
      studentName: "",
      guardianName: "",
      email: "",
      phone: "",
      grade: "",
      dateOfBirth: "",
      address: "",
      previousSchool: "",
      message: "",
    },
  });

  const onSubmit = (data: AdmissionFormValues) => {
    submitAdmission.mutate(
      { data },
      {
        onSuccess: () => {
          setIsSubmitted(true);
          toast({
            title: "Application Submitted",
            description:
              "We have received your application. We will contact you soon.",
          });
        },
        onError: (err: any) => {
          toast({
            title: "Submission Failed",
            description: err.error || "Please try again later.",
            variant: "destructive",
          });
        },
      },
    );
  };

  const steps = [
    {
      title: "Submit Application",
      desc: "Fill out the online form below with accurate details.",
    },
    {
      title: "Document Verification",
      desc: "Submit required documents to the school administration.",
    },
    {
      title: "Entrance Assessment",
      desc: "Student takes a basic aptitude test.",
    },
    {
      title: "Interview",
      desc: "Meeting with the principal and academic coordinator.",
    },
    {
      title: "Enrollment",
      desc: "Finalize admission with fee payment and registration.",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen pb-24 bg-muted/10">
      {/* Header */}
      <section className="bg-primary pt-24 pb-32 text-center px-4">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
          Admissions
        </h1>
        <p className="text-white/80 max-w-2xl mx-auto text-lg">
          Take the first step towards a brighter future. Join the Aroma family.
        </p>
      </section>

      <div className="container mx-auto px-4 md:px-8 -mt-20">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Form Column */}
          <div className="lg:w-2/3 w-full">
            <Card className="border-none shadow-xl bg-white relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-2 bg-secondary"></div>

              {/* Admissions Closed State */}
              {!settingLoading && admissionsOpen === false ? (
                <CardContent className="p-12 text-center">
                  <div className="h-24 w-24 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <XCircle className="h-12 w-12 text-red-500" />
                  </div>
                  <h2 className="text-3xl font-serif font-bold text-primary mb-4">
                    Admissions Currently Closed
                  </h2>
                  <p className="text-muted-foreground text-lg mb-8 max-w-md mx-auto">
                    We are not accepting new applications at this time. Please
                    check back later or contact us for more information about
                    the next admission cycle.
                  </p>
                  <a href="/contact">
                    <Button className="bg-primary hover:bg-primary/90 text-white rounded-full px-8">
                      Contact Us for Updates
                    </Button>
                  </a>
                </CardContent>
              ) : isSubmitted ? (
                <CardContent className="p-12 text-center">
                  <div className="h-24 w-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="h-12 w-12 text-green-600" />
                  </div>
                  <h2 className="text-3xl font-serif font-bold text-primary mb-4">
                    Application Received!
                  </h2>
                  <p className="text-muted-foreground text-lg mb-8 max-w-md mx-auto">
                    Thank you for applying to Aroma English Secondary School.
                    Our admissions team will review your application and contact
                    you within 2-3 business days.
                  </p>
                  <Button
                    onClick={() => {
                      setIsSubmitted(false);
                      form.reset();
                    }}
                    variant="outline"
                    className="border-primary text-primary"
                  >
                    Submit Another Application
                  </Button>
                </CardContent>
              ) : (
                <>
                  <CardHeader className="p-8 pb-4">
                    <CardTitle className="text-2xl font-serif text-primary">
                      Online Application Form
                    </CardTitle>
                    <CardDescription className="text-base">
                      Please fill in all required fields marked with an asterisk
                      (*).
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-8 pt-0">
                    <Form {...form}>
                      <form
                        onSubmit={form.handleSubmit(onSubmit)}
                        className="space-y-6"
                      >
                        <div className="grid md:grid-cols-2 gap-6">
                          <FormField
                            control={form.control}
                            name="studentName"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Student's Full Name *</FormLabel>
                                <FormControl>
                                  <div className="relative">
                                    <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                    <Input
                                      placeholder="Ram Bahadur Poudel"
                                      className="pl-9 bg-muted/30"
                                      {...field}
                                    />
                                  </div>
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />

                          <FormField
                            control={form.control}
                            name="guardianName"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Guardian's Full Name *</FormLabel>
                                <FormControl>
                                  <div className="relative">
                                    <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                    <Input
                                      placeholder="Shyam Bahadur Poudel"
                                      className="pl-9 bg-muted/30"
                                      {...field}
                                    />
                                  </div>
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                          <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Email Address *</FormLabel>
                                <FormControl>
                                  <Input
                                    type="email"
                                    placeholder="email@example.com"
                                    className="bg-muted/30"
                                    {...field}
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />

                          <FormField
                            control={form.control}
                            name="phone"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Phone Number *</FormLabel>
                                <FormControl>
                                  <Input
                                    type="tel"
                                    placeholder="+977 9800000000"
                                    className="bg-muted/30"
                                    {...field}
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                          <FormField
                            control={form.control}
                            name="grade"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Applying For Grade *</FormLabel>
                                <Select
                                  onValueChange={field.onChange}
                                  defaultValue={field.value}
                                >
                                  <FormControl>
                                    <SelectTrigger className="bg-muted/30">
                                      <SelectValue placeholder="Select a grade" />
                                    </SelectTrigger>
                                  </FormControl>
                                  <SelectContent>
                                    <SelectItem value="playgroup">
                                      Playgroup / Nursery
                                    </SelectItem>
                                    <SelectItem value="lkg">LKG</SelectItem>
                                    <SelectItem value="ukg">UKG</SelectItem>
                                    <SelectItem value="1">Grade 1</SelectItem>
                                    <SelectItem value="2">Grade 2</SelectItem>
                                    <SelectItem value="3">Grade 3</SelectItem>
                                    <SelectItem value="4">Grade 4</SelectItem>
                                    <SelectItem value="5">Grade 5</SelectItem>
                                    <SelectItem value="6">Grade 6</SelectItem>
                                    <SelectItem value="7">Grade 7</SelectItem>
                                    <SelectItem value="8">Grade 8</SelectItem>
                                    <SelectItem value="9">Grade 9</SelectItem>
                                    <SelectItem value="10">Grade 10</SelectItem>
                                    <SelectItem value="11-science">
                                      Grade 11 (Science)
                                    </SelectItem>
                                    <SelectItem value="11-mgmt">
                                      Grade 11 (Management)
                                    </SelectItem>
                                  </SelectContent>
                                </Select>
                                <FormMessage />
                              </FormItem>
                            )}
                          />

                          <FormField
                            control={form.control}
                            name="dateOfBirth"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Date of Birth</FormLabel>
                                <FormControl>
                                  <div className="relative">
                                    <Calendar className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                    <Input
                                      type="date"
                                      className="pl-9 bg-muted/30"
                                      {...field}
                                    />
                                  </div>
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>

                        <FormField
                          control={form.control}
                          name="address"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Residential Address</FormLabel>
                              <FormControl>
                                <Input
                                  placeholder="Street, City, District"
                                  className="bg-muted/30"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="previousSchool"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Previous School Attended</FormLabel>
                              <FormControl>
                                <div className="relative">
                                  <School className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                  <Input
                                    placeholder="Name of previous school"
                                    className="pl-9 bg-muted/30"
                                    {...field}
                                  />
                                </div>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="message"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Any Additional Information?</FormLabel>
                              <FormControl>
                                <Textarea
                                  placeholder="Medical conditions, special needs, or any other notes."
                                  className="min-h-[100px] bg-muted/30"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <Button
                          type="submit"
                          className="w-full h-12 text-base font-bold bg-primary hover:bg-primary/90 text-white rounded-full mt-4"
                          disabled={submitAdmission.isPending}
                        >
                          {submitAdmission.isPending ? (
                            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                          ) : (
                            <FileText className="mr-2 h-5 w-5" />
                          )}
                          Submit Application
                        </Button>
                      </form>
                    </Form>
                  </CardContent>
                </>
              )}
            </Card>
          </div>

          {/* Info Column */}
          <div className="lg:w-1/3 w-full space-y-8">
            <Card className="border-none shadow-md bg-primary text-white">
              <CardHeader>
                <CardTitle className="font-serif text-xl text-white">
                  Admission Process
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {steps.map((step, idx) => (
                    <div key={idx} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="h-8 w-8 rounded-full bg-secondary text-primary font-bold flex items-center justify-center shrink-0">
                          {idx + 1}
                        </div>
                        {idx !== steps.length - 1 && (
                          <div className="w-0.5 h-full bg-white/20 my-1"></div>
                        )}
                      </div>
                      <div className="pb-4">
                        <h4 className="font-bold text-white mb-1">
                          {step.title}
                        </h4>
                        <p className="text-white/70 text-sm">{step.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-md bg-white">
              <CardHeader>
                <CardTitle className="font-serif text-xl text-primary">
                  Required Documents
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2 text-muted-foreground text-sm">
                    <CheckCircle2 className="h-4 w-4 text-secondary" />{" "}
                    Completed application form
                  </li>
                  <li className="flex items-center gap-2 text-muted-foreground text-sm">
                    <CheckCircle2 className="h-4 w-4 text-secondary" /> Copy of
                    Birth Certificate
                  </li>
                  <li className="flex items-center gap-2 text-muted-foreground text-sm">
                    <CheckCircle2 className="h-4 w-4 text-secondary" /> Previous
                    academic transcripts
                  </li>
                  <li className="flex items-center gap-2 text-muted-foreground text-sm">
                    <CheckCircle2 className="h-4 w-4 text-secondary" /> Transfer
                    Certificate
                  </li>
                  <li className="flex items-center gap-2 text-muted-foreground text-sm">
                    <CheckCircle2 className="h-4 w-4 text-secondary" /> 4
                    passport-sized photographs
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
