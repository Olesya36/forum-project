import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

function TopicsList() {
    const [topics, setTopics] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        // Берем токен из localStorage
        const token = localStorage.getItem('token');
        // Если токен есть, добавляем его в заголовки
        const config = {
            headers: {
                Authorization: token ? `Token ${token}` : ''
            }
        };

        api.get('topics/', config)
            .then(response => {
                setTopics(response.data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setError('Не удалось загрузить темы');
                setLoading(false);
            });
    }, []);

    if (loading) return <div className="text-center mt-5">Загрузка...</div>;
    if (error) return <div className="alert alert-danger mt-5">{error}</div>;

    return (
        <div className="container mt-5">
            <h2>Форум</h2>
            <Link to="/create-topic" className="btn btn-primary mb-3">Создать тему</Link>
            
            {topics.length === 0 ? (
                <p>Пока нет ни одной темы. Будьте первым!</p>
            ) : (
                <div className="list-group">
                    {topics.map(topic => (
                        <Link 
                            key={topic.id} 
                            to={`/topics/${topic.id}`} 
                            className="list-group-item list-group-item-action"
                        >
                            <h5>{topic.title}</h5>
                            <small>Автор: {topic.author.username} | {new Date(topic.created_at).toLocaleString()}</small>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}

export default TopicsList;