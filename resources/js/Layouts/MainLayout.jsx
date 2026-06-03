// src/layouts/MainLayout.jsx
import React, { useState, useEffect } from 'react';
import Header from '@/Components/HeaderFooter/Header';
import Footer from '@/Components/HeaderFooter/Footer';
import AuthModal from '@/Components/AuthModal'; // ← новый компонент
import '../../css/MainLayout.css';

const MainLayout = ({
  children, auth, flash, showModal = null, }) => {
  // Ping для поддержания сессии
  useEffect(() => {
    const pingInterval = setInterval(() => {
      fetch('/ping', { method: 'GET', credentials: 'same-origin' }).catch(() => { });
    }, 5000);
    return () => clearInterval(pingInterval);
  }, []);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLogin, setIsLogin] = useState(true);
  useEffect(() => {
    if (showModal === 'login') {
      setIsModalOpen(true);
      setIsLogin(true);
    } else if (showModal === 'register') {
      setIsModalOpen(true);
      setIsLogin(false);
    }
  }, [showModal]);


  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="main-layout">
      <Header
        setIsModalOpen={setIsModalOpen}
        setIsLogin={setIsLogin}
        flash={flash}
      />
      <main>
        <div className="bg-animation">
          <div className="golden-orbit orbit-1"></div>
          <div className="golden-orbit orbit-2"></div>
        </div>
        {children}</main>

      <AuthModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        isLogin={isLogin}
        setIsLogin={setIsLogin}
        onLoginSuccess={() => {
          setIsModalOpen(false);
        }}
        onRegisterSuccess={() => {
          setIsModalOpen(false);
        }}
      />
      <Footer />


    </div>

  );
};

export default MainLayout;