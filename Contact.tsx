import { motion } from "framer-motion";
import { Mail, Phone, Github, Linkedin } from "lucide-react";

const Contact = () => (
  <section id="contact" className="py-24">
    <div className="container mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-2 gradient-text inline-block">Get in Touch</h2>
        <div className="w-20 h-1 gradient-bg rounded mb-10" />

        <div className="glass rounded-2xl p-8 md:p-12 max-w-2xl">
          <div className="space-y-6">
            <a href="mailto:gabbarcherry143@gmail.com" className="flex items-center gap-4 text-muted-foreground hover:text-foreground transition-colors group">
              <div className="p-3 rounded-xl gradient-bg group-hover:scale-110 transition-transform">
                <Mail className="text-primary-foreground" size={20} />
              </div>
              <span>gabbarcherry143@gmail.com</span>
            </a>

            <a href="tel:+916300744104" className="flex items-center gap-4 text-muted-foreground hover:text-foreground transition-colors group">
              <div className="p-3 rounded-xl gradient-bg group-hover:scale-110 transition-transform">
                <Phone className="text-primary-foreground" size={20} />
              </div>
              <span>+91-6300744104</span>
            </a>
          </div>

          <div className="flex gap-4 mt-10">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl bg-secondary hover:bg-primary/10 transition-colors">
              <Github size={22} className="text-muted-foreground hover:text-primary" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl bg-secondary hover:bg-primary/10 transition-colors">
              <Linkedin size={22} className="text-muted-foreground hover:text-primary" />
            </a>
            <a href="mailto:gabbarcherry143@gmail.com" className="p-3 rounded-xl bg-secondary hover:bg-primary/10 transition-colors">
              <Mail size={22} className="text-muted-foreground hover:text-primary" />
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

export default Contact;
