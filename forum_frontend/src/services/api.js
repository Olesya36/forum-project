import axios from 'axios';

const API_URL = 'https://babinaolesya111.pythonanywhere.com/api/';

// Создаем экземпляр axios с базовым URL
const api = axios.create({
    baseURL: API_URL,
});

// Функция для установки токена (вызывается после логина)
export const setAuthToken = (token) => {
    if (token) {
        api.defaults.headers.common['Authorization'] = `Token ${token}`;
        localStorage.setItem('token', token); // Сохраняем токен в браузере
    } else {
        delete api.defaults.headers.common['Authorization'];
        localStorage.removeItem('token');
    }
};

// Если токен уже есть в localStorage при загрузке страницы — ставим его
const token = localStorage.getItem('token');
if (token) {
    setAuthToken(token);
}

export default api;