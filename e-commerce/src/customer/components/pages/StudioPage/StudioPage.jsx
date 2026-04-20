import React from 'react';

const studioSections = [
  {
    id: 1,
    title: 'Design Philosophy',
    desc: 'Aurora Studio focuses on clean silhouettes, timeless fits, and premium details that make everyday fashion feel elevated and refined.',
    image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 2,
    title: 'Crafted Essentials',
    desc: 'Each piece is curated to balance comfort, functionality, and modern minimal style for versatile wardrobes.',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 3,
    title: 'Modern Editorial',
    desc: 'The studio brings together premium visuals, seasonal edits, and contemporary fashion storytelling inspired by global lifestyle brands.',
    image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=80',
  },
];

export default function StudioPage() {
  return (
    <div className="min-h-screen bg-slate-50 px-6 py-10 md:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-left">
          <p className="mb-2 text-sm uppercase tracking-[0.3em] text-slate-500">
            Aurora Studio
          </p>
          <h1 className="text-4xl font-bold text-slate-900 md:text-5xl">
            Inside the Studio
          </h1>
          <p className="mt-4 max-w-3xl text-slate-600 leading-7">
            Explore the creative world behind Aurora. From design inspiration to
            premium product curation, the studio reflects a minimal luxury vision
            built for modern fashion lovers.
          </p>
        </div>

        <div className="overflow-hidden rounded-[32px] bg-white shadow-md">
          <div className="grid md:grid-cols-2">
            <div className="h-[320px] md:h-[520px]">
              <img
                src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1400&q=80"
                alt="Studio Banner"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-center p-8 text-left md:p-12">
              <p className="text-sm uppercase tracking-[0.25em] text-slate-500">
                Editorial Space
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-slate-900 md:text-4xl">
                Minimal fashion, premium identity
              </h2>
              <p className="mt-5 leading-7 text-slate-600">
                Aurora Studio represents the heart of the brand. It is where
                seasonal ideas, signature collections, and modern visual direction
                come together to build a luxury-inspired digital shopping
                experience.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <button className="rounded-full bg-slate-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-slate-700">
                  Explore Studio
                </button>
                <button className="rounded-full border border-slate-300 px-6 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100">
                  View Journal
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="rounded-3xl bg-white p-8 shadow-md">
            <p className="text-sm uppercase tracking-[0.25em] text-slate-500">
              Focus
            </p>
            <h3 className="mt-3 text-2xl font-semibold text-slate-900">
              Timeless Styling
            </h3>
            <p className="mt-4 leading-7 text-slate-600">
              The studio emphasizes simple shapes, clean palettes, and premium
              layering inspired by modern luxury retail aesthetics.
            </p>
          </div>

          <div className="rounded-3xl bg-white p-8 shadow-md">
            <p className="text-sm uppercase tracking-[0.25em] text-slate-500">
              Vision
            </p>
            <h3 className="mt-3 text-2xl font-semibold text-slate-900">
              Curated Identity
            </h3>
            <p className="mt-4 leading-7 text-slate-600">
              Every collection is presented with a strong editorial approach to
              create a sophisticated brand image and user journey.
            </p>
          </div>

          <div className="rounded-3xl bg-white p-8 shadow-md">
            <p className="text-sm uppercase tracking-[0.25em] text-slate-500">
              Craft
            </p>
            <h3 className="mt-3 text-2xl font-semibold text-slate-900">
              Premium Details
            </h3>
            <p className="mt-4 leading-7 text-slate-600">
              From product grids to campaign visuals, the studio experience is
              designed to feel polished, elegant, and immersive.
            </p>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8">
          {studioSections.map((item) => (
            <div
              key={item.id}
              className="grid overflow-hidden rounded-3xl bg-white shadow-md md:grid-cols-2"
            >
              <div className="h-[300px] md:h-full">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-col justify-center p-8 text-left md:p-10">
                <p className="text-sm uppercase tracking-[0.25em] text-slate-500">
                  Studio 0{item.id}
                </p>
                <h2 className="mt-3 text-3xl font-semibold text-slate-900">
                  {item.title}
                </h2>
                <p className="mt-4 leading-7 text-slate-600">
                  {item.desc}
                </p>
                <button className="mt-6 w-fit rounded-full bg-slate-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-slate-700">
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}