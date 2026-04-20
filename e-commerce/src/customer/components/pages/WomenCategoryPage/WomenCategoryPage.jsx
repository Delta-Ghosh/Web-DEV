import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import products from '../../../../Data/products';

export default function WomenCategoryPage({ addToCart }) {
  const { category } = useParams();
  const navigate = useNavigate();

  const filteredProducts = products.filter(
    (product) => product.gender === 'women' && product.category === category
  );

  const pageTitle = category?.charAt(0).toUpperCase() + category?.slice(1);

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-10 md:px-12">
      <div className="mx-auto max-w-7xl">
        <button
          onClick={() => navigate('/women')}
          className="mb-6 rounded-full border border-slate-300 px-5 py-2 text-slate-700 hover:bg-white"
        >
          ← Back to Women
        </button>

        <div className="mb-10 text-left">
          <p className="mb-2 text-sm uppercase tracking-[0.3em] text-slate-500">
            Women / {pageTitle}
          </p>
          <h1 className="text-4xl font-bold text-slate-900">{pageTitle}</h1>
          <p className="mt-3 text-slate-600">
            Browse only women’s {category} collection.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="overflow-hidden rounded-3xl bg-white shadow-md transition hover:shadow-xl"
            >
              <div
                className="h-[360px] overflow-hidden cursor-pointer"
                onClick={() => navigate(`/product/${product.id}`)}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover transition duration-500 hover:scale-105"
                />
              </div>

              <div className="p-5 text-left">
                <h2
                  className="text-lg font-semibold text-slate-900 cursor-pointer"
                  onClick={() => navigate(`/product/${product.id}`)}
                >
                  {product.name}
                </h2>
                <p className="mt-1 text-slate-600">₹{product.price}</p>

                <div className="mt-4 flex gap-3">
                  <button
                    onClick={() =>
                      addToCart({
                        ...product,
                        selectedSize: product.sizes?.[0] || 'Free Size',
                      })
                    }
                    className="rounded-full bg-slate-900 px-4 py-2 text-sm text-white"
                  >
                    Add to Bag
                  </button>

                  <button
                    onClick={() => navigate(`/product/${product.id}`)}
                    className="rounded-full border border-slate-300 px-4 py-2 text-sm"
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <p className="mt-10 text-slate-600">No products found in this category.</p>
        )}
      </div>
    </div>
  );
}