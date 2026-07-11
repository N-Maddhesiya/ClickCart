const featuredProducts = [
  { id: 1, name: 'Aura Headphones', price: 1299, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80' },
  { id: 2, name: 'Luna Smart Watch', price: 2499, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80' },
  { id: 3, name: 'Nova Backpack', price: 899, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80' }
];

function Home() {
  return (
    <div className="space-y-10">
      <section className="overflow-hidden rounded-[2rem] bg-gradient-to-r from-brand-600 to-indigo-600 p-8 text-white shadow-lg lg:p-12">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="mb-3 text-sm uppercase tracking-[0.3em] text-indigo-100">New season drop</p>
            <h1 className="text-4xl font-bold sm:text-5xl">Shop smarter with ClickCart.</h1>
            <p className="mt-4 max-w-xl text-lg text-indigo-100">A polished full-stack shopping experience with modern design, secure checkout, and an admin workspace built for interviews.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="/products" className="rounded-full bg-white px-5 py-3 font-semibold text-brand-600">Browse products</a>
              <a href="/admin" className="rounded-full border border-white/40 px-5 py-3 font-semibold">Open admin</a>
            </div>
          </div>
          <div className="rounded-3xl bg-white/10 p-6 backdrop-blur">
            <div className="grid gap-4 sm:grid-cols-2">
              {['Fast delivery', 'Secure payments', 'Easy returns', 'Live inventory'].map((item) => (
                <div key={item} className="rounded-2xl border border-white/20 bg-white/10 p-4 text-sm">{item}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Featured products</h2>
          <a href="/products" className="text-sm font-medium text-brand-600">See all</a>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {featuredProducts.map((product) => (
            <div key={product.id} className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
              <img src={product.image} alt={product.name} className="h-44 w-full object-cover" />
              <div className="p-5">
                <h3 className="font-semibold">{product.name}</h3>
                <p className="mt-2 text-sm text-slate-600">Premium quality product curated for modern lifestyles.</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-lg font-bold text-brand-600">₹{product.price}</span>
                  <a href={`/products/${product.id}`} className="rounded-full bg-slate-900 px-3 py-2 text-sm text-white">View</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
