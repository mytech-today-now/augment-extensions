# Copy to library/models.py after adding the app to INSTALLED_APPS.
from django.conf import settings
from django.db import models


class Book(models.Model):
    """A title owned by one authenticated user."""

    title = models.CharField(max_length=200)
    owner = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="books",
    )
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ("-created_at",)
        constraints = [
            models.UniqueConstraint(
                fields=("owner", "title"),
                name="library_book_owner_title_uniq",
            ),
        ]

    def __str__(self) -> str:
        return self.title
