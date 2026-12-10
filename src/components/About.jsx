import React from "react";
import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";
import { styles } from "../styles";
import { services } from "../constants";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";

const ServiceCard = ({ index, title, icon }) => (
  <Tilt className='xs:w-[250px] w-full'>
    <motion.div variants={fadeIn("up", "spring", index * 0.1, 0.75)} initial="hidden" whileInView="show" viewport={{ once: false, amount: 0.5 }} className='w-full p-[1px] rounded-[20px] shadow-card'>
      <div className="bg-[#F9F6EE] bg-opacity-80 rounded-[20px] py-5 px-12 min-h-[280px] flex justify-evenly items-center flex-col shadow-lg">
        <img src={icon} alt={title} className='w-18 h-18 object-contain' />
        <h3 className='text-[#3a434c] text-[20px] font-bold text-center'>
          {title}
        </h3>
      </div>
    </motion.div>
  </Tilt>
);

const About = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className="Heading text-[#f0dc82] text-4xl font-semibold">Introduction</p>
        <h2 className={`${styles.sectionHeadText} HeadingText text-[#fdb555]`}>Overview.</h2>
      </motion.div>

      <motion.p variants={fadeIn("", "", 0.1, 1)} className="Heading-desc xmt-4 text-[#FFFFF0] text-2xl font-semibold">
        I'm a Full Stack Developer at Bajaj Finserv Health, working on the
        software that processes health-insurance pre-authorisations and claims
        for insurer partners. I joined as an intern in May 2025 and went
        full-time in July 2026, on the same product throughout. Day to day I
        build config-driven multi-tenant frontends in React, Next.js and
        TypeScript, back them with Node.js APIs, and keep them observable with
        OpenTelemetry traces and ClickHouse dashboards &mdash; the kind of work
        where a shipped feature takes 30 minutes off how long a real claim takes
        to process.
      </motion.p>

      <div className="mt-20 flex flex-wrap gap-10">
        {services.map((service, index) => (
          <ServiceCard key={service.title} index={index} {...service} />
        ))}
      </div>
      <div className="marquee w-full mt-40" style={{ height: '7vh' }}>
        <div className="flex justify-center items-center w-full h-full text-5xl">
          <span> ~ React.js ~ Next.js ~ TypeScript ~ Node.js ~ NestJS ~ TanStack Query</span>
          <span> ~ PostgreSQL ~ Redis ~ ClickHouse ~ OpenTelemetry ~ Prisma ~ TailwindCSS ~ Azure DevOps ~</span>
        </div>
      </div>
    </>
  );
};

export default SectionWrapper(About, "about");