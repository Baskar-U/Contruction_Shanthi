import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function About() {
  return (
    <div className="w-full pb-24">
      {/* PAGE HEADER */}
      <section className="bg-primary pt-32 pb-20 px-6 text-center text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://pixabay.com/get/gd6197df43549cbda9cb2d44dc43e0dc24d2182f82fe3652c8cc098b63bf86fa2b9c563de2face1632e792eb535e3510eb0589203b50e58383cd0c7f28f521688_1280.jpg')] bg-cover bg-center mix-blend-overlay"></div>
        <div className="container mx-auto relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-4xl md:text-6xl font-bold mb-4 text-white"
          >
            About Shanthi Construction
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-white/80 max-w-2xl mx-auto"
          >
            Building tomorrow's landmarks with integrity, precision, and excellence.
          </motion.p>
        </div>
      </section>

      {/* DESCRIPTION & IMAGE */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative rounded-2xl overflow-hidden shadow-2xl shadow-primary/10"
            >
              {/* architectural blueprint planning */}
              <img 
                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2831&auto=format&fit=crop" 
                alt="Planning and Blueprints" 
                className="w-full h-full object-cover aspect-[4/3]"
              />
              <div className="absolute inset-0 border-4 border-white/20 rounded-2xl m-4 pointer-events-none"></div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-accent font-bold tracking-wider uppercase text-sm mb-2">Our Story</h2>
              <h3 className="font-display text-3xl md:text-5xl font-bold text-primary mb-6">A Legacy of Reliable Building Solutions</h3>
              <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                Shanthi Construction is a trusted civil engineering and construction company offering complete solutions including planning, design, construction, renovation, and waterproofing. 
              </p>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                Based in Chennai, our focus has always been on quality and customer satisfaction. We take pride in delivering reliable and cost-effective building solutions that stand the test of time. Every project we undertake is executed with precision by our team of experienced engineers and skilled craftsmen.
              </p>
              
              <Button asChild className="bg-primary hover:bg-primary/90 text-white font-bold h-12 px-8 rounded-xl">
                <Link href="/contact">Work With Us</Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-20 bg-accent text-accent-foreground">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 text-center divide-x divide-white/20">
            {[
              { num: "10+", label: "Years Experience" },
              { num: "200+", label: "Projects Completed" },
              { num: "500+", label: "Happy Clients" },
              { num: "50+", label: "Expert Team" }
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="px-4"
              >
                <div className="font-display text-4xl md:text-6xl font-black mb-2">{stat.num}</div>
                <div className="text-white/90 font-medium text-sm md:text-base uppercase tracking-wider">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-accent font-bold tracking-wider uppercase text-sm mb-2">Work Philosophy</h2>
            <h3 className="font-display text-3xl md:text-4xl font-bold text-primary mb-8">Committed to Excellence</h3>
            <p className="text-muted-foreground text-lg mb-12">
              Our core values form the foundation of everything we do. We believe that a successful construction project requires more than just high-quality materials; it demands clear communication, meticulous planning, and an unwavering commitment to safety.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-6 text-left">
              {[
                { title: "Uncompromising Quality", desc: "We use premium materials and rigorous quality control." },
                { title: "Transparent Pricing", desc: "No hidden costs. Clear and honest estimates from day one." },
                { title: "Timely Delivery", desc: "Respecting deadlines without sacrificing workmanship." },
                { title: "Safety First", desc: "Strict adherence to safety standards on every site." }
              ].map((val, i) => (
                <div key={i} className="bg-background p-6 rounded-2xl shadow-sm border border-border/50">
                  <h4 className="font-display font-bold text-xl text-primary mb-2 flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-accent" /> {val.title}
                  </h4>
                  <p className="text-muted-foreground text-sm pl-7">{val.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
