function OrderTracking() {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-semibold">Order tracking</h1>
      <div className="mt-6 rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
        <p className="font-semibold text-slate-800">Current status: Packed</p>
        <p className="mt-2">Your order has been packed and is on the way to the shipping hub.</p>
      </div>
    </div>
  );
}

export default OrderTracking;
