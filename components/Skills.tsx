"use client";
import { motion } from "framer-motion";
import { skills } from "./data";

const cardStyle = {
  fe: "bg-brand-blue-light border-blue-200",
  ui: "bg-brand-purple-light border-purple-200",
  pm: "bg-brand-teal-light border-teal-200",
};

const iconStyle = {
  fe: "bg-brand-blue text-white",
  ui: "bg-brand-purple text-white",
  pm: "bg-brand-teal text-white",
};

const tagStyle = {
  fe: "bg-blue-100 text-blue-700",
  ui: "bg-purple-100 text-purple-700",
  pm: "bg-teal-100 text-teal-700",
};

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-xs font-medium tracking-widest uppercase text-coral mb-3">
            What I Do
          </p>
          <h2 className="font-syne text-4xl font-extrabold tracking-tight">
            Skills & Expertise
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.type}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className={`rounded-2xl p-7 border ${cardStyle[skill.type as keyof typeof cardStyle]}`}
            >
              <div
                className={`w-11 h-11 rounded-xl flex items-center justify-center text-xl mb-5 ${iconStyle[skill.type as keyof typeof iconStyle]}`}
              >
                {skill.icon}
              </div>
              <h3 className="font-syne font-bold text-lg mb-2">{skill.title}</h3>
              {/* <p className="text-sm text-gray-500 leading-relaxed mb-4">
                {skill.description}
              </p> */}
              <div className="flex flex-wrap gap-1.5">
                {skill.tags.map((tag) => (
                  <span
                    key={tag}
                    className={`text-xs px-2.5 py-1 rounded-full font-medium ${tagStyle[skill.type as keyof typeof tagStyle]}`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
