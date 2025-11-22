import React, { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import { initializeMockData } from '../../utils/mockData';
const Layout: React.FC = () => {
  useEffect(() => {
    // Initialize mock data on first load
    initializeMockData();
  }, []);
  return <div className="flex flex-col min-h-screen bg-gray-50">
      <Header />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>;
};
export default Layout;