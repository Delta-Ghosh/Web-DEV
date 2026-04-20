import React from 'react';

const collections = [
  {
    id: 1,
    title: 'Summer Essentials',
    desc: 'Lightweight silhouettes and breathable fabrics for everyday wear.',
    image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 2,
    title: 'Festive Edit',
    desc: 'Refined statement pieces designed for celebrations and special moments.',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 3,
    title: 'Minimal Monochrome',
    desc: 'A curated drop of neutral tones and clean premium layering.',
    image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=80',
  },
];

export default function CollectionsPage() {
  return (
    <div className="min-h-screen bg-slate-50 px-6 py-10 md:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-left">
          <p className="mb-2 text-sm uppercase tracking-[0.3em] text-slate-500">
            Signature Collections
          </p>
          <h1 className="text-4xl font-bold text-slate-900 md:text-5xl">
            Curated Collections
          </h1>
          <p className="mt-3 max-w-2xl text-slate-600">
            Explore premium seasonal edits, signature drops and curated essentials
            designed for modern wardrobes.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8">
          {collections.map((item) => (
            <div
              key={item.id}
              className="grid overflow-hidden rounded-3xl bg-white shadow-md md:grid-cols-2"
            >
              <div className="h-[320px] md:h-full">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-col justify-center p-8 text-left md:p-10">
                <p className="text-sm uppercase tracking-[0.25em] text-slate-500">
                  Collection 0{item.id}
                </p>
                <h2 className="mt-3 text-3xl font-semibold text-slate-900">
                  {item.title}
                </h2>
                <p className="mt-4 leading-7 text-slate-600">{item.desc}</p>
                <button className="mt-6 w-fit rounded-full bg-slate-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-slate-700">
                  Explore Collection
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}