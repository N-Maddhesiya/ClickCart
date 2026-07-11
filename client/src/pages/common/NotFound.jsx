function NotFound() {
  return (
    <div className="rounded-3xl bg-white p-10 text-center shadow-sm">
      <h1 className="text-4xl font-bold text-slate-800">404</h1>
      <p className="mt-3 text-slate-600">The page you are looking for does not exist.</p>
      <a href="/" className="mt-6 inline-block rounded-full bg-brand-600 px-5 py-2 text-white">
        Back to Home
      </a>
    </div>
  );
}

export default NotFound;
