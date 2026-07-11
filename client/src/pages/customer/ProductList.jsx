const products = [
  { id: 1, name: 'Aura Headphones', category: 'Audio', price: 1299, rating: 4.8, stock: 10 },
  { id: 2, name: 'Luna Smart Watch', category: 'Wearables', price: 2499, rating: 4.7, stock: 5 },
  { id: 3, name: 'Nova Backpack', category: 'Travel', price: 899, rating: 4.5, stock: 12 },
  { id: 4, name: 'Pixel Speaker', category: 'Audio', price: 1599, rating: 4.6, stock: 7 }
];

function ProductList() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Products</h1>
          <p className="text-sm text-slate-600">Search, filter, sort, and buy from our curated catalog.</p>
        </div>
        <div className="rounded-full border border-slate-300 px-4 py-2 text-sm text-slate-600">4 products • 2 categories</div>
      </div>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {products.map((product) => (
          <div key={product.id} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-4 rounded-2xl bg-slate-100 p-6 text-center text-sm text-slate-500">Image placeholder</div>
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">{product.category}</span>
              <span className="text-sm text-slate-500">⭐ {product.rating}</span>
            </div>
            <h3 className="mt-3 font-semibold">{product.name}</h3>
            <p className="mt-2 text-sm text-slate-600">Available stock: {product.stock}</p>
            <div className="mt-4 flex items-center justify-between">
              <span className="text-lg font-bold text-brand-600">₹{product.price}</span>
              <a href={`/products/${product.id}`} className="rounded-full bg-slate-900 px-3 py-2 text-sm text-white">Buy now</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
