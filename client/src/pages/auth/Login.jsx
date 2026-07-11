function Login() {
  return (
    <div className="mx-auto max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      <h1 className="text-2xl font-semibold">Login</h1>
      <p className="mt-2 text-sm text-slate-600">Access your dashboard, orders, and saved carts.</p>
      <div className="mt-6 space-y-4">
        <input className="w-full rounded-2xl border border-slate-300 px-4 py-3" placeholder="Email" />
        <input className="w-full rounded-2xl border border-slate-300 px-4 py-3" placeholder="Password" type="password" />
        <button className="w-full rounded-full bg-brand-600 px-5 py-3 text-white">Login</button>
      </div>
    </div>
  );
}

export default Login;
