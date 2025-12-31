import React from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import ProductsApp from 'ProductsApp/ProductsApp';
import DashboardApp from 'DashboardApp/DashboardApp';

const App = () => {
  return (
    <Router>
      <div style={{ padding: '20px' }}>
        <h1>App Shell</h1>
        <nav style={{ marginBottom: '20px', borderBottom: '1px solid #e0e0e0', paddingBottom: '10px' }}>
          <Link to="/" style={{ marginRight: '15px', textDecoration: 'none', color: '#1976d2', fontWeight: '500' }}>首页</Link>
          <Link to="/products" style={{ marginRight: '15px', textDecoration: 'none', color: '#1976d2', fontWeight: '500' }}>产品</Link>
          <Link to="/dashboard" style={{ marginRight: '15px', textDecoration: 'none', color: '#1976d2', fontWeight: '500' }}>仪表板</Link>
        </nav>
        <Routes>
          <Route path="/products" element={<ProductsApp />} />
          <Route path="/dashboard" element={<DashboardApp />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;