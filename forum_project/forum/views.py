from rest_framework import generics, permissions
from rest_framework.response import Response
from rest_framework.authtoken.models import Token
from rest_framework.authtoken.views import ObtainAuthToken
from django.contrib.auth.models import User

from .models import Topic, Message
from .serializers import (
    TopicSerializer, MessageSerializer, 
    RegisterSerializer, UserSerializer
)

# --- Регистрация ---
class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = RegisterSerializer
    permission_classes = [permissions.AllowAny]  # Доступно всем


# --- Вход (получение токена) ---
class LoginView(ObtainAuthToken):
    def post(self, request, *args, **kwargs):
        serializer = self.serializer_class(data=request.data,
                                           context={'request': request})
        serializer.is_valid(raise_exception=True)
        user = serializer.validated_data['user']
        token, created = Token.objects.get_or_create(user=user)
        return Response({
            'token': token.key,
            'user': UserSerializer(user).data
        })


# --- Список тем + создание новой ---
class TopicListCreate(generics.ListCreateAPIView):
    queryset = Topic.objects.all().order_by('-created_at')
    serializer_class = TopicSerializer

    def get_permissions(self):
        # Читать (GET) могут все, создавать (POST) — только авторизованные
        if self.request.method == 'POST':
            return [permissions.IsAuthenticated()]
        return [permissions.AllowAny()]

    def perform_create(self, serializer):
        # Автором темы автоматически становится текущий пользователь
        serializer.save(author=self.request.user)


# --- Детали одной темы (чтение) ---
class TopicDetail(generics.RetrieveAPIView):
    queryset = Topic.objects.all()
    serializer_class = TopicSerializer
    permission_classes = [permissions.AllowAny]


# --- Список сообщений в теме + создание нового ---
class MessageListCreate(generics.ListCreateAPIView):
    serializer_class = MessageSerializer

    def get_queryset(self):
        # Берем topic_id из URL и фильтруем сообщения
        topic_id = self.kwargs['topic_id']
        return Message.objects.filter(topic_id=topic_id).order_by('created_at')

    def get_permissions(self):
        # Читать могут все, писать — только авторизованные
        if self.request.method == 'POST':
            return [permissions.IsAuthenticated()]
        return [permissions.AllowAny()]

    def perform_create(self, serializer):
        # Автором сообщения становится текущий пользователь,
        # а тема берется из URL
        topic_id = self.kwargs['topic_id']
        serializer.save(author=self.request.user, topic_id=topic_id)