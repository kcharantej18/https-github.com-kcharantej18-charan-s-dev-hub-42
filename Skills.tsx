import { motion } from "framer-motion";
import { Code, Cpu, Wrench } from "lucide-react";

const skillGroups = [
  {
    title: "Programming",
    icon: Code,
    skills: ["Python"],
  },
  {
    title: "Technologies",
    icon: Cpu,
    skills: ["Machine Learning", "Embedded Systems", "IoT Systems"],
  },
  {
    title: "Tools",
    icon: Wrench,
    skills: ["Arduino", "Git", "GitHub"],
  },
];

const Skills = () => (
  <section id="skills" className="py-24">
    <div className="container mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-2 gradient-text inline-block">Skills</h2>
        <div className="w-20 h-1 gradient-bg rounded mb-10" />

        <div className="grid md:grid-cols-3 gap-6">
          {skillGroups.map((group, i) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="glass rounded-2xl p-8 hover:shadow-lg hover:shadow-primary/5 transition-shadow group"
            >
              <div className="p-3 rounded-xl gradient-bg w-fit mb-5 group-hover:scale-110 transition-transform">
                <group.icon className="text-primary-foreground" size={24} />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-4">{group.title}</h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 rounded-lg bg-secondary text-secondary-foreground text-sm font-medium"
                  >
                    {skill}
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

export default Skills;
