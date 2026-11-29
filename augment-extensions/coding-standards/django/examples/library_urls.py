# Copy to library/urls.py and include it from the project's root URL configuration.
from django.urls import path

from . import views

app_name = "library"

urlpatterns = [
    path("books/", views.book_list, name="book-list"),
    path("books/new/", views.book_create, name="book-create"),
]
