import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

function CreateTopic() {
    const [title, setTitle] = useState('');
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title.trim()) {
            setError('Название темы не может быть пустым');
            return;
        }

        const token = localStorage.getItem('token');
        const config = {
            headers: {
                Authorization: token ? `Token ${token}` : ''
            }
        };

        api.post('topics/', { title: title }, config)
            .then(response => {
                navigate(`/topics/${response.data.id}`);
            })
            .catch(err => {
                console.error(err);
                setError('Ошибка: возможно, вы не авторизованы');
            });
    };

    return (
        <div className="container mt-5">
            <h2>Создать новую тему</h2>
            {error && <div className="alert alert-danger">{error}</div>}
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label className="form-label">Название темы</label>
                    <input
                        type="text"
                        className="form-control"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Введите название темы..."
                    />
                </div>
                <button type="submit" className="btn btn-success">Создать</button>
            </form>
        </div>
    );
}

export default CreateTopic;