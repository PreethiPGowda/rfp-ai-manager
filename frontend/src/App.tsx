import { Routes, Route, Link, NavLink } from 'react-router-dom';
import { RfpListPage } from './pages/RfpListPage';
import { VendorListPage } from './pages/VendorListPage';
import { RfpDetailPage } from './pages/RfpDetailPage';

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `px-3 py-1 rounded ${
    isActive ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-800'
  }`;

const App = () => {
  return (
    <div
      style={{
        fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
        minHeight: '100vh',
        background: '#f3f4f6',
      }}
    >
      <header
        style={{
          background: '#111827',
          color: 'white',
          padding: '12px 24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Link
          to="/"
          style={{ color: 'white', textDecoration: 'none', fontWeight: 600 }}
        >
          RFP AI Manager
        </Link>

        <nav style={{ display: 'flex', gap: '8px' }}>
          <NavLink to="/" className={linkClass}>
            RFPs
          </NavLink>
          <NavLink to="/vendors" className={linkClass}>
            Vendors
          </NavLink>
        </nav>
      </header>

      <main style={{ padding: '16px 24px' }}>
        <Routes>
          <Route path="/" element={<RfpListPage />} />
          <Route path="/rfps/:id" element={<RfpDetailPage />} />
          <Route path="/vendors" element={<VendorListPage />} />
        </Routes>
      </main>
    </div>
  );
};

export default App;
