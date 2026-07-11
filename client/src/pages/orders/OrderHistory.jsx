const orders = [
  { id: 'ORD-1001', status: 'Paid', total: 1299 },
  { id: 'ORD-1002', status: 'Packed', total: 2499 }
];

function OrderHistory() {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-semibold">Order history</h1>
      <div className="mt-6 divide-y divide-slate-200">
        {orders.map((order) => (
          <div key={order.id} className="flex items-center justify-between py-4">
            <div>
              <p className="font-semibold">{order.id}</p>
              <p className="text-sm text-slate-600">Status: {order.status}</p>
            </div>
            <div className="text-right">
              <p className="font-semibold">₹{order.total}</p>
              <a href={`/orders/${order.id}`} className="text-sm text-brand-600">Track</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default OrderHistory;
