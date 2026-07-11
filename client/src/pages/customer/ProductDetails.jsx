function ProductDetails() {
  return (
    <div className="grid gap-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:grid-cols-[0.9fr_1.1fr]">
      <div className="rounded-3xl bg-slate-100 p-10 text-center text-slate-500">Product image preview</div>
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">Featured item</p>
        <h1 className="mt-2 text-3xl font-semibold">Aura Headphones</h1>
        <p className="mt-4 text-slate-600">Immersive sound, long battery life, and premium design in one compact device.</p>
        <div className="mt-5 flex items-center gap-4">
          <span className="text-3xl font-bold text-brand-600">₹1299</span>
          <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">In stock</span>
        </div>
        <div className="mt-6 flex gap-3">
          <a href="/cart" className="rounded-full bg-brand-600 px-5 py-3 text-white">Add to cart</a>
          <a href="/wishlist" className="rounded-full border border-slate-300 px-5 py-3">Add to wishlist</a>
        </div>
        <div className="mt-8 rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
          <p className="font-semibold text-slate-800">Why customers love it</p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>Noise cancellation for deeper focus</li>
            <li>Comfortable over-ear fit</li>
            <li>Quick charging and durable battery</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
