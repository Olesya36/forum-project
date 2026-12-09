import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api, { setAuthToken } from '../services/api';

function Auth() {
    const [isLogin, setIsLogin] = useState(true); // true = вход, false = регистрация
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        setError(null);

        const endpoint = isLogin ? 'login/' : 'register/';

        api.post(endpoint, { username, password })
            .then(response => {
                if (isLogin) {
                    // Если вход успешен — сохраняем токен
                    setAuthToken(response.data.token);
                    navigate('/'); // Переходим на главную
                    window.location.reload(); // Перезагружаем, чтобы обновить состояние
                } else {
                    // Если регистрация успешна — сразу логинимся
                    alert('Регистрация успешна! Теперь войдите.');
                    setIsLogin(true); // Переключаем на форму входа
                }
            })
            .catch(err => {
                if (err.response && err.response.data) {
                    setError(Object.values(err.response.data).flat().join(' '));
                } else {
                    setError('Произошла ошибка. Попробуйте ещё раз.');
                }
            });
    };

    return (
        <div className="container mt-5" style={{ maxWidth: '500px' }}>
            <h2>{isLogin ? 'Вход' : 'Регистрация'}</h2>
            {error && <div className="alert alert-danger">{error}</div>}
            
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label className="form-label">Имя пользователя</label>
                    <input
                        type="text"
                        className="form-control"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />
                </div>
                <div className="mb-3">
                    <label className="form-label">Пароль</label>
                    <input
                        type="password"
                        className="form-control"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>
                <button type="submit" className="btn btn-primary w-100">
                    {isLogin ? 'Войти' : 'Зарегистрироваться'}
                </button>
            </form>

            <p className="mt-3 text-center">
                {isLogin ? 'Нет аккаунта? ' : 'Уже есть аккаунт? '}
                <button 
                    className="btn btn-link p-0" 
                    onClick={() => setIsLogin(!isLogin)}
                >
                    {isLogin ? 'Зарегистрироваться' : 'Войти'}
                </button>
            </p>
        </div>
    );
}

export default Auth;