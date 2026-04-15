import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
    const [formData, setFormData] = useState({ email: '', password: '', fullName: '' });
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch('https://4724095e20db54e1.mokky.dev/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            const data = await res.json();
            if (res.ok) {
                localStorage.setItem('token', data.token);
                localStorage.setItem('user', JSON.stringify(data.data)); 
                navigate('/');
            } else {
                alert("Тіркелу қатесі: " + (data.message || "Қате орын алды"));
            }
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-form">
                <h2>Регистрация</h2>
                <form onSubmit={handleRegister}>
                    <input 
                        type="text" 
                        placeholder="Имя" 
                        required
                        onChange={e => setFormData({...formData, fullName: e.target.value})} 
                    />
                    <input 
                        type="email" 
                        placeholder="Email" 
                        required
                        onChange={e => setFormData({...formData, email: e.target.value})} 
                    />
                    <input 
                        type="password" 
                        placeholder="Пароль" 
                        required
                        onChange={e => setFormData({...formData, password: e.target.value})} 
                    />
                    <button type="submit">Создать аккаунт</button>
                </form>
                <p className="auth-footer">
                    Уже есть аккаунт? <Link to="/login">Войти</Link>
                </p>
            </div>
        </div>
    );
};

export default Register;