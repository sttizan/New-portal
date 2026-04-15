import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
// import axios from 'axios';  <-- Бұл жолды өшірдік, өйткені axios орнатылмаған
import '../assets/style/style.css';

function Categories() {
    const [categories, setCategories] = useState([]);
    const navigate = useNavigate();
    
    useEffect(() => {
        async function fetchCategories() {
            try {
                // Axios-тың орнына стандартты fetch қолданамыз
                const response = await fetch('https://621a91c96fd2860b.mokky.dev/categories');
                
                if (!response.ok) {
                    throw new Error('Деректерді алу мүмкін болмады');
                }

                const data = await response.json();
                setCategories(data);
            } catch (error) {
                console.error("Қате шықты:", error);
            }
        }
        fetchCategories();
    }, []);

    const handleCategoryClick = (slug) => {
        if (slug) {
            navigate(`/?category=${slug}`);
        } else {
            navigate('/');
        }
    };

    return (
        <div className="categories-page">
            <div className="category-banner-small">
                Категории
            </div>
            
            <div className="category-grid">
                {/* ФИЛЬТР: Тек "icon" өрісі бар элементтерді ғана қалдырамыз */}
                {categories
                    .filter(item => item.icon) 
                    .map((cat) => (
                        <div 
                            key={cat.id} 
                            className="category-card" 
                            onClick={() => handleCategoryClick(cat.slug)}
                        >
                            <div className="icon-box">
                                {/* Иконканы шығару */}
                                <img src={cat.icon} alt={cat.name} className="category-icon" />
                            </div>
                            <span className="category-name">{cat.name}</span>
                        </div>
                    ))
                }
            </div>
        </div>
    );
}

export default Categories;