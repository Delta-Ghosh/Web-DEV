import React from 'react';
import { useNavigate } from 'react-router-dom';

const categories = [
  {
    id: 'kurti',
    name: 'Kurti',
    image: 'https://images.unsplash.com/photo-1581044777550-4cfa60707c03?auto=format&fit=crop&w=800&q=80',
    desc: 'Elegant and everyday ethnic styles',
  },
  {
    id: 'tops',
    name: 'Tops',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80',
    desc: 'Trendy tops for casual and modern looks',
  },
  {
    id: 'jeans',
    name: 'Jeans',
    image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80',
    desc: 'Comfortable and stylish denim essentials',
  },
];

export default function WomenPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-10 md:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-left">
          <p className="mb-2 text-sm uppercase tracking-[0.3em] text-slate-500">
            Women Collection
          </p>
          <h1 className="text-4xl font-bold text-slate-900 md:text-5xl">
            Shop Women
          </h1>
          <p className="mt-3 max-w-2xl text-slate-600">
            Discover premium women’s fashion with dedicated categories for kurti,
            tops and jeans.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {categories.map((item) => (
            <div
              key={item.id}
              onClick={() => navigate(`/women/${item.id}`)}
              className="group cursor-pointer overflow-hidden rounded-3xl bg-white shadow-md transition duration-300 hover:shadow-xl"
            >
              <div className="h-[380px] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-6 text-left">
                <h2 className="text-2xl font-semibold text-slate-900">
                  {item.name}
                </h2>
                <p className="mt-2 text-slate-600">{item.desc}</p>
                <button className="mt-5 rounded-full bg-slate-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-slate-700">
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