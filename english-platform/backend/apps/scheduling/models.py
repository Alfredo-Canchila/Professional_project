from django.db import models
from django.conf import settings

class TeacherAvailability(models.Model):
    teacher = models.ForeignKey(settings.AUTH_USER_MODEL, related_name='availabilities', on_delete=models.CASCADE)
    start_time = models.DateTimeField() 
    end_time = models.DateTimeField()
    is_booked = models.BooleanField(default=False)

    class Meta:
        verbose_name_plural = "Teacher Availabilities"

    def __str__(self):
        return f"{self.teacher.username} - {self.start_time} to {self.end_time}"

class Booking(models.Model):
    STATUS_CHOICES = (
        ('PENDING', 'Pending'),
        ('CONFIRMED', 'Confirmed'),
        ('COMPLETED', 'Completed'),
        ('CANCELLED', 'Cancelled'),
    )
    student = models.ForeignKey(settings.AUTH_USER_MODEL, related_name='bookings', on_delete=models.CASCADE)
    availability_slot = models.OneToOneField(TeacherAvailability, related_name='booking', on_delete=models.CASCADE)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='PENDING')
    meeting_link = models.URLField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Booking for {self.student.username} with {self.availability_slot.teacher.username}"
class Review(models.Model):
    teacher = models.ForeignKey(settings.AUTH_USER_MODEL, related_name='received_reviews', on_delete=models.CASCADE)
    student = models.ForeignKey(settings.AUTH_USER_MODEL, related_name='given_reviews', on_delete=models.CASCADE)
    booking = models.OneToOneField(Booking, related_name='review', on_delete=models.CASCADE)
    rating = models.IntegerField(default=5)
    comment = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Review for {self.teacher.username} by {self.student.username}"

class ConversationClub(models.Model):
    title = models.CharField(max_length=200)
    description = models.TextField()
    start_time = models.DateTimeField()
    end_time = models.DateTimeField()
    teacher = models.ForeignKey(settings.AUTH_USER_MODEL, related_name='led_clubs', on_delete=models.CASCADE)
    meeting_link = models.URLField()
    level_required = models.CharField(max_length=20, default='A1') # e.g., A1, A2
    max_participants = models.IntegerField(default=10)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title
