# Copy to library/queries.py and call the query functions from a request handler.
from django.contrib.auth import get_user_model

from .models import Book


def books_for_owner(owner):
    """Return an owner's books with the single-valued owner relation loaded."""
    return Book.objects.filter(owner=owner).select_related("owner")


def users_with_books():
    """Return users with their reverse one-to-many books relation prefetched."""
    return get_user_model().objects.prefetch_related("books")
