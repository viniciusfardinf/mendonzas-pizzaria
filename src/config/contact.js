// src/config/contact.js
// Contato da pizzaria usado no header, no hero, no botão flutuante e no rodapé.

export const WHATSAPP_NUMBER = '5528999254315';
export const WHATSAPP_MESSAGE = 'Olá! Gostaria de fazer um pedido.';
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
