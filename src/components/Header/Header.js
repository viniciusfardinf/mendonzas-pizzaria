// src/components/Header/Header.js

import React, { useEffect, useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import styles from './Header.module.css';
import logo from '../../assets/logo.webp';
import { WHATSAPP_URL } from '../../config/contact';

// Cardápio primeiro: é o que a maioria das pessoas procura
const NAV_LINKS = [
  { id: 'menu', label: 'Cardápio' },
  { id: 'biografia', label: 'Biografia' },
  { id: 'contato', label: 'Contato' },
];

// A seção atual é a última cujo topo já passou de 40% da altura da tela
// (ou o rodapé, quando a página chegou ao fim).
function findCurrentSection() {
  const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
  if (nearBottom) return 'contato';
  let current = null;
  ['biografia', 'menu', 'contato'].forEach((id) => {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) current = id;
  });
  return current;
}

function Header() {
  // Transparente sobre o hero; ganha fundo sólido depois que o hero sai da tela.
  const [scrolled, setScrolled] = useState(false);
  const [currentSection, setCurrentSection] = useState(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > window.innerHeight * 0.6);
      setCurrentSection(findCurrentSection());
    };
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
            {NAV_LINKS.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className={`${styles.navLink} ${currentSection === id ? styles.current : ''}`}
                  aria-current={currentSection === id ? 'location' : undefined}
                >
                  {label}
                </a>
              </li>
            ))}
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
