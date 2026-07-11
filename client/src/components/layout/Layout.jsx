import { Outlet, Link } from 'react-router-dom';

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Products', to: '/products' },
  { label: 'Wishlist', to: '/wishlist' },
  { label: 'Cart', to: '/cart' },
  { label: 'Admin', to: '/admin' }
];

function Layout() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <header className="border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:px-8">
          <Link to="/" className="text-2xl font-bold text-brand-600">ClickCart</Link>
          <nav className="hidden gap-6 md:flex">
            {navItems.map((item) => (
              <Link key={item.to} to={item.to} className="text-sm font-medium hover:text-brand-600">
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex gap-3">
            <Link to="/login" className="rounded-full border border-slate-300 px-4 py-2 text-sm">Login</Link>
            <Link to="/register" className="rounded-full bg-brand-600 px-4 py-2 text-sm text-white">Sign up</Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
        <Outlet />
      </main>

      <footer className="border-t border-slate-200 bg-white py-6">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 text-sm text-slate-600 lg:px-8">
          <p>© 2026 ClickCart. Built for modern e-commerce demos.</p>
          <p>Secure checkout, admin management, and responsive product experiences.</p>
        </div>
      </footer>
    </div>
  );
}

export default Layout;
