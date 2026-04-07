import React from "react";
import { motion } from "motion/react";

const HomeSectionCard = ({ product }) => {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      transition={{ type: "spring", stiffness: 220, damping: 18 }}
      className="group relative overflow-hidden rounded-[28px] border border-white/15 bg-white/60 p-3 shadow-[0_20px_60px_rgba(15,23,42,0.12)] backdrop-blur-2xl"
    >
      <div className="relative overflow-hidden rounded-[22px]">
        <img
          className="h-[320px] w-full object-cover object-top transition duration-700 group-hover:scale-110"
          src={product.image}
          alt={product.title}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent opacity-80" />

        <div className="absolute left-4 top-4 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-white backdrop-blur-xl">
          {product.tag}
        </div>

        <div className="absolute bottom-4 left-4 right-4 translate-y-6 opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <div className="flex gap-2">
            <button className="flex-1 rounded-full bg-white px-4 py-3 text-sm font-semibold text-black transition hover:scale-[1.02]">
              Quick View
            </button>
            <button className="rounded-full border border-white/25 bg-white/10 px-4 py-3 text-sm font-semibold text-white backdrop-blur-xl transition hover:bg-white/20">
              Add
            </button>
          </div>
        </div>
      </div>

      <div className="px-2 pb-2 pt-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold text-slate-900">{product.title}</h3>
            <p className="mt-1 text-sm text-slate-500">{product.subtitle}</p>
          </div>
          <p className="text-sm font-semibold text-slate-900">{product.price}</p>
        </div>
      </div>
    </motion.div>
  );
};

export default HomeSectionCard;