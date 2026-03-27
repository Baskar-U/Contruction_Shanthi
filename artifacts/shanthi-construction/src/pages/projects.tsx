import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

const projects = [
  { id: 101, title: "Modern Luxury Villa", location: "ECR, Chennai", year: "2023" },
  { id: 102, title: "IT Tech Park", location: "OMR, Chennai", year: "2023" },
  { id: 103, title: "Premium Apartments", location: "Velachery", year: "2022" },
  { id: 104, title: "Commercial Complex", location: "T. Nagar", year: "2022" },
  { id: 105, title: "Heritage Home Renovation", location: "Mylapore", year: "2021" },
  { id: 106, title: "Retail Showroom", location: "Anna Nagar", year: "2021" },
  { id: 107, title: "Independent House", location: "Perungudi", year: "2020" },
  { id: 108, title: "Office Interiors", location: "Guindy", year: "2020" },
  { id: 109, title: "Warehouse Construction", location: "Sriperumbudur", year: "2019" },
];

const staggerContainer = {
  initial: {},
  animate: { transition: { staggerChildren: 0.1 } }
};

const fadeIn = {
  initial: { opacity: 0, scale: 0.95 },
  animate: { opacity: 1, scale: 1, transition: { duration: 0.5 } }
};

export default function Projects() {
  return (
    <div className="w-full pb-24 bg-card min-h-screen">
      {/* PAGE HEADER */}
      <section className="bg-primary pt-32 pb-20 px-6 text-center text-primary-foreground relative">
        <div className="container mx-auto relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-4xl md:text-6xl font-bold mb-4 text-white"
          >
            Our Projects
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-white/80 max-w-2xl mx-auto"
          >
            A showcase of our finest construction and engineering work.
          </motion.p>
        </div>
      </section>

      {/* GALLERY GRID */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <motion.div 
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {projects.map((project) => (
              <motion.div key={project.id} variants={fadeIn} className="group relative overflow-hidden rounded-2xl shadow-lg bg-background">
                {/* Image */}
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img 
                    src={`https://picsum.photos/seed/${project.id}/800/600`} 
                    alt={project.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                
                {/* Default Bottom Bar */}
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent group-hover:opacity-0 transition-opacity duration-300">
                  <h4 className="font-display font-bold text-xl text-white drop-shadow-md">{project.title}</h4>
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-primary/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center text-center p-6 border-4 border-accent/0 group-hover:border-accent/100 box-border">
                  <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <h4 className="font-display font-bold text-2xl text-white mb-4">{project.title}</h4>
                    <div className="flex flex-col gap-2 text-white/80 font-medium">
                      <span className="flex items-center justify-center gap-2">
                        <MapPin className="w-4 h-4 text-accent" /> {project.location}
                      </span>
                      <span className="inline-block px-3 py-1 bg-white/10 rounded-full text-sm mt-2">
                        Completed in {project.year}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
