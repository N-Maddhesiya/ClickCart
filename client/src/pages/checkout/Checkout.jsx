function Checkout() {
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr]">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-semibold">Shipping details</h1>
        <div className="mt-4 grid gap-4">
          <input className="rounded-2xl border border-slate-300 px-4 py-3" placeholder="Full name" />
          <input className="rounded-2xl border border-slate-300 px-4 py-3" placeholder="Address" />
          <input className="rounded-2xl border border-slate-300 px-4 py-3" placeholder="City" />
          <input className="rounded-2xl border border-slate-300 px-4 py-3" placeholder="PIN code" />
        </div>
      </div>
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold">Payment summary</h2>
        <div className="mt-4 space-y-3 text-sm text-slate-600">
          <div className="flex justify-between"><span>Items</span><span>2</span></div>
          <div className="flex justify-between"><span>Delivery</span><span>Free</span></div>
          <div className="flex justify-between text-base font-semibold text-slate-800"><span>Total</span><span>₹3798</span></div>
        </div>
        <a href="/payment" className="mt-6 block rounded-full bg-brand-600 px-5 py-3 text-center text-white">Continue to payment</a>
      </div>
    </div>
  );
}

export default Checkout;
