import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';

function TopicDetail() {
    const { id } = useParams();
    const [topic, setTopic] = useState(null);
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Загружаем тему и сообщения
    useEffect(() => {
        const token = localStorage.getItem('token');
        const config = {
            headers: {
                Authorization: token ? `Token ${token}` : ''
            }
        };

        api.get(`topics/${id}/`, config)
            .then(response => {
                setTopic(response.data);
                setMessages(response.data.messages || []);
                setLoading(false);
            })
            .catch(() => {
                setError('Не удалось загрузить тему');
                setLoading(false);
            });
    }, [id]);

    // Отправка нового сообщения
    const handleSendMessage = (e) => {
        e.preventDefault();
        if (!newMessage.trim()) return;

        const token = localStorage.getItem('token');
        const config = {
            headers: {
                Authorization: token ? `Token ${token}` : ''
            }
        };

        api.post(`topics/${id}/messages/`, { text: newMessage }, config)
            .then(response => {
                setMessages([...messages, response.data]);
                setNewMessage('');
            })
            .catch(err => {
                console.error(err);
                alert('Ошибка: возможно, вы не авторизованы');
            });
    };

    if (loading) return <div className="text-center mt-5">Загрузка...</div>;
    if (error) return <div className="alert alert-danger mt-5">{error}</div>;
    if (!topic) return <div className="alert alert-warning mt-5">Тема не найдена</div>;

    return (
        <div className="container mt-5">
            <Link to="/" className="btn btn-secondary mb-3">← Назад к темам</Link>
            <h2>{topic.title}</h2>
            <p className="text-muted">
                Автор: {topic.author.username} | {new Date(topic.created_at).toLocaleString()}
            </p>
            <hr />

            <h4>Сообщения ({messages.length})</h4>
            {messages.length === 0 ? (
                <p>Пока нет сообщений. Будьте первым!</p>
            ) : (
                <div className="list-group mb-4">
                    {messages.map(msg => (
                        <div key={msg.id} className="list-group-item">
                            <strong>{msg.author.username}</strong>
                            <small className="text-muted ms-2">
                                {new Date(msg.created_at).toLocaleString()}
                            </small>
                            <p className="mb-0 mt-2">{msg.text}</p>
                        </div>
                    ))}
                </div>
            )}

            {/* Форма добавления сообщения */}
            <form onSubmit={handleSendMessage} className="mb-5">
                <div className="input-group">
                    <textarea
                        className="form-control"
                        rows="2"
                        placeholder="Напишите сообщение..."
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                    />
                    <button type="submit" className="btn btn-primary">Отправить</button>
                </div>
            </form>
        </div>
    );
}

export default TopicDetail;