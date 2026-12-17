// src/components/WhatsAppFloat/WhatsAppFloat.js
// Botão de pedido fixo no canto da tela, só no celular.

import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import styles from './WhatsAppFloat.module.css';
import { WHATSAPP_URL } from '../../config/contact';

function WhatsAppFloat() {
  return (
    <a
      href={WHATSAPP_URL}
      className={styles.floatButton}
      target="_blank"
      rel="noopener noreferrer"
    >
      <FaWhatsapp aria-hidden="true" />
      Pedir
    </a>
  );
}

export default WhatsAppFloat;
