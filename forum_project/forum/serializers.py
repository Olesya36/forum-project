from rest_framework import serializers
from .models import Topic, Message
from django.contrib.auth.models import User

# Сериализатор пользователя (только id и username)
class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username']

# Сериализатор сообщения
class MessageSerializer(serializers.ModelSerializer):
    author = UserSerializer(read_only=True)  # Автор в виде объекта {id, username}

    class Meta:
        model = Message
        fields = ['id', 'topic', 'author', 'text', 'created_at']
        # topic теперь read_only, потому что мы передаем его через URL
        read_only_fields = ['author', 'created_at', 'topic']

# Сериализатор темы
class TopicSerializer(serializers.ModelSerializer):
    author = UserSerializer(read_only=True)
    messages = MessageSerializer(many=True, read_only=True)  # Все сообщения темы

    class Meta:
        model = Topic
        fields = ['id', 'title', 'author', 'created_at', 'messages']
        read_only_fields = ['author', 'created_at']

# Сериализатор регистрации (создание пользователя)
class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)  # Пароль не возвращается в ответе

    class Meta:
        model = User
        fields = ['username', 'password']

    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data['username'],
            password=validated_data['password']
        )
        return user