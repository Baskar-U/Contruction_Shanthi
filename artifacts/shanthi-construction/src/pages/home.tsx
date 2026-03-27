import { motion } from "framer-motion";
import { Link } from "wouter";
import { Building2, Ruler, PaintBucket, Hammer, Droplets, ArrowRight, CheckCircle2, Star, Quote, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const services = [
  { icon: Building2, title: "Building Construction", desc: "End-to-end residential & commercial building." },
  { icon: Ruler, title: "Architectural Planning", desc: "Expert design and structural planning." },
  { icon: PaintBucket, title: "Interior Design", desc: "Modern aesthetics for your spaces." },
  { icon: Hammer, title: "Renovation Work", desc: "Complete remodeling and upgrades." },
  { icon: Droplets, title: "Waterproofing", desc: "Advanced solutions for roofs & walls." },
];

const projects = [
  { id: 1, title: "Modern Villa", location: "ECR, Chennai" },
  { id: 2, title: "Commercial Complex", location: "OMR, Chennai" },
  { id: 3, title: "Residential Apartment", location: "Velachery, Chennai" },
];

const testimonials = [
  { name: "Ramesh K.", rating: 5, text: "Best in all civil work, highly recommended for quality and timing." },
  { name: "Priya S.", rating: 5, text: "Professional team, delivered our dream home exactly as planned." },
];

const fadeIn = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.6, ease: "easeOut" }
};

const staggerContainer = {
  initial: {},
  whileInView: { transition: { staggerChildren: 0.1 } },
  viewport: { once: true, margin: "-100px" }
};

