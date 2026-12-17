// src/components/WhatsAppFloat/WhatsAppFloat.js
// Botão de pedido fixo no canto da tela, só no celular.
// Fica escondido enquanto os botões do hero estão visíveis, para não repetir o pedido.

import React, { useEffect, useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import styles from './WhatsAppFloat.module.css';
import { WHATSAPP_URL } from '../../config/contact';

function WhatsAppFloat() {
  const [heroButtonsVisible, setHeroButtonsVisible] = useState(true);

  useEffect(() => {
    const target = document.getElementById('hero-pedido');
    if (!target || !('IntersectionObserver' in window)) {
      setHeroButtonsVisible(false);
      return undefined;
    }
    const observer = new IntersectionObserver(([entry]) => {
      setHeroButtonsVisible(entry.isIntersecting);
    });
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <a
      href={WHATSAPP_URL}
      className={`${styles.floatButton} ${heroButtonsVisible ? styles.hidden : ''}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-hidden={heroButtonsVisible}
      tabIndex={heroButtonsVisible ? -1 : undefined}
    >
      <FaWhatsapp aria-hidden="true" />
      Pedir
    </a>
  );
}

export default WhatsAppFloat;
