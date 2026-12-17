// src/components/Header/Header.js

import React, { useEffect, useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import styles from './Header.module.css';
import logo from '../../assets/logo.webp';
import { WHATSAPP_URL } from '../../config/contact';

function Header() {
  // Transparente sobre o hero; ganha fundo sólido depois que o hero sai da tela.
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`${styles.mainHeader} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`${styles.container} ${styles.headerContainer}`}>
        <a href="#hero" className={styles.logo} aria-label="Mendonza's Pizzaria - Voltar ao topo">
          <img src={logo} alt="" width="56" height="56" />
        </a>

        <nav className={styles.mainNav} aria-label="Principal">
          <ul>
            <li><a href="#biografia" className={styles.navLink}>Biografia</a></li>
            <li><a href="#menu" className={styles.navLink}>Cardápio</a></li>
            <li><a href="#contato" className={styles.navLink}>Contato</a></li>
          </ul>
          <a
            href={WHATSAPP_URL}
            className={styles.orderButton}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaWhatsapp aria-hidden="true" />
            Pedir pelo WhatsApp
          </a>
        </nav>
      </div>
    </header>
  );
}

export default Header;
