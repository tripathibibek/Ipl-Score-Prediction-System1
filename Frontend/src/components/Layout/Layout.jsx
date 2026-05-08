// src/components/Layout/Layout.jsx
import React from 'react';
import Header from './Header';
import Sidebar from './Sidebar';
import Footer from './Footer';
// Create this file

const Layout = ({ children }) => {
  return (
    <div className="layout" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />
      <div style={{ display: 'flex', flex: 1, position: 'relative' }}>
        <Sidebar />
        <main style={{
          flex: 1,
          marginLeft: '280px', // Responsive margin to accommodate the 240px wide fixed sidebar
          marginTop: '40px',
          padding: '0 32px 40px',
          width: 'calc(100% - 280px)',
          minHeight: 'calc(100vh - 120px)'
        }}>
          {children}
          <Footer />
        </main>
      </div>
    </div>
  );
};

export default Layout;