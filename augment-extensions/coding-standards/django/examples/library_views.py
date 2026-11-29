# Copy to library/views.py.
from django.contrib.auth.decorators import login_required
from django.http import HttpResponseNotAllowed
from django.shortcuts import redirect, render

from .forms import BookForm
from .models import Book


@login_required
def book_list(request):
    books = Book.objects.filter(owner=request.user)
    return render(
        request,
        "library/book_list.html",
        {"books": books, "form": BookForm()},
    )


@login_required
def book_create(request):
    if request.method != "POST":
        return HttpResponseNotAllowed(["POST"])

    form = BookForm(request.POST)
    if form.is_valid():
        book = form.save(commit=False)
        book.owner = request.user
        book.save()
        return redirect("library:book-list")

    books = Book.objects.filter(owner=request.user)
    return render(
        request,
        "library/book_list.html",
        {"books": books, "form": form},
        status=400,
    )
