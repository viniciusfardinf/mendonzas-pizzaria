// src/components/HeroSection/HeroSection.js

import React from 'react';
import styles from './HeroSection.module.css';
import heroBg from '../../assets/premio-panshow.jpg';

function HeroSection() {
  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.heroBackdrop} style={{ backgroundImage: `url(${heroBg})` }} aria-hidden="true"></div>
      <img
        src={heroBg}
        alt="Pizzaiolo da Mendonza's segurando o troféu de 1º lugar Melhor Pizza Capixaba da PanShow Gastronomia"
        className={styles.heroBackground}
      />

      <div className={styles.heroContent}>
        <h1>1º LUGAR: A MELHOR PIZZA CAPIXABA!</h1>
        <p>Reconhecida pela PanShow Gastronomia, a Mendonza’s Pizzaria conquistou o primeiro lugar com uma pizza que traduz nossa paixão pela gastronomia. Um reconhecimento que celebra dedicação, técnica, criatividade e o compromisso de levar até você uma experiência verdadeiramente única.</p>
        <a href="#menu" className={styles.heroButton}>Ver Cardápio</a>
      </div>
    </section>
  );
}

export default HeroSection;
