function Payment() {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      <h1 className="text-2xl font-semibold">Secure payment</h1>
      <p className="mt-3 text-slate-600">Your payment is handled securely through a Razorpay-style flow with server-side verification.</p>
      <div className="mt-6 rounded-2xl bg-slate-50 p-5 text-sm text-slate-600">
        <p className="font-semibold text-slate-800">Demo payment flow</p>
        <p className="mt-2">In production, this page opens Razorpay Checkout and verifies the payment on the backend before creating an order.</p>
      </div>
      <a href="/order-success" className="mt-6 inline-block rounded-full bg-brand-600 px-5 py-3 text-white">Pay now</a>
    </div>
  );
}

export default Payment;
