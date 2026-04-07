import React from "react";
import { MainCarouselData } from "./MainCarouseldata";
import AliceCarousel from "react-alice-carousel";
import "react-alice-carousel/lib/alice-carousel.css";
import { motion } from "motion/react";

const MainCarousel = () => {
  const items = MainCarouselData.map((item, index) => (
    <div key={index} className="relative h-[88vh] w-full overflow-hidden">
      <img
        src={item.image}
        alt={item.title}
        className="h-full w-full object-cover object-center"
      />

      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.72)_0%,rgba(0,0,0,0.48)_38%,rgba(0,0,0,0.12)_100%)]" />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.18),transparent_28%)]" />

      <div className="absolute inset-0 flex items-center">
        <div className="mx-auto w-full max-w-7xl px-6 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-xl">
              <span className="h-2 w-2 rounded-full bg-white" />
              <span className="text-xs font-semibold tracking-[0.25em] text-white/90">
                {item.eyebrow}
              </span>
            </div>

            <h1 className="max-w-xl text-4xl font-semibold leading-tight text-white md:text-6xl">
              {item.title}
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-7 text-white/75 md:text-base">
              {item.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <button className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition duration-300 hover:scale-[1.03] hover:shadow-2xl">
                {item.cta}
              </button>

              <button className="rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-xl transition duration-300 hover:bg-white/20">
                Watch Lookbook
              </button>
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <div className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-xl">
                <p className="text-xs uppercase tracking-[0.2em] text-white/60">
                  Premium Fit
                </p>
                <p className="mt-1 text-sm font-medium text-white">Tailored comfort</p>
              </div>

              <div className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-xl">
                <p className="text-xs uppercase tracking-[0.2em] text-white/60">
                  Fast Delivery
                </p>
                <p className="mt-1 text-sm font-medium text-white">Express worldwide</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  ));

  return (
    <div className="relative">
      <AliceCarousel
        items={items}
        disableButtonsControls
        autoPlay
        infinite
        autoPlayInterval={3500}
        animationDuration={1000}
        disableDotsControls={false}
        mouseTracking
      />
    </div>
  );
};

export default MainCarousel;