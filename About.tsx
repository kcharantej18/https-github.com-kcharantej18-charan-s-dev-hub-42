import { motion } from "framer-motion";
import { User } from "lucide-react";

const About = () => (
  <section id="about" className="py-24">
    <div className="container mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-2 gradient-text inline-block">About Me</h2>
        <div className="w-20 h-1 gradient-bg rounded mb-8" />

        <div className="glass rounded-2xl p-8 md:p-12 max-w-3xl">
          <div className="flex items-start gap-4 mb-6">
            <div className="p-3 rounded-xl gradient-bg shrink-0">
              <User className="text-primary-foreground" size={24} />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-1">Who I Am</h3>
              <p className="text-sm text-muted-foreground font-mono">📍 Tirupati, India</p>
            </div>
          </div>
          <p className="text-muted-foreground leading-relaxed text-lg">
            I am an Electronics and Communication Engineering student at Mohan Babu University with a strong interest in Python programming, Machine Learning, Embedded Systems, and IoT-based automation. I enjoy solving real-world problems using technology.
          </p>
        </div>
      </motion.div>
    </div>
  </section>
);

export default About;
