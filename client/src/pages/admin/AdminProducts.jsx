const products = [
  { id: 1, name: 'Aura Headphones', stock: 10, price: 1299 },
  { id: 2, name: 'Luna Smart Watch', stock: 5, price: 2499 }
];

function AdminProducts() {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Admin products</h1>
        <a href="/admin/upload" className="rounded-full bg-brand-600 px-4 py-2 text-sm text-white">Add product</a>
      </div>
      <div className="mt-6 divide-y divide-slate-200">
        {products.map((product) => (
          <div key={product.id} className="flex items-center justify-between py-4">
            <div>
              <p className="font-semibold">{product.name}</p>
              <p className="text-sm text-slate-600">Stock: {product.stock}</p>
            </div>
            <div className="text-right">
              <p className="font-semibold">₹{product.price}</p>
              <p className="text-sm text-slate-500">Edit • Delete</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AdminProducts;
