from rest_framework import status
from rest_framework.test import APITestCase


class ChatAPITests(APITestCase):
    def test_chat_returns_rule_based_reply_for_sell_land_query(self):
        response = self.client.post(
            "/api/chat/",
            {"message": "Can I sell my land?", "language": "en"},
            format="json",
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn("restricted", response.data["reply"])

    def test_chat_returns_bad_request_for_empty_message(self):
        response = self.client.post(
            "/api/chat/",
            {"message": "   ", "language": "en"},
            format="json",
        )

        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertEqual(response.data, {"error": "message is required"})

    def test_chat_returns_hindi_reply_for_hindi_request(self):
        response = self.client.post(
            "/api/chat/",
            {"message": "जमीन बेच सकता हूँ?", "language": "hi"},
            format="json",
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn("CNT", response.data["reply"])
