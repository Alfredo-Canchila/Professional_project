from django.db import models
from django.contrib.auth.models import AbstractUser

class User(AbstractUser):
    ROLE_CHOICES = (
        ('STUDENT', 'Student'),
        ('TEACHER', 'Teacher'),
        ('ADMIN', 'Admin'),
    )
    role = models.CharField(max_length=20, choices=ROLE_CHOICES, default='STUDENT')
    timezone = models.CharField(max_length=50, default='UTC')
    avatar_url = models.URLField(blank=True, null=True)
    bio = models.TextField(blank=True, null=True)
    rating = models.FloatField(default=5.0)
    reviews_count = models.IntegerField(default=0)
    # Gamification
    xp_points = models.IntegerField(default=0)
    points_balance = models.IntegerField(default=0) # Spendable points
    class_credits = models.IntegerField(default=0) # Earned live sessions
    streak_count = models.IntegerField(default=0)
    last_activity_date = models.DateField(null=True, blank=True)
    
    # Extended Profile fields for Admin tracking
    phone_number = models.CharField(max_length=20, blank=True, null=True)
    address = models.TextField(blank=True, null=True)
    age = models.IntegerField(blank=True, null=True)
    # first_name and last_name are already inherited from AbstractUser
    # email is already inherited from AbstractUser

    def __str__(self):
        return f"{self.username} ({self.role})"

class ContactInquiry(models.Model):
    name = models.CharField(max_length=255)
    email = models.EmailField()
    phone = models.CharField(max_length=20, blank=True, null=True)
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    is_processed = models.BooleanField(default=False)

    def __str__(self):
        return f"Inquiry from {self.name} ({self.email})"

    class Meta:
        verbose_name = "Contact Inquiry"
        verbose_name_plural = "Contact Inquiries"
        ordering = ['-created_at']

