from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import TeacherAvailabilityViewSet, BookingViewSet, ReviewViewSet, ConversationClubViewSet

router = DefaultRouter()
router.register(r'availability', TeacherAvailabilityViewSet, basename='availability')
router.register(r'bookings', BookingViewSet)
router.register(r'reviews', ReviewViewSet)
router.register(r'conversation-clubs', ConversationClubViewSet)

urlpatterns = [
    path('', include(router.urls)),
]
