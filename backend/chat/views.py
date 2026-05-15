from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView

from .services.ai_service import generate_reply


class ChatAPIView(APIView):
    http_method_names = ["post"]

    def post(self, request, *args, **kwargs):
        message = request.data.get("message", "")
        language = request.data.get("language", "en")

        if not isinstance(message, str):
            return Response(
                {"error": "message must be a string"},
                status=status.HTTP_400_BAD_REQUEST,
            )

        if not message.strip():
            return Response(
                {"error": "message is required"},
                status=status.HTTP_400_BAD_REQUEST,
            )

        if language is None:
            language = "en"

        if not isinstance(language, str) or not language.strip():
            return Response(
                {"error": "language must be a non-empty string"},
                status=status.HTTP_400_BAD_REQUEST,
            )

        reply = generate_reply(
            message=message,
            language=language.strip().lower(),
        )
        return Response({"reply": reply}, status=status.HTTP_200_OK)
