import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

const education = [
  {
    degree: "B.Tech in Electronics and Communication Engineering",
    institution: "Mohan Babu University",
    period: "2022–2026",
  },
  {
    degree: "Intermediate (MPC)",
    institution: "Narayana Junior College",
    period: "",
  },
];

const Education = () => (
  <section id="education" className="py-24">
    <div className="container mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-2 gradient-text inline-block">Education</h2>
        <div className="w-20 h-1 gradient-bg rounded mb-10" />

        <div className="space-y-6 max-w-2xl">
          {education.map((item, i) => (
            <motion.div
              key={item.degree}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="glass rounded-2xl p-8 flex items-start gap-5"
            >
              <div className="p-3 rounded-xl gradient-bg shrink-0">
                <GraduationCap className="text-primary-foreground" size={24} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">{item.degree}</h3>
                <p className="text-muted-foreground">{item.institution}</p>
                {item.period && <p className="text-sm text-primary font-mono mt-1">{item.period}</p>}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  </section>
);

export default Education;