export default function Home() {
  return (
    <div className="w-full">
      {/* HERO SECTION */}
      <section className="relative h-[85vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* construction site modern building sunset */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('https://pixabay.com/get/gbf892149a62dbd6b01265ea06308f49b8cef826f8e384120f9f046f0d0312870f0bf7369af8d6483bdf05c3b05f583f337d41de94475fa647ae8353dfbbf6975_1280.jpg')" }}
        >
          <div className="absolute inset-0 bg-primary/80 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent opacity-90" />
        </div>

        <div className="container relative z-10 mx-auto px-6 text-center text-white">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6 text-sm font-semibold tracking-wide text-accent">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              TOP RATED BUILDERS IN CHENNAI
            </div>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-extrabold mb-6 leading-tight text-white drop-shadow-lg">
              Complete Construction <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-orange-300">
                Solutions
              </span>
            </h1>
            <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto font-medium">
              From Planning to Execution. Trusted Civil Engineering & Construction Services delivering excellence across Chennai.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-white font-bold h-14 px-8 text-lg rounded-xl shadow-lg shadow-accent/25 hover:shadow-xl hover:shadow-accent/40 hover:-translate-y-0.5 transition-all">
                <Link href="/contact">Get Free Quote</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-14 px-8 text-lg rounded-xl font-bold bg-white/5 text-white border-white/30 hover:bg-white/10 hover:text-white backdrop-blur-sm transition-all hover:-translate-y-0.5">
                <a href="tel:+919876543210">Call Now</a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* TRUST BADGES */}
      <section className="py-12 bg-card border-b border-border/50">
        <div className="container mx-auto px-6">
          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {[
              { text: "4.9 ⭐ Customer Rating", sub: "Based on 150+ reviews" },
              { text: "End-to-End Services", sub: "Concept to completion" },
              { text: "Experienced Team", sub: "10+ Years in industry" },
              { text: "Serving Chennai", sub: "Based in Perungudi" }
            ].map((badge, i) => (
              <motion.div key={i} variants={fadeIn} className="flex flex-col items-center text-center p-4 bg-background rounded-2xl shadow-sm border border-border/40">
                <h4 className="font-display font-bold text-primary text-lg">{badge.text}</h4>
                <p className="text-sm text-muted-foreground mt-1">{badge.sub}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* SERVICES OVERVIEW */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <motion.div variants={fadeIn} initial="initial" whileInView="whileInView" className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-accent font-bold tracking-wider uppercase text-sm mb-2">Our Expertise</h2>
            <h3 className="font-display text-4xl md:text-5xl font-bold text-primary mb-6">Comprehensive Building Solutions</h3>
            <p className="text-muted-foreground text-lg">We provide specialized services to cover every aspect of your construction needs under one roof.</p>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6"
          >
            {services.map((service, i) => (
              <motion.div key={i} variants={fadeIn}>
                <Card className="h-full p-6 flex flex-col items-center text-center bg-card hover:bg-white border border-border/50 shadow-sm hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1 transition-all duration-300 group cursor-pointer">
                  <div className="w-16 h-16 rounded-2xl bg-primary/5 flex items-center justify-center text-primary mb-6 group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                    <service.icon className="w-8 h-8" />
                  </div>
                  <h4 className="font-display font-bold text-xl text-primary mb-3">{service.title}</h4>
                  <p className="text-muted-foreground text-sm mb-6 flex-grow">{service.desc}</p>
                  <Link href="/services" className="text-accent font-semibold text-sm inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                    Know more <ArrowRight className="w-4 h-4" />
                  </Link>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
        {/* Decorative background element */}
        <div className="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 rounded-full bg-accent/20 blur-3xl" />
        <div className="absolute bottom-0 left-0 -ml-32 -mb-32 w-96 h-96 rounded-full bg-accent/10 blur-3xl" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div variants={fadeIn} initial="initial" whileInView="whileInView">
              <h2 className="text-accent font-bold tracking-wider uppercase text-sm mb-2">Why Choose Us</h2>
              <h3 className="font-display text-4xl md:text-5xl font-bold mb-6 text-white">Building Trust Through Quality</h3>
              <p className="text-primary-foreground/80 text-lg mb-8 leading-relaxed">
                At Shanthi Construction, we don't just build structures; we build lasting relationships. Our commitment to excellence, transparency, and timely delivery sets us apart in the Chennai construction landscape.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-6">
                {[
                  "Complete project handling",
                  "Quality workmanship",
                  "Affordable pricing",
                  "On-time delivery"
                ].map((point, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-accent shrink-0" />
                    <span className="font-medium text-lg">{point}</span>
                  </div>
                ))}
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              {/* construction workers looking at plans */}
              <img 
                src="https://pixabay.com/get/gfe0b95ab440e9588da4b786b539cdc453b3e41f30ca234314396ae27e14eb38042531e7cedf507c3a38b693d2e049fe81c46e7705da1c70d59bb3c951f153a7f_1280.jpg" 
                alt="Construction team" 
                className="rounded-2xl shadow-2xl shadow-black/50 border border-white/10"
              />
              <div className="absolute -bottom-8 -left-8 bg-accent text-white p-8 rounded-2xl shadow-xl hidden md:block">
                <p className="font-display font-bold text-4xl mb-1">10+</p>
                <p className="font-semibold text-white/90">Years of<br />Excellence</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* PROJECTS PREVIEW */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <motion.div variants={fadeIn} initial="initial" whileInView="whileInView" className="max-w-2xl">
              <h2 className="text-accent font-bold tracking-wider uppercase text-sm mb-2">Portfolio</h2>
              <h3 className="font-display text-4xl md:text-5xl font-bold text-primary">Featured Projects</h3>
            </motion.div>
            <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground font-semibold h-12 px-6">
              <Link href="/projects">View All Projects</Link>
            </Button>
          </div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            className="grid md:grid-cols-3 gap-8"
          >
            {projects.map((project) => (
              <motion.div key={project.id} variants={fadeIn} className="group relative overflow-hidden rounded-2xl shadow-md cursor-pointer">
                {/* Random architecture/building image from picsum */}
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img 
                    src={`https://picsum.photos/seed/${project.id + 10}/800/600`} 
                    alt={project.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-accent font-semibold text-sm mb-2 flex items-center gap-1">
                    <MapPin className="w-4 h-4" /> {project.location}
                  </p>
                  <h4 className="font-display font-bold text-2xl text-white">{project.title}</h4>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-24 bg-background relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-primary to-primary/90 rounded-3xl p-10 md:p-16 text-center shadow-2xl shadow-primary/20 border border-primary-foreground/10"
          >
            <h3 className="font-display text-3xl md:text-5xl font-bold text-white mb-6">Planning Your Construction Project?</h3>
            <p className="text-white/80 text-lg mb-10 max-w-2xl mx-auto">
              Let's discuss your requirements. Our experts are ready to provide you with the best solutions and a free estimate.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-white font-bold h-14 px-8 text-lg rounded-xl shadow-lg">
                <Link href="/contact">Request Quote</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-14 px-8 text-lg rounded-xl font-bold bg-white text-primary hover:bg-white/90 border-transparent">
                <a href="tel:+919876543210">Call +91 98765 43210</a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
