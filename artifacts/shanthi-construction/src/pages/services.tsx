import { motion } from "framer-motion";
import { Building2, Ruler, PaintBucket, Hammer, Droplets, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

const services = [
  { 
    icon: Building2, 
    title: "Building Construction", 
    desc: "Residential & commercial building construction with quality materials and expert execution. We handle projects from ground breaking to final handover.",
    benefits: ["Turnkey solutions", "Premium material selection", "Vastu compliant designs", "Structural integrity guaranteed"]
  },
  { 
    icon: Ruler, 
    title: "Architectural Planning", 
    desc: "Expert architectural design and planning services. Our designs maximize space utility while maintaining aesthetic brilliance.",
    benefits: ["3D Elevations & Renderings", "Floor plan optimization", "Approval & sanctions assistance", "Sustainable design approach"]
  },
  { 
    icon: PaintBucket, 
    title: "Interior Design", 
    desc: "Modern interior design solutions for homes and offices that reflect your personality and enhance functionality.",
    benefits: ["Custom modular kitchens", "Wardrobes & storage", "False ceiling & lighting", "Furniture selection & styling"]
  },
  { 
    icon: Hammer, 
    title: "Renovation Work", 
    desc: "Complete renovation and remodeling services to breathe new life into your existing structures without compromising safety.",
    benefits: ["Home expansions", "Bathroom & kitchen remodeling", "Flooring upgrades", "Structural reinforcements"]
  },
  { 
    icon: Droplets, 
    title: "Waterproofing", 
    desc: "Advanced waterproofing solutions for roofs, basements, and walls to protect your investment from water damage.",
    benefits: ["Terrace waterproofing", "Bathroom & sunken areas", "Basement retaining walls", "Long-lasting warranty"]
  },
];

const fadeIn = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" }
};

export default function Services() {
  return (
    <div className="w-full pb-24">
      {/* PAGE HEADER */}
      <section className="bg-primary pt-32 pb-20 px-6 text-center text-primary-foreground relative">
        <div className="container mx-auto relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-4xl md:text-6xl font-bold mb-4 text-white"
          >
            Our Services
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-white/80 max-w-2xl mx-auto"
          >
            Comprehensive civil engineering solutions tailored to your needs.
          </motion.p>
        </div>
      </section>

      {/* SERVICES LIST */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="space-y-16 md:space-y-24">
            {services.map((service, index) => (
              <motion.div 
                key={index}
                variants={fadeIn}
                initial="initial"
                whileInView="whileInView"
                className={`flex flex-col ${index % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-10 md:gap-16 items-center`}
              >
                {/* Visual block */}
                <div className="w-full md:w-1/2 relative">
                  <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl shadow-primary/10 relative group">
                     {/* abstract architecture detail */}
                    <img 
                      src={`https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=2000&auto=format&fit=crop&seed=${index}`} 
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent mix-blend-multiply" />
                    <div className="absolute bottom-6 left-6 w-16 h-16 bg-accent rounded-2xl flex items-center justify-center text-white shadow-lg">
                      <service.icon className="w-8 h-8" />
                    </div>
                  </div>
                </div>

                {/* Content block */}
                <div className="w-full md:w-1/2">
                  <h2 className="font-display text-3xl md:text-4xl font-bold text-primary mb-6">{service.title}</h2>
                  <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                    {service.desc}
                  </p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                    {service.benefits.map((benefit, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-4 h-4 text-accent" />
                        </div>
                        <span className="font-medium text-foreground">{benefit}</span>
                      </div>
                    ))}
                  </div>

                  <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
                    <Link href="/contact">Enquire Now</Link>
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
