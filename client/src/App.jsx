import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/customer/Home';
import ProductList from './pages/customer/ProductList';
import ProductDetails from './pages/customer/ProductDetails';
import Cart from './pages/customer/Cart';
import Checkout from './pages/checkout/Checkout';
import Payment from './pages/checkout/Payment';
import OrderSuccess from './pages/orders/OrderSuccess';
import OrderHistory from './pages/orders/OrderHistory';
import OrderTracking from './pages/orders/OrderTracking';
import Profile from './pages/customer/Profile';
import Wishlist from './pages/customer/Wishlist';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminProducts from './pages/admin/AdminProducts';
import AdminOrders from './pages/admin/AdminOrders';
import AdminUsers from './pages/admin/AdminUsers';
import AdminAnalytics from './pages/admin/AdminAnalytics';
import AdminUploadProduct from './pages/admin/AdminUploadProduct';
import NotFound from './pages/common/NotFound';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="products" element={<ProductList />} />
        <Route path="products/:id" element={<ProductDetails />} />
        <Route path="cart" element={<Cart />} />
        <Route path="checkout" element={<Checkout />} />
        <Route path="payment" element={<Payment />} />
        <Route path="order-success" element={<OrderSuccess />} />
        <Route path="orders" element={<OrderHistory />} />
        <Route path="orders/:id" element={<OrderTracking />} />
        <Route path="profile" element={<Profile />} />
        <Route path="wishlist" element={<Wishlist />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="admin" element={<AdminDashboard />} />
        <Route path="admin/products" element={<AdminProducts />} />
        <Route path="admin/orders" element={<AdminOrders />} />
        <Route path="admin/users" element={<AdminUsers />} />
        <Route path="admin/analytics" element={<AdminAnalytics />} />
        <Route path="admin/upload" element={<AdminUploadProduct />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
