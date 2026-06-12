import { Routes, Route } from 'react-router-dom';
import Layout from '@/components/Layout';
import Home from '@/pages/Home';
import Shop from '@/pages/Shop';
import ProductDetail from '@/pages/ProductDetail';
import Lookbook from '@/pages/Lookbook';
import About from '@/pages/About';
import Stores from '@/pages/Stores';
import CustomerCare from '@/pages/CustomerCare';
import SizeGuide from '@/pages/SizeGuide';
import Account from '@/pages/Account';
import Checkout from '@/pages/Checkout';

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/shop/:slug" element={<ProductDetail />} />
        <Route path="/lookbook" element={<Lookbook />} />
        <Route path="/about" element={<About />} />
        <Route path="/stores" element={<Stores />} />
        <Route path="/customer-care" element={<CustomerCare />} />
        <Route path="/size-guide" element={<SizeGuide />} />
        <Route path="/account" element={<Account />} />
        <Route path="/checkout" element={<Checkout />} />
      </Routes>
    </Layout>
  );
}
