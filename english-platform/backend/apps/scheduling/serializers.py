from rest_framework import serializers
from .models import TeacherAvailability, Booking, Review, ConversationClub

class ReviewSerializer(serializers.ModelSerializer):
    student_name = serializers.ReadOnlyField(source='student.username')
    class Meta:
        model = Review
        fields = ['id', 'teacher', 'student', 'student_name', 'booking', 'rating', 'comment', 'created_at']
        read_only_fields = ['student']

class TeacherAvailabilitySerializer(serializers.ModelSerializer):
    teacher_name = serializers.SerializerMethodField()
    teacher_rating = serializers.ReadOnlyField(source='teacher.rating')
    teacher_bio = serializers.ReadOnlyField(source='teacher.bio')
    teacher_reviews = serializers.ReadOnlyField(source='teacher.reviews_count')

    class Meta:
        model = TeacherAvailability
        fields = ['id', 'teacher', 'teacher_name', 'teacher_rating', 'teacher_bio', 'teacher_reviews', 'start_time', 'end_time', 'is_booked']

    def get_teacher_name(self, obj):
        return f"{obj.teacher.first_name} {obj.teacher.last_name}".strip() or obj.teacher.username

class BookingSerializer(serializers.ModelSerializer):
    class Meta:
        model = Booking
        fields = ['id', 'availability_slot', 'status', 'meeting_link', 'created_at']
        read_only_fields = ['status']

class ConversationClubSerializer(serializers.ModelSerializer):
    teacher_name = serializers.ReadOnlyField(source='teacher.username')
    class Meta:
        model = ConversationClub
        fields = '__all__'
        read_only_fields = ['created_at']
