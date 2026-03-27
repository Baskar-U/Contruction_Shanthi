import { motion } from "framer-motion";
import { Phone, MapPin, Mail, MessageCircle, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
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

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  phone: z.string().min(10, "Valid phone number is required"),
  location: z.string().min(2, "Location is required"),
  requirement: z.string().min(10, "Please provide more details about your requirement"),
});

type FormValues = z.infer<typeof formSchema>;

export default function Contact() {
  const { toast } = useToast();
  
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      phone: "",
      location: "",
      requirement: "",
    },
  });

  function onSubmit(data: FormValues) {
    console.log("Form submitted:", data);
    // Simulate API call
    setTimeout(() => {
      toast({
        title: "Enquiry Sent Successfully!",
        description: "Thank you for contacting us. Our team will get back to you shortly.",
        variant: "default",
      });
      form.reset();
    }, 500);
  }

  return (
    <div className="w-full pb-24 bg-background min-h-screen">
      {/* PAGE HEADER */}
      <section className="bg-primary pt-32 pb-32 px-6 text-center text-primary-foreground relative">
        <div className="container mx-auto relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-4xl md:text-6xl font-bold mb-4 text-white"
          >
            Contact Us
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-white/80 max-w-2xl mx-auto"
          >
            Ready to start your project? Get in touch with our experts today.
          </motion.p>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <section className="container mx-auto px-6 -mt-16 relative z-20">
        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Contact Info Cards */}
          <div className="lg:col-span-1 space-y-6">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
              <Card className="p-6 bg-card border-border shadow-lg flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl text-primary mb-2">Office Address</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Shanthi Construction<br />
                    Perungudi,<br />
                    Chennai, Tamil Nadu – 600096
                  </p>
                </div>
              </Card>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
              <Card className="p-6 bg-card border-border shadow-lg flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl text-primary mb-2">Phone</h3>
                  <p className="text-muted-foreground mb-4">+91 98765 43210</p>
                  <div className="flex gap-3">
                    <Button size="sm" className="bg-primary hover:bg-primary/90" asChild>
                      <a href="tel:+919876543210">Call Now</a>
                    </Button>
                    <Button size="sm" className="bg-[#25D366] hover:bg-[#25D366]/90 text-white" asChild>
                      <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer">
                        <MessageCircle className="w-4 h-4 mr-2" /> WhatsApp
                      </a>
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
              <Card className="p-6 bg-card border-border shadow-lg flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl text-primary mb-2">Email</h3>
                  <p className="text-muted-foreground mb-4">info@shanthiconstruction.com</p>
                  <Button size="sm" variant="outline" className="border-primary text-primary" asChild>
                    <a href="mailto:info@shanthiconstruction.com">Send Email</a>
                  </Button>
                </div>
              </Card>
            </motion.div>
          </div>

          {/* Enquiry Form */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: 0.3 }}
            className="lg:col-span-2"
          >
            <Card className="p-8 md:p-10 bg-white border-border shadow-xl rounded-2xl h-full">
              <h2 className="font-display text-3xl font-bold text-primary mb-2">Send an Enquiry</h2>
              <p className="text-muted-foreground mb-8">Fill out the form below and we'll get back to you with a free estimate.</p>
              
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-foreground font-semibold">Full Name</FormLabel>
                          <FormControl>
                            <Input placeholder="John Doe" className="bg-card h-12" {...field} />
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
                          <FormLabel className="text-foreground font-semibold">Phone Number</FormLabel>
                          <FormControl>
                            <Input placeholder="+91 98765 43210" className="bg-card h-12" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  
                  <FormField
                    control={form.control}
                    name="location"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-foreground font-semibold">Project Location</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., Perungudi, Chennai" className="bg-card h-12" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="requirement"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-foreground font-semibold">Project Requirements</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Describe what you're looking to build or renovate..." 
                            className="bg-card min-h-[150px] resize-y" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button type="submit" size="lg" className="w-full bg-accent hover:bg-accent/90 text-white font-bold h-14 text-lg">
                    <Send className="w-5 h-5 mr-2" /> Submit Enquiry
                  </Button>
                </form>
              </Form>
            </Card>
          </motion.div>

        </div>
      </section>

      {/* MAP SECTION */}
      <section className="mt-24">
        <div className="w-full h-[400px] bg-card border-y border-border relative">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31104.91979948065!2d80.22271816003788!3d12.964488344697926!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525d14dfce1a51%3A0xc3ab5d491f6479!2sPerungudi%2C%20Chennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen={true} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Google Maps Location for Perungudi"
            className="absolute inset-0 grayscale contrast-125 opacity-80 mix-blend-multiply"
          ></iframe>
          <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_40px_rgba(0,0,0,0.1)]"></div>
        </div>
      </section>
    </div>
  );
}
