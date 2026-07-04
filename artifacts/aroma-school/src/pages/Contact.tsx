import React from "react";
import { useSubmitContact } from "@workspace/api-client-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  Loader2,
  CheckCircle2,
} from "lucide-react";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().optional(),
  subject: z.string().min(5, "Subject must be at least 5 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export default function Contact() {
  const submitContact = useSubmitContact();
  const { toast } = useToast();
  const [isSubmitted, setIsSubmitted] = React.useState(false);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = (data: ContactFormValues) => {
    submitContact.mutate(
      { data },
      {
        onSuccess: () => {
          setIsSubmitted(true);
          toast({
            title: "Message Sent",
            description:
              "Thank you for reaching out. We'll get back to you soon.",
          });
        },
        onError: (err: any) => {
          toast({
            title: "Sending Failed",
            description: err.error || "Please try again later.",
            variant: "destructive",
          });
        },
      },
    );
  };

  return (
    <div className="flex flex-col min-h-screen pb-24">
      {/* Header */}
      <section className="bg-muted/30 pt-20 pb-16 text-center px-4 border-b border-border">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">
          Contact Us
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
          We're here to answer any questions you may have. Reach out to us and
          we'll respond as soon as we can.
        </p>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Info & Map */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-serif font-bold text-primary mb-6">
                  Get In Touch
                </h2>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="flex items-start gap-4">
                    <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <MapPin className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-primary mb-1">
                        Our Location
                      </h4>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        Balmandir Road, Bharatpur-10
                        <br />
                        Chitwan, Nepal
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <Phone className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-primary mb-1">
                        Phone Number
                      </h4>
                      <p className="text-muted-foreground text-sm">
                        <a
                          href="tel:+97756595593"
                          className="hover:text-primary transition-colors"
                        >
                          056-595593 / 595993 (Science)
                        </a>
                        <br />
                        <a
                          href="tel:+97756595545"
                          className="hover:text-primary transition-colors"
                        >
                          056-595545 (Management)
                        </a>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <Mail className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-primary mb-1">
                        Email Address
                      </h4>
                      <p className="text-muted-foreground text-sm">
                        <a
                          href="mailto:aromachitwan@gmail.com"
                          className="hover:text-primary transition-colors"
                        >
                          aromachitwan@gmail.com
                        </a>
                        <br />
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <Clock className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-primary mb-1">
                        Working Hours
                      </h4>
                      <p className="text-muted-foreground text-sm">
                        Mon - Fri: 10 AM to 5 PM
                        <br />
                        Saturday/Sunday: Closed
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Google Maps Embed */}
              <div className="w-full h-[320px] rounded-xl overflow-hidden border border-border shadow-md">
                <iframe
                  title="Aroma School Location"
                  src="https://maps.google.com/maps?q=27.6756054,84.4318663&z=17&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <a
                href="https://maps.app.goo.gl/HKnPCKXqzEoeD6ce6"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
              >
                <MapPin className="h-4 w-4" />
                Open in Google Maps ↗
              </a>
            </div>

            {/* Form */}
            <div>
              <Card className="border-none shadow-2xl bg-white h-full">
                <CardContent className="p-8 md:p-10">
                  <h3 className="text-2xl font-serif font-bold text-primary mb-6">
                    Send us a Message
                  </h3>

                  {isSubmitted ? (
                    <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12">
                      <div className="h-20 w-20 bg-green-100 rounded-full flex items-center justify-center">
                        <CheckCircle2 className="h-10 w-10 text-green-600" />
                      </div>
                      <h4 className="text-xl font-bold text-primary">
                        Message Sent Successfully!
                      </h4>
                      <p className="text-muted-foreground">
                        We appreciate you contacting us. One of our staff
                        members will get back to you shortly.
                      </p>
                      <Button
                        onClick={() => {
                          setIsSubmitted(false);
                          form.reset();
                        }}
                        variant="outline"
                        className="mt-4"
                      >
                        Send Another Message
                      </Button>
                    </div>
                  ) : (
                    <Form {...form}>
                      <form
                        onSubmit={form.handleSubmit(onSubmit)}
                        className="space-y-6"
                      >
                        <div className="grid md:grid-cols-2 gap-6">
                          <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Your Name</FormLabel>
                                <FormControl>
                                  <Input
                                    placeholder="Ram Bahadur"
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
                            name="email"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Email Address</FormLabel>
                                <FormControl>
                                  <Input
                                    type="email"
                                    placeholder="ram@example.com"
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
                            name="phone"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Phone Number (Optional)</FormLabel>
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
                          <FormField
                            control={form.control}
                            name="subject"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Subject</FormLabel>
                                <FormControl>
                                  <Input
                                    placeholder="General Inquiry"
                                    className="bg-muted/30"
                                    {...field}
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>

                        <FormField
                          control={form.control}
                          name="message"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Message</FormLabel>
                              <FormControl>
                                <Textarea
                                  placeholder="How can we help you?"
                                  className="min-h-[150px] bg-muted/30 resize-y"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <Button
                          type="submit"
                          className="w-full h-12 text-base font-bold bg-primary hover:bg-primary/90 text-white rounded-md mt-4"
                          disabled={submitContact.isPending}
                        >
                          {submitContact.isPending ? (
                            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                          ) : (
                            <Send className="mr-2 h-5 w-5" />
                          )}
                          Send Message
                        </Button>
                      </form>
                    </Form>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
