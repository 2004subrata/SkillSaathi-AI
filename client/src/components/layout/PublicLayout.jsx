import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

/**
 * Public site shell: navbar + routed page + footer.
 */
const PublicLayout = () => (
  <div className="flex min-h-screen flex-col bg-page-bg">
    <Navbar />
    <main className="flex-1">
      <Outlet />
    </main>
    <Footer />
  </div>
);

export default PublicLayout;
