from rest_framework import generics, permissions
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status

from .serializers import RegisterSerializer, TopicProgressSerializer
from .models import TopicProgress


class RegisterView(generics.CreateAPIView):
    serializer_class = RegisterSerializer
    permission_classes = [permissions.AllowAny]


class TopicProgressView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        progress = TopicProgress.objects.filter(user=request.user)
        serializer = TopicProgressSerializer(progress, many=True)
        return Response(serializer.data)

    def post(self, request):
        serializer = TopicProgressSerializer(data=request.data)

        if serializer.is_valid():
            course = serializer.validated_data["course"]
            topic = serializer.validated_data["topic"]

            progress, created = TopicProgress.objects.update_or_create(
                user=request.user,
                course=course,
                topic=topic,
                defaults={"completed": serializer.validated_data.get("completed", True)}
            )

            return Response(
                TopicProgressSerializer(progress).data,
                status=status.HTTP_201_CREATED if created else status.HTTP_200_OK
            )

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)