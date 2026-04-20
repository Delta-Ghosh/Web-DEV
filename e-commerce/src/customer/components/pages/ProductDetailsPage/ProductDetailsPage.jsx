import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import products from '../../../../Data/products';
export default function ProductDetailsPage({ addToCart }) {
  const { productId } = useParams();
  const navigate = useNavigate();
  const [selectedSize, setSelectedSize] = useState('');

  const product = products.find((item) => item.id === productId);

  if (!product) {
    return (
      <div className="min-h-screen bg-slate-50 px-6 py-16">
        <div className="mx-auto max-w-5xl text-center">
          <h1 className="text-3xl font-bold text-slate-900">Product not found</h1>
          <button
            onClick={() => navigate('/')}
            className="mt-6 rounded-full bg-slate-900 px-6 py-3 text-white"
          >
            Go Home
          </button>
        </div>
      </div>
    );
  }

  const handleAddToBag = () => {
    addToCart({
      ...product,
      selectedSize: selectedSize || product.sizes[0],
    });
    navigate('/cart')
  };

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-10 md:px-12">
      <div className="mx-auto max-w-7xl">
        <button
          onClick={() => navigate(-1)}
          className="mb-6 rounded-full border border-slate-300 px-5 py-2 text-slate-700 hover:bg-white"
        >
          ← Back
        </button>

        <div className="grid gap-10 rounded-[32px] bg-white p-6 shadow-md md:grid-cols-2 md:p-10">
          <div className="overflow-hidden rounded-[28px]">
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex flex-col justify-center text-left">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500">
              {product.gender} / {product.category}
            </p>

            <h1 className="mt-3 text-4xl font-bold text-slate-900">
              {product.name}
            </h1>

            <p className="mt-4 text-2xl font-semibold text-slate-900">
              ₹{product.price}
            </p>

            <p className="mt-6 leading-7 text-slate-600">
              {product.description}
            </p>

            <div className="mt-8">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
                Select Size
              </p>

              <div className="flex flex-wrap gap-3">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`rounded-full border px-5 py-2 text-sm font-medium transition ${
                      selectedSize === size
                        ? 'border-slate-900 bg-slate-900 text-white'
                        : 'border-slate-300 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <button
                onClick={handleAddToBag}
                className="rounded-full bg-slate-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-slate-700"
              >
                Add to Bag
              </button>

              <button
                className="rounded-full border border-slate-300 px-6 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
              >
                Wishlist
              </button>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                  Fabric Feel
                </p>
                <p className="mt-2 text-sm text-slate-700">
                  Premium quality with a soft refined finish.
                </p>
              </div>

              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                  Fit
                </p>
                <p className="mt-2 text-sm text-slate-700">
                  Designed for a modern flattering silhouette.
                </p>
              </div>

              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                  Delivery
                </p>
                <p className="mt-2 text-sm text-slate-700">
                  Fast delivery and premium packaging available.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}