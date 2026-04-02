import React from "react";
import { motion, px } from "framer-motion";

const departments = [
  {
    icon: "📈",
    tag: "Marketing Department",
    title: "Where Insight Meets Impact",
    body: "Our marketing Prismites translate complex science into meaningful clinical conversations. With deep therapeutic understanding and sharp market intelligence, this team ensures our innovations reach the right hands at the right time.",
    values:
      "Strategic thinking · Ethical promotion · Patient-first storytelling",
    bg: "from-[#E8EEF8] to-[#c8d8f0]",
  },
  {
    icon: "💻",
    tag: "Digital Innovations",
    title: "Intelligence at the Speed of Care",
    body: "This team drives our AI-enabled ecosystem — from data analytics and digital engagement to smart automation across the value chain. They are the architects of our tech-forward healthcare vision.",
    values: "Curiosity · Agility · Future-ready problem solving",
    bg: "from-[#E0F7FA] to-[#b2ebf2]",
  },
  {
    icon: "♻️",
    tag: "Sustainability & Packaging",
    title: "Responsible Science, Responsible Footprint",
    body: "Our packaging innovators work at the intersection of material science and environmental stewardship — designing solutions that protect product integrity while reducing ecological impact.",
    values:
      "Circular thinking · Compliance excellence · Sustainable innovation",
    bg: "from-[#E8F5E9] to-[#c8e6c9]",
  },
  {
    icon: "🤝",
    tag: "PeoplesPerson Department",
    title: "People Before Process",
    body: "More than HR, this team is the cultural heartbeat of Prism. From talent development and engagement to wellbeing and leadership building, they ensure every Prismite feels seen, supported, and inspired.",
    values: "Empathy · Fairness · Growth with dignity",
    bg: "from-[#FFF3E0] to-[#ffe0b2]",
  },
];

const jobs = [
  {
    dept: "Sales & Marketing",
    role: "Business Head — Dermatology",
    location: "Mumbai",
    desc: "Lead our high-growth dermatology vertical with strategic vision, market leadership, and strong stakeholder management.",
  },
  {
    dept: "Marketing",
    role: "Product Marketing Executives",
    location: "Navi Mumbai",
    desc: "Drive brand performance through sharp execution, field alignment, and insight-led marketing initiatives.",
  },
  {
    dept: "Digital & Communications",
    role: "Content Developer",
    location: "Mumbai",
    desc: "Shape compelling scientific and brand narratives across digital and medical communication platforms.",
  },
  {
    dept: "R&D",
    role: "Pharmaceutical Formulation Scientist",
    location: "Mumbai",
    desc: "Advance next-generation formulations through rigorous research, scale-up expertise, and quality-driven development.",
  },
];

const itemVariants = {
  hidden: { opacity: 0, y: 80, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function PeopleSection() {
  return (
    <section className="px-6 sm:px-10 lg:px-20 py-12 sm:py-16 lg:py-20">
      {" "}
      <motion.div
        variants={itemVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        id="people"
      >
        {/* Label */}
        <div className="flex items-center gap-2 mb-4">
          <div className="w-6 h-[3px] bg-prism-orange rounded-sm" />
          <span className="text-xs md:text-sm font-bold font-jakarta tracking-[0.12em] uppercase text-prism-purple">
            People-First
          </span>
        </div>

        {/* Title */}
        <h2 className="font-inter md:text-[clamp(2.5rem,2.5vw,2.5rem)] text-[1.8rem] text-text-dark font-bold mb-6">
          It Helps Not to View People as <br />
          <em className="font-inter text-2xl md:text-3xl text-orange-600 not-italic">
            " Human Resources "
          </em>
        </h2>

        {/* Body */}
        <p className="text-text-dark/90 font-roboto max-w-2xl leading-relaxed text-base md:text-lg">
          They are people — and people like to be treated as people. At Prism
          Life Sciences, our team is our greatest formulation — a living blend
          of curiosity, compassion, and scientific rigour. We call ourselves{" "}
          <strong className="text-orange-600">Prismites</strong> because every
          individual brings a distinct wavelength of talent that powers our
          shared mission. Together, we are building a culture where expertise
          thrives, ideas scale, and people grow with purpose.
        </p>

        {/* Meet the Prismites */}
        <div className="mt-16 mb-10">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-6 h-[3px] bg-prism-orange rounded-sm" />
            <span className="text-xs md:text-sm font-jakarta font-bold tracking-[0.12em] uppercase text-prism-purple">
              Meet the Prismites
            </span>
          </div>

          <h3 className="font-inter text-2xl md:text-3xl font-bold ">
            Our departments. Our people.
          </h3>
        </div>

        {/* Department Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {departments.map((dept, i) => (
            <div
              key={i}
              className="bg-white border font-jakarta border-border rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)] cursor-pointer"
            >
              <div
                className={`aspect-video flex items-center justify-center text-4xl bg-gradient-to-br ${dept.bg}`}
              >
                {dept.icon}
              </div>

              <div className="p-6">
                <div className="text-xs font-nunito font-bold uppercase tracking-[0.1em] text-prism-purple mb-3">
                  {dept.tag}
                </div>

                <div className="font-bold text-text-dark mb-3 leading-snug">
                  {dept.title}
                </div>

                <p className="text-sm text-text-mid leading-relaxed mb-5">
                  {dept.body}
                </p>

                <div className="pt-4 border-t border-border text-xs text-text-light">
                  <strong className="text-text-mid">We value:</strong>{" "}
                  {dept.values}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Open Positions */}
        <div className="mt-20">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-6 h-[3px] bg-prism-orange rounded-sm" />
            <span className="text-xs md:text-sm font-bold font-jakarta tracking-[0.12em] uppercase text-prism-purple">
              Open Positions
            </span>
          </div>

          <h3 className="font-inter text-2xl md:text-3xl font-bold mb-2">
            Come build with us.
          </h3>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-10">
          {jobs.map((job, i) => (
            <div
              key={i}
              className="group border font-jakarta border-border rounded-2xl p-8 flex justify-between gap-6 transition-all duration-300 hover:border-prism-purple hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(90,31,200,0.08)] bg-white cursor-pointer"
            >
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-prism-purple mb-2">
                  {job.dept}
                </div>
                <div className="font-bold text-base mb-1">{job.role}</div>
                <div className="text-sm text-text-light mb-2">
                  📍 {job.location}
                </div>
                <div className="text-sm text-text-mid">{job.desc}</div>
              </div>

              <div className="w-10 h-10 rounded-full pb-1 aspect-square  bg-prism-purple-pale flex items-center justify-center text-prism-purple transition-all duration-300 group-hover:bg-prism-purple group-hover:text-white">
                →
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-14 p-12 bg-gradient-to-br from-prism-purple to-prism-purple-light rounded-3xl text-center">
          <div className="font-fraunces text-2xl md:text-3xl font-bold text-white mb-4 tracking-tight">
            Think you're ready to become a Prismite?
          </div>
          <p className="text-white/75 mb-8 text-base font-jakarta">
            Join us in building science with soul — and a future that cares.
          </p>
          <a
            href="#"
            className="font-jakarta inline-flex items-center gap-2 bg-white/90 border border-border text-prism-purple px-4 md:px-8 py-3 rounded-lg font-bold text-[0.76rem] md:text-sm hover:-translate-y-1 hover:shadow-lg transition-all"
          >
            View All Open Roles →
          </a>
        </div>
      </motion.div>
    </section>
  );
}
