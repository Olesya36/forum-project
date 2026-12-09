import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import TopicsList from './components/TopicsList';
import TopicDetail from './components/TopicDetail';
import CreateTopic from './components/CreateTopic';
import Auth from './components/Auth';
import { setAuthToken } from './services/api';

function App() {
    const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem('token'));

    // Функция выхода
    const handleLogout = () => {
        setAuthToken(null);
        setIsAuthenticated(false);
        window.location.href = '/'; // Перезагрузка страницы
    };

    // Обновляем состояние при загрузке
    useEffect(() => {
        setIsAuthenticated(!!localStorage.getItem('token'));
    }, []);

    return (
        <Router>
            <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
                <div className="container">
                    <Link className="navbar-brand" to="/">Мини-форум</Link>
                    <div className="d-flex">
                        {isAuthenticated ? (
                            <button onClick={handleLogout} className="btn btn-outline-light">
                                Выйти
                            </button>
                        ) : (
                            <Link to="/auth" className="btn btn-outline-light">
                                Войти / Регистрация
                            </Link>
                        )}
                    </div>
                </div>
            </nav>

            <Routes>
                <Route path="/" element={<TopicsList />} />
                <Route path="/topics/:id" element={<TopicDetail />} />
                <Route path="/create-topic" element={<CreateTopic />} />
                <Route path="/auth" element={<Auth />} />
            </Routes>
        </Router>
    );
}

export default App;