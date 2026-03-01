import { useState, useMemo, useEffect } from 'react';
import FoodCard from '../components/FoodCard';
import imgEwaAgoyin from '../assets/Ewa Agoyin.jpg';
import imgChicken from '../assets/Chicken.jpg';
import imgPonmo from '../assets/Ponmo.jpg';
import imgPlantain from '../assets/Fried Plantain (Nigerian style).jpg';
import imgPanlaFish from '../assets/panla fish.jpg';

const MENU_DATA = {
    main: [
        { id: 'm3', name: 'Ewa Agoyin', price: 1200, image: imgEwaAgoyin, badges: [{ text: 'Bestseller', type: 'bestseller' }, { text: 'Spicy 🌶️', type: 'spicy' }] },
    ],
    proteins: [
        { id: 'p1', name: 'Fried Beef', price: 500, image: 'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=600', badges: [{ text: 'Popular 🌟', type: 'popular' }] },
        { id: 'p2', name: 'Chicken', price: 1500, image: imgChicken },
        { id: 'p3', name: 'Ponmo', price: 300, image: imgPonmo },
        { id: 'p4', name: 'Panla Fish', price: 1200, image: imgPanlaFish }, 
    ],
    extras: [
        { id: 'e1', name: 'Plantain (Dodo)', price: 500, image: imgPlantain, badges: [{ text: 'Bestseller', type: 'bestseller' }] },
    ]
};

