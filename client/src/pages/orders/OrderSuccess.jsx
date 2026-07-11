function OrderSuccess() {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
      <h1 className="text-3xl font-semibold">Order placed successfully</h1>
      <p className="mt-3 text-slate-600">Your order is confirmed and is moving into processing.</p>
      <div className="mt-6 flex justify-center gap-3">
        <a href="/orders" className="rounded-full bg-brand-600 px-5 py-3 text-white">View orders</a>
        <a href="/" className="rounded-full border border-slate-300 px-5 py-3">Continue shopping</a>
      </div>
    </div>
  );
}

export default OrderSuccess;
