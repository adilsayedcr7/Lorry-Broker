import React from 'react';
import Sidebar from './Sidebar';
import TopNavbar from './TopNavbar';

const Layout = ({ children, onLogout, userRole = 'admin', isDarkMode, toggleTheme, activePage, isKycPending }) => {
  return (
    <div style={{ 
      display: 'flex', 
      height: '100vh', 
      backgroundColor: 'var(--bg-color)',
      padding: 'var(--outer-padding)',
      gap: 'var(--island-gap)',
      boxSizing: 'border-box'
    }}>
      <Sidebar userRole={userRole} activePage={activePage} isKycPending={isKycPending} />
      <div style={{ 
        flex: 1, 
        display: 'flex', 
        flexDirection: 'column',
        gap: 'var(--island-gap)',
        minWidth: 0,
        contain: 'layout style',
      }}>
        <TopNavbar onLogout={onLogout} userRole={userRole} isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
        <main style={{ 
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          gap: 'var(--island-gap)',
          overflowY: 'auto',
          minHeight: 0
        }}>
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;

