import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { Card } from "@/components/ui/card";

const reviews = [
  {
    name: "Ramesh K.",
    location: "Velachery",
    rating: 5,
    text: "Best in all civil work, highly recommended. The team at Shanthi Construction handled our apartment renovation flawlessly. Completed on time with excellent finish."
  },
  {
    name: "Priya S.",
    location: "OMR",
    rating: 5,
    text: "Professional team, delivered exactly as promised. Their transparency regarding material costs and labor was refreshing. Very happy with our new home."
  },
  {
    name: "Murugan D.",
    location: "Perungudi",
    rating: 4.8,
    text: "Quality work at affordable prices. They did the waterproofing for our entire building. It's been two monsoons and not a single leak. Great job!"
  },
  {
    name: "Karthik R.",
    location: "ECR",
    rating: 5,
    text: "The architectural planning team is top-notch. They designed a beautiful, modern villa for us that perfectly maximized the sea breeze. Execution was brilliant."
  },
  {
    name: "Lakshmi M.",
    location: "Anna Nagar",
    rating: 4.9,
    text: "We hired them for our office interior design. The transformation is amazing, very corporate and premium look. The workers were very disciplined."
  },
  {
    name: "Suresh V.",
    location: "T. Nagar",
    rating: 5,
    text: "Found them through a friend's reference and it was the best decision. From breaking ground to handing over the keys, it was a smooth process."
  }
];

const staggerContainer = {
  initial: {},
  animate: { transition: { staggerChildren: 0.1 } }
};

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export default function Testimonials() {
  return (
    <div className="w-full pb-24 bg-background min-h-screen">
      {/* PAGE HEADER */}
      <section className="bg-primary pt-32 pb-20 px-6 text-center text-primary-foreground relative">
        <div className="container mx-auto relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-4xl md:text-6xl font-bold mb-4 text-white"
          >
            Client Testimonials
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-white/80 max-w-2xl mx-auto"
          >
            Don't just take our word for it. Here's what our clients have to say.
          </motion.p>
        </div>
      </section>

      {/* REVIEWS GRID */}
      <section className="py-20">
        <div className="container mx-auto px-6 max-w-5xl">
          <motion.div 
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="grid md:grid-cols-2 gap-8"
          >
            {reviews.map((review, i) => (
              <motion.div key={i} variants={fadeUp}>
                <Card className="h-full p-8 bg-card border-border/50 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden">
                  <Quote className="absolute top-6 right-6 w-12 h-12 text-primary/5" />
                  
                  <div className="flex gap-1 mb-6">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star 
                        key={idx} 
                        className={`w-5 h-5 ${idx < Math.floor(review.rating) ? 'fill-accent text-accent' : 'fill-muted text-muted'}`} 
                      />
                    ))}
                  </div>
                  
                  <p className="text-foreground text-lg mb-8 italic relative z-10">
                    "{review.text}"
                  </p>
                  
                  <div className="mt-auto border-t border-border/60 pt-4 flex items-center justify-between relative z-10">
                    <div>
                      <h4 className="font-bold text-primary font-display text-lg">{review.name}</h4>
                      <p className="text-sm text-muted-foreground">{review.location}</p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold font-display">
                      {review.name.charAt(0)}
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
