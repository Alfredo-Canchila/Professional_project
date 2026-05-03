from django.core.management.base import BaseCommand
from apps.users.models import User
from apps.scheduling.models import TeacherAvailability
from django.utils import timezone
import datetime

class Command(BaseCommand):
    help = 'Seeds the database with teacher availability slots'

    def handle(self, *args, **kwargs):
        self.stdout.write('Seeding Scheduling data...')
        
        teacher = User.objects.filter(role='TEACHER').first()
        if not teacher:
            self.stdout.write(self.style.ERROR('No teacher found. Create a teacher first.'))
            return

        # Create slots for the next 3 days
        now = timezone.now()
        for i in range(1, 4):
            day = now + datetime.timedelta(days=i)
            # Create a slot at 10 AM each day
            start = day.replace(hour=10, minute=0, second=0, microsecond=0)
            end = start + datetime.timedelta(hours=1)
            
            TeacherAvailability.objects.get_or_create(
                teacher=teacher,
                start_time=start,
                end_time=end,
                is_booked=False
            )

            # Create another slot at 2 PM each day
            start2 = day.replace(hour=14, minute=0, second=0, microsecond=0)
            end2 = start2 + datetime.timedelta(hours=1)
            
            TeacherAvailability.objects.get_or_create(
                teacher=teacher,
                start_time=start2,
                end_time=end2,
                is_booked=False
            )

        self.stdout.write(self.style.SUCCESS('Successfully seeded availability slots!'))
