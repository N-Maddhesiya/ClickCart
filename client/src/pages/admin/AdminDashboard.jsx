const stats = [
  { label: 'Revenue', value: '₹1.2L' },
  { label: 'Orders', value: '320' },
  { label: 'Users', value: '89' },
  { label: 'Products', value: '24' }
];

function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-semibold">Admin dashboard</h1>
        <p className="mt-2 text-sm text-slate-600">Manage orders, inventory, users, and campaign performance from a single view.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">{stat.label}</p>
            <p className="mt-2 text-2xl font-semibold">{stat.value}</p>
          </div>
        ))}
      </div>
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold">Quick links</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          <a href="/admin/products" className="rounded-full bg-brand-600 px-4 py-2 text-sm text-white">Products</a>
          <a href="/admin/orders" className="rounded-full border border-slate-300 px-4 py-2 text-sm">Orders</a>
          <a href="/admin/users" className="rounded-full border border-slate-300 px-4 py-2 text-sm">Users</a>
          <a href="/admin/analytics" className="rounded-full border border-slate-300 px-4 py-2 text-sm">Analytics</a>
          <a href="/admin/upload" className="rounded-full border border-slate-300 px-4 py-2 text-sm">Upload product</a>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
