import React from 'react';
import { useNavigate } from 'react-router-dom';

const categories = [
  {
    id: 'kurta',
    name: 'Kurta',
    image: 'https://images.unsplash.com/photo-1592878904946-b3cd8ae243d0?auto=format&fit=crop&w=800&q=80',
    desc: 'Classic and festive men’s kurtas',
  },
  {
    id: 'shirt',
    name: 'Shirt',
    image: 'https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=800&q=80',
    desc: 'Smart casual and formal shirts',
  },
  {
    id: 'pants',
    name: 'Pants',
    image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=800&q=80',
    desc: 'Tailored trousers and daily essentials',
  },
];

export default function MenPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen px-6 md:px-12 py-10 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10 text-left">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500 mb-2">
            Men Collection
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900">
            Shop Men
          </h1>
          <p className="mt-3 text-slate-600 max-w-2xl">
            Explore premium menswear collections with dedicated categories for
            kurta, shirt and pants.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((item) => (
            <div
              key={item.id}
              onClick={() => navigate(`/men/${item.id}`)}
              className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition duration-300 cursor-pointer group"
            >
              <div className="h-[380px] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
              </div>

              <div className="p-6 text-left">
                <h2 className="text-2xl font-semibold text-slate-900">
                  {item.name}
                </h2>
                <p className="text-slate-600 mt-2">{item.desc}</p>

                <button className="mt-5 px-5 py-3 rounded-full bg-slate-900 text-white text-sm font-medium hover:bg-slate-700 transition">
                  Explore {item.name}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}