const MenuPage = () => {
    const [searchQuery, setSearchQuery] = useState('');

    const allItems = useMemo(() => {
        return [
            ...MENU_DATA.main,
            ...MENU_DATA.proteins,
            ...MENU_DATA.extras
        ];
    }, []);

    const searchResults = useMemo(() => {
        if (!searchQuery.trim()) return null;
        const query = searchQuery.toLowerCase();
        return allItems.filter(item => item.name.toLowerCase().includes(query));
    }, [searchQuery, allItems]);

    const [activeSection, setActiveSection] = useState('main-meals');

    useEffect(() => {
        if (searchResults) return; // Don't observe when searching

        const observer = new IntersectionObserver(
            (entries) => {
                let maxVisible = 0;
                let activeId = 'main-meals';
                entries.forEach((entry) => {
                    if (entry.isIntersecting && entry.intersectionRatio > maxVisible) {
                        maxVisible = entry.intersectionRatio;
                        activeId = entry.target.id;
                    }
                });
                if (maxVisible > 0) setActiveSection(activeId);
            },
            { rootMargin: '-100px 0px -50% 0px', threshold: [0, 0.25, 0.5, 0.75, 1] }
        );

        const sections = document.querySelectorAll('.menu-stack[id]');
        sections.forEach((section) => observer.observe(section));

        return () => {
            sections.forEach((section) => observer.unobserve(section));
        };
    }, [searchResults]);

    return (
        <div className="container" id="menu">
            <div className="menu-header">
                <h2>Our Menu</h2>
                <p>Select your favorite dishes to build your perfect meal.</p>
            </div>

            <div className="search-container">
                <div className="search-input-wrapper">
                    <svg className="search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                    <input
                        type="search"
                        className="search-input"
                        placeholder="Search for Ewa Agoyin, Beef, etc..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    {searchQuery && (
                        <button className="clear-search" onClick={() => setSearchQuery('')}>&times;</button>
                    )}
                </div>
            </div>

            {searchResults ? (
                <section className="menu-stack">
                    <div className="stack-header">
                        <h3>Search Results for "{searchQuery}"</h3>
                        <span className="item-count">{searchResults.length} {searchResults.length === 1 ? 'Item' : 'Items'}</span>
                    </div>
                    {searchResults.length > 0 ? (
                        <div className="food-grid">
                            {searchResults.map(item => (
                                <FoodCard key={item.id} item={item} />
                            ))}
                        </div>
                    ) : (
                        <div className="no-results">
                            <p>No dishes found matching your search. Try a different keyword!</p>
                        </div>
                    )}
                </section>
            ) : (
                <>
                    <div className="category-nav-container">
                        <nav className="category-nav">
                            <button
                                className={`category-tab ${activeSection === 'main-meals' ? 'active' : ''}`}
                                onClick={() => { setActiveSection('main-meals'); document.getElementById('main-meals').scrollIntoView({ behavior: 'smooth' }); }}
                            >Main Meals</button>
                            <button
                                className={`category-tab ${activeSection === 'proteins' ? 'active' : ''}`}
                                onClick={() => { setActiveSection('proteins'); document.getElementById('proteins').scrollIntoView({ behavior: 'smooth' }); }}
                            >Proteins</button>
                            <button
                                className={`category-tab ${activeSection === 'extras' ? 'active' : ''}`}
                                onClick={() => { setActiveSection('extras'); document.getElementById('extras').scrollIntoView({ behavior: 'smooth' }); }}
                            >Extras</button>
                        </nav>
                    </div>

                    <section className="menu-stack" id="main-meals">
                        <div className="stack-header">
                            <h3>Main Meals</h3>
                            <span className="item-count">{MENU_DATA.main.length} Items</span>
                        </div>
                        <div className="food-grid">
                            {MENU_DATA.main.map(item => (
                                <FoodCard key={item.id} item={item} />
                            ))}
                        </div>
                    </section>

                    <section className="menu-stack" id="proteins">
                        <div className="stack-header">
                            <h3>Proteins</h3>
                            <span className="item-count">{MENU_DATA.proteins.length} Items</span>
                        </div>
                        <div className="food-grid">
                            {MENU_DATA.proteins.map(item => (
                                <FoodCard key={item.id} item={item} />
                            ))}
                        </div>
                    </section>

                    <section className="menu-stack" id="extras">
                        <div className="stack-header">
                            <h3>Extras</h3>
                            <span className="item-count">{MENU_DATA.extras.length} Items</span>
                        </div>
                        <div className="food-grid">
                            {MENU_DATA.extras.map(item => (
                                <FoodCard key={item.id} item={item} />
                            ))}
                        </div>
                    </section>
                </>
            )}

            <style>{`
        .menu-header {
           text-align: center;
           padding: 3rem 0 2rem;
        }
        .menu-header h2 {
           font-size: 2.5rem;
           color: var(--primary);
           margin-bottom: 0.5rem;
        }
        
        /* Stack Container Style */
        .menu-stack {
          scroll-margin-top: 140px; /* Account for sticky nav and header */
          background-color: var(--card-bg);
          border-radius: var(--radius-lg);
          padding: 1rem; /* 16px on mobile */
          margin-bottom: 2rem;
          box-shadow: var(--shadow-sm);
          border: 1px solid var(--border);
          position: relative;
          overflow: hidden;
        }
        @media (min-width: 768px) {
          .menu-stack {
            padding: 2rem;
            margin-bottom: 3rem;
          }
        }
        /* Top accent border for stack */
        .menu-stack::before {
           content: '';
           position: absolute;
           top: 0;
           left: 0;
           width: 100%;
           height: 4px;
           background: var(--primary);
           opacity: 0.8;
        }
        
        .stack-header {
           display: flex;
           justify-content: space-between;
           align-items: center;
           margin-bottom: 2rem;
           padding-bottom: 1rem;
           border-bottom: 1px dashed var(--border);
        }
        .stack-header h3 {
           font-size: 1.5rem;
           color: #111;
           margin: 0;
        }
        .item-count {
           font-size: 0.9rem;
           color: var(--text-secondary);
           background: var(--neutral-bg);
           padding: 0.25rem 0.75rem;
           border-radius: 20px;
        }
        
        .food-grid {
          display: grid;
          grid-template-columns: 1fr; /* Mobile-first: single column */
          gap: 1rem; /* Reduced gap on mobile */
        }
        @media (min-width: 768px) {
           .food-grid {
              grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
              gap: 2rem;
           }
           .menu-header h2 {
              font-size: 3rem;
           }
        }
        
        .search-container {
            margin-bottom: 2rem;
            max-width: 600px;
            margin-left: auto;
            margin-right: auto;
        }
        .search-input-wrapper {
            position: relative;
            display: flex;
            align-items: center;
        }
        .search-input {
            width: 100%;
            padding: 1rem 1rem 1rem 3rem;
            border: 2px solid var(--border);
            border-radius: var(--radius-full);
            background-color: var(--card-bg);
            color: var(--text-primary);
            font-size: 1rem;
            transition: border-color 0.3s, box-shadow 0.3s;
            -webkit-appearance: none;
        }
        .search-input::-webkit-search-cancel-button {
            display: none;
        }
        .search-input:focus {
            outline: none;
            border-color: var(--primary);
            box-shadow: 0 0 0 4px var(--primary-light);
        }
        .search-icon {
            position: absolute;
            left: 1.25rem;
            color: var(--text-secondary);
            pointer-events: none;
        }
        .clear-search {
            position: absolute;
            right: 0.75rem;
            background: var(--neutral-bg);
            border: none;
            color: var(--text-secondary);
            width: 28px;
            height: 28px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1.2rem;
            cursor: pointer;
            transition: var(--transition);
        }
        .clear-search:hover {
            background: var(--border);
            color: var(--text-primary);
        }
        .no-results {
            text-align: center;
            padding: 3rem 1rem;
            color: var(--text-secondary);
        }
        
        .category-nav-container {
            position: sticky;
            top: 76px; /* Below the header */
            background-color: var(--neutral-bg);
            z-index: 100;
            padding: 1rem 0;
            margin-bottom: 2rem;
            margin-top: -1rem;
            border-bottom: 1px solid var(--border);
        }
        .category-nav {
            display: flex;
            gap: 1rem;
            overflow-x: auto;
            padding-bottom: 0.5rem;
            scrollbar-width: none; /* Firefox */
        }
        .category-nav::-webkit-scrollbar {
            display: none; /* Chrome/Safari */
        }
        .category-tab {
            white-space: nowrap;
            padding: 0.5rem 1.25rem;
            border-radius: var(--radius-full);
            background-color: var(--card-bg);
            border: 1px solid var(--border);
            color: var(--text-secondary);
            font-weight: 600;
            transition: var(--transition);
        }
        .category-tab:hover, .category-tab.active {
            background-color: var(--primary);
            color: white;
            border-color: var(--primary);
        }
      `}</style>
        </div>
    );
};

export default MenuPage;
