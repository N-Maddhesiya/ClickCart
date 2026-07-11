const wishlist = [
  { id: 1, name: 'Aura Headphones', price: 1299 },
  { id: 2, name: 'Pixel Speaker', price: 1599 }
];

function Wishlist() {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-semibold">Wishlist</h1>
      <div className="mt-6 divide-y divide-slate-200">
        {wishlist.map((item) => (
          <div key={item.id} className="flex items-center justify-between py-4">
            <div>
              <p className="font-semibold">{item.name}</p>
              <p className="text-sm text-slate-600">₹{item.price}</p>
            </div>
            <a href="/cart" className="rounded-full bg-brand-600 px-4 py-2 text-sm text-white">Move to cart</a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Wishlist;
