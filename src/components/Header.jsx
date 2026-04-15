import { Link, useLocation, useNavigate } from 'react-router-dom';
import nav from '../assets/images/menu-btn (3).svg';
import '../assets/style/style.css';

function Header() {
    const location = useLocation();
    const navigate = useNavigate();

    // Пайдаланушының кірген-кірмегенін тексеру
    const token = localStorage.getItem('token');
    const user = JSON.parse(localStorage.getItem('user'));

    // Шығу функциясы
    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    const getPageDetails = () => {
        if (location.pathname.startsWith('/post/')) {
            return { title: 'Назад', className: 'post-detail-bg', isBack: true };
        }
        if (location.pathname === '/categories') {
            return { title: 'Категории', className: 'categories-bg', isBack: false };
        }
        if (location.pathname === '/login') {
            return { title: 'Вход', className: 'home-bg', isBack: false };
        }
        if (location.pathname === '/register') {
            return { title: 'Регистрация', className: 'home-bg', isBack: false };
        }
        
        const params = new URLSearchParams(location.search);
        const category = params.get('category');
        if (category) {
            return { title: category, className: 'category-detail-bg', isBack: false };
        }
        
        return { title: 'Все новости', className: 'home-bg', isBack: false };
    };

    const page = getPageDetails();

    return (
        <header className="header-container">
            {/* Үстіңгі қара бөлік */}
            <div className="header-top" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 15px' }}>
                <Link to="/categories" className="menu-link">
                    <img src={nav} alt="Menu" className="menu-icon" />
                </Link>

                {/* --- АВТОРИЗАЦИЯ БӨЛІМІ --- */}
                <div className="auth-section">
                    {token ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <span style={{ color: 'white', fontSize: '12px' }}>{user?.fullName}</span>
                            <button onClick={handleLogout} className="logout-btn">Выйти</button>
                        </div>
                    ) : (
                        <div style={{ display: 'flex', gap: '10px' }}>
                            <Link to="/login" className="auth-btn">Вход</Link>
                            <Link to="/register" className="auth-btn">Рег</Link>
                        </div>
                    )}
                </div>
            </div>

            {/* Астыңғы динамикалық жолақ */}
            <div className={`header-subheader ${page.className}`}>
                {page.isBack ? (
                    <div onClick={() => navigate(-1)} className="back-btn-wrapper">
                         <span className="arrow-icon">←</span> {page.title}
                    </div>
                ) : (
                    page.title
                )}
            </div>
        </header>
    );
}

export default Header;