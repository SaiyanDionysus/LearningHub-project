import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import Header from './components/Layout/Header';
import HomePage from './pages/HomePage';
import SectionsPage from './pages/SectionsPage';
import SectionDetailPage from './pages/SectionDetailPage';
import './index.css';

function App() {
  return (
    <Router>
      <Layout>
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/sections" element={<SectionsPage />} />
          <Route path="/section/:id" element={<SectionDetailPage />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;