import React from "react";
import HomeSectionCard from "../HomeSectionCard/HomeSectionCard";
import { motion } from "motion/react";

const products = [
  {
    title: "Aero Black Jacket",
    subtitle: "Clean performance outerwear",
    price: "$129",
    tag: "NEW",
    image:
      "https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=900&q=100",
  },
  {
    title: "Monolith Tee",
    subtitle: "Minimal heavyweight cotton",
    price: "$49",
    tag: "BESTSELLER",
    image:
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=100",
  },
  {
    title: "Velocity Sneakers",
    subtitle: "Street-luxury comfort",
    price: "$159",
    tag: "TRENDING",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=100",
  },
  {
    title: "Noir Essential Hoodie",
    subtitle: "Premium relaxed fit",
    price: "$89",
    tag: "DROP 02",
    image:
      "https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=900&q=100",
  },
  {
    title: "Polar Knit Set",
    subtitle: "Soft structure, sharp form",
    price: "$99",
    tag: "LIMITED",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=100",
  },
  {
    title: "Future Cargo Pants",
    subtitle: "Utility with premium edge",
    price: "$110",
    tag: "URBAN",
    image:
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=100",
  },
];

const HomeSectionCarousel = () => {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 md:px-10">
      <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-500">
            Featured Collection
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 md:text-5xl">
            Designed like a product. Worn like a statement.
          </h2>
        </div>

        <p className="max-w-md text-sm leading-7 text-slate-500">
          A Zara-meets-Tesla visual language with premium spacing, glass layers,
          and hover interactions that feel modern and expensive.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {products.map((product, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: index * 0.06 }}
          >
            <HomeSectionCard product={product} />
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default HomeSectionCarousel;