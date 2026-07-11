function AdminUploadProduct() {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-semibold">Upload product</h1>
      <div className="mt-6 grid gap-4">
        <input className="rounded-2xl border border-slate-300 px-4 py-3" placeholder="Product name" />
        <input className="rounded-2xl border border-slate-300 px-4 py-3" placeholder="Price" />
        <input className="rounded-2xl border border-slate-300 px-4 py-3" placeholder="Stock" />
        <textarea className="rounded-2xl border border-slate-300 px-4 py-3" placeholder="Description" rows="4" />
        <button className="rounded-full bg-brand-600 px-5 py-3 text-white">Upload</button>
      </div>
    </div>
  );
}

export default AdminUploadProduct;
