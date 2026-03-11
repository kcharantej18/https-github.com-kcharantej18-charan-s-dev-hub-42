import { motion } from "framer-motion";
import { Leaf, Brain, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Smart Automated Greenhouse",
    description: "IoT-based automated irrigation system using sensors and Arduino.",
    icon: Leaf,
    tags: ["IoT", "Arduino", "Sensors"],
  },
  {
    title: "Multiclass Lung Disease Classification",
    description: "Machine learning model built using Python and BiLSTM to classify lung diseases.",
    icon: Brain,
    tags: ["Python", "ML", "BiLSTM"],
  },
];

const Projects = () => (
  <section id="projects" className="py-24">
    <div className="container mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-2 gradient-text inline-block">Projects</h2>
        <div className="w-20 h-1 gradient-bg rounded mb-10" />

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="glass rounded-2xl p-8 group hover:shadow-lg hover:shadow-primary/5 transition-all"
            >
              <div className="flex items-start justify-between mb-5">
                <div className="p-3 rounded-xl gradient-bg group-hover:scale-110 transition-transform">
                  <project.icon className="text-primary-foreground" size={24} />
                </div>
                <ExternalLink size={18} className="text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">{project.title}</h3>
              <p className="text-muted-foreground mb-5 leading-relaxed">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="px-3 py-1 rounded-md bg-primary/10 text-primary text-xs font-mono">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  </section>
);

export default Projects;
