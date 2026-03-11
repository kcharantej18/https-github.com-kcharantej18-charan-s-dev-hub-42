import { motion } from "framer-motion";
import { ArrowDown, Mail, Download } from "lucide-react";

const Hero = () => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-primary/10 blur-3xl animate-float" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full bg-accent/10 blur-3xl animate-float" style={{ animationDelay: "1.5s" }} />
      </div>

      <div className="container mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-sm font-mono text-primary mb-4 tracking-widest uppercase">Welcome to my portfolio</p>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold mb-4">
            <span className="gradient-text">K Charan Tej</span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground mb-6 font-light">
            Python Developer <span className="text-primary">|</span> ECE Student
          </p>

          <p className="max-w-2xl mx-auto text-muted-foreground mb-10 leading-relaxed">
            Passionate about Python development, Machine Learning, Embedded Systems, and IoT automation.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => scrollTo("projects")}
              className="gradient-bg px-8 py-3 rounded-lg font-medium text-primary-foreground hover:opacity-90 transition-opacity flex items-center gap-2"
            >
              View My Work <ArrowDown size={16} />
            </button>

            <button
              onClick={() => scrollTo("contact")}
              className="px-8 py-3 rounded-lg font-medium border border-primary/50 text-primary hover:bg-primary/10 transition-colors flex items-center gap-2"
            >
              Get in Touch <Mail size={16} />
            </button>

            <a
              href="/charan-tej-resume.pdf"
              download
              className="px-8 py-3 rounded-lg font-medium border border-border text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-colors flex items-center gap-2"
            >
              Download Resume <Download size={16} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
