import React, { useEffect, useRef, useState } from 'react';
import MenuItem from '../MenuItem/MenuItem';
import styles from './MenuSection.module.css';

// --- Mapeamento de Imagens ---
// Empacota só as pastas do cardápio. As fotos estão em WebP, mas a planilha pode
// continuar usando o caminho antigo (ex: /assets/pizzas/marguerita.jpg): a busca
// ignora a extensão.
const imageContext = require.context('../../assets/', true, /^\.\/(pizzas|pizzas_doces|calzones|bebidas)\/.*\.(png|jpe?g|webp|svg)$/);
const stripExtension = (path) => path.replace(/\.[^./]+$/, '');
const imageMap = imageContext.keys().reduce((acc, item) => {
  acc[stripExtension(item.replace('./', '/assets/'))] = imageContext(item);
  return acc;
}, {});
const resolveImage = (url) => (url && imageMap[stripExtension(url)]) || url;

// "PIZZAS SALGADAS" -> "Pizzas salgadas" (a planilha manda tudo em maiúsculas)
const formatCategory = (name) => {
  const lower = String(name).toLocaleLowerCase('pt-BR');
  return lower.charAt(0).toLocaleUpperCase('pt-BR') + lower.slice(1);
};

const SectionTitle = () => <h2 className={`section-title ${styles.menuTitle}`}>Cardápio</h2>;
// --- FIM DO Mapeamento de Imagens ---

function MenuSection() {
  const [menuCategories, setMenuCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeCategory, setActiveCategory] = useState(null);
  const itemsRef = useRef(null);
  const barRef = useRef(null);

  useEffect(() => {
    const fetchMenuData = async () => {
      try {
        // SUBSTITUA ESTA URL PELA URL DE "Web app" QUE VOCÊ COPIOU DO APPS SCRIPT
        const appsScriptUrl = "https://script.google.com/macros/s/AKfycbz6gVwRAj391QEuUr19vUuD5zSpalwaxaD3pEq3X6dZSBHyAX-yIi3Qt0mqNsjK3sTO5A/exec";

        const response = await fetch(appsScriptUrl);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json(); // Já esperamos um JSON direto

        setMenuCategories(data);
        setLoading(false);
        if (data.length > 0) {
          setActiveCategory(data[0].category);
        }
      } catch (err) {
        console.error("[MenuSection] Erro ao carregar ou processar o cardápio do Apps Script:", err);
        setError("Erro ao carregar o cardápio. Por favor, verifique a URL do Apps Script ou a permissão da planilha.");
        setLoading(false);
      }
    };

    fetchMenuData();
  }, []);

  if (loading) {
    return (
      <section id="menu" className={styles.menuSection}>
        <SectionTitle />
        <p>Carregando cardápio...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section id="menu" className={styles.menuSection}>
        <SectionTitle />
        <p className={styles.errorMessage}>Erro: {error}</p>
      </section>
    );
  }

  if (menuCategories.length === 0 || menuCategories.every(cat => !cat.items || cat.items.length === 0)) {
    return (
      <section id="menu" className={styles.menuSection}>
        <SectionTitle />
        <p className={styles.noItemsMessage}>Nenhum item de cardápio disponível no momento.</p>
      </section>
    );
  }

  const allCategories = menuCategories.map(cat => cat.category);

  const filteredCategories = activeCategory
    ? menuCategories.filter(cat => cat.category === activeCategory)
    : menuCategories;

  const selectCategory = (category) => {
    setActiveCategory(category);
    // Se a pessoa já rolou a lista (a faixa de abas está grudada no topo),
    // volta para o primeiro item da categoria escolhida.
    const items = itemsRef.current;
    const bar = barRef.current;
    if (items && bar) {
      const offset = items.getBoundingClientRect().top - bar.getBoundingClientRect().bottom;
      if (offset < 0) {
        window.scrollTo({ top: window.scrollY + offset, behavior: 'auto' });
      }
    }
  };

  return (
    <section id="menu" className={styles.menuSection}>
      <SectionTitle />

      <div ref={barRef} className={styles.categoryBar}>
        <div className={styles.categoryTrack} role="tablist" aria-label="Categorias do cardápio">
          {allCategories.map(category => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              className={`${styles.categoryButton} ${activeCategory === category ? styles.active : ''}`}
              onClick={() => selectCategory(category)}
            >
              {formatCategory(category)}
            </button>
          ))}
        </div>
      </div>

      <div ref={itemsRef} className={styles.menuItems}>
        {filteredCategories.length === 0 && activeCategory && (
          <p className={styles.noItemsMessage}>Nenhum item na categoria "{activeCategory}" no momento.</p>
        )}

        {filteredCategories.map(categoryData => (
          (activeCategory === categoryData.category || !activeCategory) && (
            <div key={categoryData.category} className={styles.menuCategory}>
              <h3 className={styles.visuallyHidden}>{formatCategory(categoryData.category)}</h3>
              <div className={styles.menuItemsGrid}>
                {categoryData.items.map(item => (
                  <MenuItem
                    key={item.id}
                    item={{ ...item, imageUrl: resolveImage(item.imageUrl) }}
                  />
                ))}
              </div>
            </div>
          )
        ))}
      </div>
    </section>
  );
}

export default MenuSection;