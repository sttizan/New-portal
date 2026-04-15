import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch('https://4724095e20db54e1.mokky.dev/auth', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            const data = await res.json();
            if (res.ok) {
                localStorage.setItem('token', data.token);
                localStorage.setItem('user', JSON.stringify(data.data)); // Пайдаланушы атын сақтау
                navigate('/');
            } else {
                alert("Қате логин немесе пароль");
            }
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="auth-form">
            <h2>Вход</h2>
            <form onSubmit={handleLogin}>
                <input type="email" placeholder="Email" onChange={e => setFormData({...formData, email: e.target.value})} />
                <input type="password" placeholder="Пароль" onChange={e => setFormData({...formData, password: e.target.value})} />
                <button type="submit">Войти</button>
            </form>
        </div>
    );
};

export default Login;