from django.db import models
from django.contrib.auth.models import User

# Модель темы форума
class Topic(models.Model):
    title = models.CharField(max_length=200)  # Название темы
    author = models.ForeignKey(User, on_delete=models.CASCADE)  # Автор темы
    created_at = models.DateTimeField(auto_now_add=True)  # Дата создания

    def __str__(self):
        return self.title

# Модель сообщения в теме
class Message(models.Model):
    topic = models.ForeignKey(Topic, related_name='messages', on_delete=models.CASCADE)  # К какой теме относится
    author = models.ForeignKey(User, on_delete=models.CASCADE)  # Автор сообщения
    text = models.TextField()  # Текст сообщения
    created_at = models.DateTimeField(auto_now_add=True)  # Дата отправки

    def __str__(self):
        return f"{self.author.username}: {self.text[:30]}"