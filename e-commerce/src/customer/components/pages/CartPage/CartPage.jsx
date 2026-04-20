import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function CartPage({
  cartItems,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
}) {
  const navigate = useNavigate();

  const normalizedCartItems = cartItems.map((item) => ({
    ...item,
    quantity: item.quantity || 1,
  }));

  const subtotal = normalizedCartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const delivery = normalizedCartItems.length > 0 ? 99 : 0;
  const total = subtotal + delivery;

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-10 md:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-left">
          <p className="mb-2 text-sm uppercase tracking-[0.3em] text-slate-500">
            Shopping Bag
          </p>
          <h1 className="text-4xl font-bold text-slate-900 md:text-5xl">
            Your Cart
          </h1>
          <p className="mt-3 max-w-2xl text-slate-600">
            Review your selected products, update quantity, and continue to checkout.
          </p>
        </div>

        {normalizedCartItems.length === 0 ? (
          <div className="rounded-[32px] bg-white p-10 text-center shadow-md">
            <h2 className="text-2xl font-semibold text-slate-900">Your bag is empty</h2>
            <p className="mt-3 text-slate-600">
              Add some premium essentials to your cart.
            </p>
            <button
              onClick={() => navigate('/')}
              className="mt-6 rounded-full bg-slate-900 px-6 py-3 text-sm font-medium text-white"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1.6fr_0.9fr]">
            <div className="space-y-6">
              {normalizedCartItems.map((item) => (
                <div
                  key={`${item.id}-${item.selectedSize}`}
                  className="grid gap-5 rounded-[28px] bg-white p-5 shadow-md md:grid-cols-[180px_1fr]"
                >
                  <div className="h-[220px] overflow-hidden rounded-[24px]">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="flex flex-col justify-between text-left">
                    <div>
                      <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
                        {item.gender} / {item.category}
                      </p>
                      <h2 className="mt-2 text-2xl font-semibold text-slate-900">
                        {item.name}
                      </h2>
                      <p className="mt-2 text-lg font-medium text-slate-900">
                        ₹{item.price}
                      </p>
                      <p className="mt-2 text-sm text-slate-600">
                        Size: {item.selectedSize || 'Default'}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-4">
                      <div className="flex items-center overflow-hidden rounded-full border border-slate-300">
                        <button
                          onClick={() => decreaseQuantity(item.id, item.selectedSize)}
                          className="px-4 py-2 text-lg text-slate-700 hover:bg-slate-100"
                        >
                          -
                        </button>

                        <span className="min-w-[48px] px-4 py-2 text-center text-base font-bold text-black">
                            {item.quantity}
                        </span>

                        <button
                          onClick={() => increaseQuantity(item.id, item.selectedSize)}
                          className="px-4 py-2 text-lg text-slate-700 hover:bg-slate-100"
                        >
                          +
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.id, item.selectedSize)}
                        className="rounded-full border border-red-200 px-5 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
                      >
                        Remove
                      </button>

                      <button
                        onClick={() => navigate(`/product/${item.id}`)}
                        className="rounded-full border border-slate-300 px-5 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
                      >
                        View Product
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="h-fit rounded-[28px] bg-white p-6 shadow-md">
              <p className="text-sm uppercase tracking-[0.25em] text-slate-500">
                Order Summary
              </p>

              <div className="mt-6 space-y-4">
                <div className="flex items-center justify-between text-slate-600">
                  <span>Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>

                <div className="flex items-center justify-between text-slate-600">
                  <span>Delivery</span>
                  <span>₹{delivery}</span>
                </div>

                <div className="border-t border-slate-200 pt-4">
                  <div className="flex items-center justify-between text-lg font-semibold text-slate-900">
                    <span>Total</span>
                    <span>₹{total}</span>
                  </div>
                </div>
              </div>

              <button className="mt-8 w-full rounded-full bg-slate-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-slate-700">
                Proceed to Checkout
              </button>

              <button
                onClick={() => navigate('/')}
                className="mt-4 w-full rounded-full border border-slate-300 px-6 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}