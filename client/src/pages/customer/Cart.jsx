const items = [
  { id: 1, name: 'Aura Headphones', price: 1299, quantity: 1 },
  { id: 2, name: 'Luna Smart Watch', price: 2499, quantity: 2 }
];

function Cart() {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="space-y-4">
        {items.map((item) => (
          <div key={item.id} className="flex items-center justify-between rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <div>
              <h3 className="font-semibold">{item.name}</h3>
              <p className="text-sm text-slate-600">Qty: {item.quantity}</p>
            </div>
            <div className="text-right">
              <p className="font-semibold">₹{item.price * item.quantity}</p>
              <button className="text-sm text-brand-600">Remove</button>
            </div>
          </div>
        ))}
      </div>
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold">Order summary</h2>
        <div className="mt-4 space-y-3 text-sm text-slate-600">
          <div className="flex justify-between"><span>Subtotal</span><span>₹{subtotal}</span></div>
          <div className="flex justify-between"><span>Shipping</span><span>Free</span></div>
          <div className="flex justify-between text-base font-semibold text-slate-800"><span>Total</span><span>₹{subtotal}</span></div>
        </div>
        <a href="/checkout" className="mt-6 block rounded-full bg-brand-600 px-5 py-3 text-center text-white">Proceed to checkout</a>
      </div>
    </div>
  );
}

export default Cart;
