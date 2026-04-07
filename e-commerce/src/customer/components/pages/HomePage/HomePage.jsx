import React from "react";
import { motion } from "motion/react";
import MainCarousel from "../../HomeCarousel/MainCarousel";
import HomeSectionCarousel from "../../HomeSectionCarousel/HomeSectionCarousel";

const features = [
  {
    title: "Luxury UI",
    text: "Soft shadows, layered blur, premium spacing, and clean visual rhythm.",
  },
  {
    title: "Motion Feel",
    text: "Smooth hover, cinematic transitions, and subtle movement that feels high-end.",
  },
  {
    title: "Smart Shopping",
    text: "Quick-view style cards and strong product-first layout for modern e-commerce.",
  },
];

const HomePage = () => {
  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute left-[-140px] top-[120px] h-[320px] w-[320px] rounded-full bg-cyan-300/20 blur-3xl" />
      <div className="pointer-events-none absolute right-[-120px] top-[680px] h-[320px] w-[320px] rounded-full bg-fuchsia-300/20 blur-3xl" />

      <MainCarousel />

      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10">
        <div className="grid gap-6 md:grid-cols-3">
          {features.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="rounded-[28px] border border-white/15 bg-white/60 p-7 shadow-[0_20px_60px_rgba(15,23,42,0.08)] backdrop-blur-2xl"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-500">
                0{index + 1}
              </p>
              <h3 className="mt-4 text-2xl font-semibold text-slate-950">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-500">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <HomeSectionCarousel />

      <section className="mx-auto grid max-w-7xl gap-6 px-6 py-10 md:grid-cols-2 md:px-10">
        <motion.div
          initial={{ opacity: 0, x: -25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-[34px] bg-black p-10 text-white"
        >
          <div className="absolute right-[-70px] top-[-70px] h-[220px] w-[220px] rounded-full bg-white/10 blur-3xl" />
          <p className="text-xs uppercase tracking-[0.28em] text-white/50">Apple-style clarity</p>
          <h2 className="mt-4 text-4xl font-semibold leading-tight">
            Built to feel elegant, fast, and premium.
          </h2>
          <p className="mt-5 max-w-md text-sm leading-7 text-white/70">
            A landing page structure with cinematic impact, minimal text, strong hierarchy,
            and focused visual storytelling.
          </p>
          <button className="mt-8 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black">
            Discover the Studio
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-[34px] border border-white/15 bg-white/70 p-10 backdrop-blur-2xl"
        >
          <div className="absolute bottom-[-90px] left-[-90px] h-[230px] w-[230px] rounded-full bg-slate-200/60 blur-3xl" />
          <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Zara x Nike energy</p>
          <h2 className="mt-4 text-4xl font-semibold leading-tight text-slate-950">
            Minimal luxury with performance attitude.
          </h2>
          <p className="mt-5 max-w-md text-sm leading-7 text-slate-500">
            This section gives you the clean product storytelling style you wanted,
            with a premium interface and modern fashion-tech personality.
          </p>
          <button className="mt-8 rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white">
            View Campaign
          </button>
        </motion.div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10">
        <div className="rounded-[36px] border border-white/15 bg-[linear-gradient(135deg,rgba(15,23,42,1)_0%,rgba(30,41,59,0.94)_100%)] px-8 py-12 text-white shadow-[0_30px_80px_rgba(15,23,42,0.22)] md:px-14">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-white/50">
                Join the drop list
              </p>
              <h2 className="mt-3 text-3xl font-semibold md:text-5xl">
                Get early access to every premium release.
              </h2>
            </div>

            <div className="flex w-full max-w-xl flex-col gap-3 sm:flex-row">
              <input
                type="text"
                placeholder="Enter your email"
                className="h-14 flex-1 rounded-full border border-white/15 bg-white/10 px-6 text-sm text-white outline-none placeholder:text-white/45 backdrop-blur-xl"
              />
              <button className="h-14 rounded-full bg-white px-7 text-sm font-semibold text-black transition hover:scale-[1.02]">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;