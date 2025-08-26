from django.urls import include, path
from . import views

urlpatterns = [
    path('notes/', views.CreateNoteView.as_view(), name= "note-list"),
    path('notes/delete/<int:pk>/', views.DeleteNoteView.as_view(), name= "delete-note")
]