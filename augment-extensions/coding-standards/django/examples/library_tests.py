# Copy to library/tests.py after including library.urls in the project URL configuration.
from django.contrib.auth import get_user_model
from django.test import TestCase
from django.urls import reverse

from .models import Book


class BookViewsTests(TestCase):
    def setUp(self):
        self.owner = get_user_model().objects.create_user(
            username="reader",
            password="test-only-password",
        )
        self.other_user = get_user_model().objects.create_user(
            username="another-reader",
            password="test-only-password",
        )
        self.client.force_login(self.owner)

    def test_list_is_scoped_to_the_signed_in_user(self):
        Book.objects.create(owner=self.owner, title="My notes")
        Book.objects.create(owner=self.other_user, title="Private notes")

        response = self.client.get(reverse("library:book-list"))

        self.assertEqual(response.status_code, 200)
        self.assertContains(response, "My notes")
        self.assertNotContains(response, "Private notes")

    def test_create_assigns_the_owner_on_the_server(self):
        response = self.client.post(
            reverse("library:book-create"),
            {"title": "Reading list"},
        )

        self.assertRedirects(response, reverse("library:book-list"))
        book = Book.objects.get(title="Reading list")
        self.assertEqual(book.owner, self.owner)

    def test_anonymous_user_cannot_read_the_list(self):
        self.client.logout()

        response = self.client.get(reverse("library:book-list"))

        self.assertEqual(response.status_code, 302)
