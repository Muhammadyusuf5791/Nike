import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="nike-footer">
      <div className="footer-container">
        {/* Top section - Links */}
        <div className="footer-top">
          <div className="footer-column">
            <h3>Yordam</h3>
            <ul>
              <li><a href="/help">Yordam Markazi</a></li>
              <li><a href="/order-status">Buyurtma holati</a></li>
              <li><a href="/shipping">Yetkazib berish</a></li>
              <li><a href="/returns">Qaytarish</a></li>
              <li><a href="/payment-options">To'lov usullari</a></li>
              <li><a href="/contact">Biz bilan bog'lanish</a></li>
            </ul>
          </div>
          
          <div className="footer-column">
            <h3>Kompaniya haqida</h3>
            <ul>
              <li><a href="/about">Nike haqida</a></li>
              <li><a href="/news">Yangiliklar</a></li>
              <li><a href="/careers">Karyera</a></li>
              <li><a href="/investors">Investorlar</a></li>
              <li><a href="/sustainability">Barqarorlik</a></li>
            </ul>
          </div>
          
          <div className="footer-column">
            <h3>Sport</h3>
            <ul>
              <li><a href="/football">Futbol</a></li>
              <li><a href="/running">Yugurish</a></li>
              <li><a href="/basketball">Basketbol</a></li>
              <li><a href="/training">Mashqlar</a></li>
              <li><a href="/skateboarding">Skateboard</a></li>
            </ul>
          </div>
          
          <div className="footer-column">
            <h3>Ijtimoiy tarmoqlar</h3>
            <div className="social-icons">
              <a href="https://twitter.com/nike" aria-label="Twitter"><i className="fab fa-twitter"></i></a>
              <a href="https://facebook.com/nike" aria-label="Facebook"><i className="fab fa-facebook-f"></i></a>
              <a href="https://instagram.com/nike" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
              <a href="https://youtube.com/nike" aria-label="YouTube"><i className="fab fa-youtube"></i></a>
            </div>
          </div>
        </div>
        
        {/* Middle section - Location selector */}
        <div className="footer-middle">
          <div className="location-selector">
            <i className="fas fa-map-marker-alt"></i>
            <span>O'zbekiston</span>
          </div>
          <div className="copyright">
            © {new Date().getFullYear()} Nike, Inc. Barcha huquqlar himoyalangan
          </div>
        </div>
        
        {/* Bottom section - Legal links */}
        <div className="footer-bottom">
          <div className="legal-links">
            <a href="/terms">Foydalanish shartlari</a>
            <a href="/privacy">Maxfiylik siyosati</a>
            <a href="/cookies">Cookie sozlamalari</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;