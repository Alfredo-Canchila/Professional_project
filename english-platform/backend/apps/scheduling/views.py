from rest_framework import viewsets, permissions
from .models import TeacherAvailability, Booking, Review, ConversationClub
from .serializers import TeacherAvailabilitySerializer, BookingSerializer, ReviewSerializer, ConversationClubSerializer

class TeacherAvailabilityViewSet(viewsets.ModelViewSet):
    queryset = TeacherAvailability.objects.all()
    serializer_class = TeacherAvailabilitySerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        # If user is a teacher, show ALL their slots (booked or not)
        if user.role == 'TEACHER':
            return self.queryset.filter(teacher=user)
        # If user is a student, show only unbooked slots
        return self.queryset.filter(is_booked=False)

    def perform_create(self, serializer):
        serializer.save(teacher=self.request.user)

class BookingViewSet(viewsets.ModelViewSet):
    queryset = Booking.objects.select_related('availability_slot__teacher', 'student').all()
    serializer_class = BookingSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        if user.role == 'TEACHER':
            return self.queryset.filter(availability_slot__teacher=user)
        return self.queryset.filter(student=user)

    def perform_create(self, serializer):
        booking = serializer.save(student=self.request.user)
        slot = booking.availability_slot
        slot.is_booked = True
        slot.save()

class ReviewViewSet(viewsets.ModelViewSet):
    queryset = Review.objects.all()
    serializer_class = ReviewSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        # Automatically set student and teacher from booking
        booking = serializer.validated_data['booking']
        serializer.save(
            student=self.request.user,
            teacher=booking.availability_slot.teacher
        )

class ConversationClubViewSet(viewsets.ModelViewSet):
    queryset = ConversationClub.objects.select_related('teacher').all()
    serializer_class = ConversationClubSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        serializer.save(teacher=self.request.user)
