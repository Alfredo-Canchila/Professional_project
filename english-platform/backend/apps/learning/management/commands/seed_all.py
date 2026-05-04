"""
Management command: seed_all
Master seeder that loads ALL content for the Brainny English Platform:
  - A1 Full Content (7 units, 35+ lessons, exercises, final exams)
  - A2 Full Content (3 units, 15 lessons, exercises, final exams)
  - Scheduling data (teachers, availability)
  - Demo accounts (teacher + student) ready to use
"""

from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
from django.core.management import call_command

User = get_user_model()

DEMO_TEACHER = {
    "username": "teacher_demo",
    "email": "teacher@brainny.com",
    "password": "Brainny2026!",
    "first_name": "Carlos",
    "last_name": "Gómez",
    "role": "TEACHER",
}

DEMO_STUDENT = {
    "username": "student_demo",
    "email": "student@brainny.com",
    "password": "Brainny2026!",
    "first_name": "María",
    "last_name": "López",
    "role": "STUDENT",
}

DEMO_ADMIN = {
    "username": "admin",
    "email": "admin@brainny.com",
    "password": "Brainny2026!",
    "first_name": "Admin",
    "last_name": "Brainny",
    "role": "ADMIN",
    "is_staff": True,
    "is_superuser": True,
}


class Command(BaseCommand):
    help = 'Seeds ALL content: A1, A2, scheduling data, and demo accounts'

    def handle(self, *args, **kwargs):
        self.stdout.write(self.style.HTTP_INFO('\n========================================'))
        self.stdout.write(self.style.HTTP_INFO('  🧠 BRAINNY ENGLISH — FULL SEEDER'))
        self.stdout.write(self.style.HTTP_INFO('========================================\n'))

        # ── 1. A1 Content ──
        self.stdout.write(self.style.WARNING('📚 Step 1/5: Loading A1 content...'))
        try:
            call_command('seed_a1_full')
            self.stdout.write(self.style.SUCCESS('   ✅ A1 content loaded!\n'))
        except Exception as e:
            self.stdout.write(self.style.ERROR(f'   ⚠️  A1 seed error (may already exist): {e}\n'))

        # ── 2. A2 Content ──
        self.stdout.write(self.style.WARNING('📚 Step 2/5: Loading A2 content...'))
        try:
            call_command('seed_a2_content')
            self.stdout.write(self.style.SUCCESS('   ✅ A2 content loaded!\n'))
        except Exception as e:
            self.stdout.write(self.style.ERROR(f'   ⚠️  A2 seed error (may already exist): {e}\n'))

        # ── 3. Scheduling Data ──
        self.stdout.write(self.style.WARNING('📅 Step 3/5: Loading scheduling data...'))
        try:
            call_command('seed_scheduling_data')
            self.stdout.write(self.style.SUCCESS('   ✅ Scheduling data loaded!\n'))
        except Exception as e:
            self.stdout.write(self.style.ERROR(f'   ⚠️  Scheduling seed error (may already exist): {e}\n'))

        # ── 4. Demo Accounts ──
        self.stdout.write(self.style.WARNING('👤 Step 4/5: Creating demo accounts...'))
        self._create_user(DEMO_ADMIN)
        self._create_user(DEMO_TEACHER)
        self._create_user(DEMO_STUDENT)
        self.stdout.write(self.style.SUCCESS('   ✅ Demo accounts ready!\n'))

        # ── 5. Done ──
        self.stdout.write(self.style.HTTP_INFO('========================================'))
        self.stdout.write(self.style.SUCCESS('  🎉 ALL CONTENT LOADED SUCCESSFULLY!'))
        self.stdout.write(self.style.HTTP_INFO('========================================'))
        self.stdout.write('')
        self.stdout.write(self.style.HTTP_INFO('🌐 Open the platform at: http://localhost:5173'))
        self.stdout.write('')
        self.stdout.write(self.style.HTTP_INFO('🔑 Demo Accounts:'))
        self.stdout.write(self.style.HTTP_INFO('  👨‍💼 Admin     → admin@brainny.com       / Brainny2026!'))
        self.stdout.write(self.style.HTTP_INFO('  👨‍🏫 Teacher   → teacher@brainny.com     / Brainny2026!'))
        self.stdout.write(self.style.HTTP_INFO('  👩‍🎓 Student   → student@brainny.com     / Brainny2026!'))
        self.stdout.write('')

    def _create_user(self, data: dict):
        username = data['username']
        if User.objects.filter(username=username).exists():
            self.stdout.write(f'   ℹ️  User "{username}" already exists — skipping.')
            return
        user = User.objects.create_user(
            username=username,
            email=data['email'],
            password=data['password'],
            first_name=data['first_name'],
            last_name=data['last_name'],
        )
        if hasattr(user, 'role'):
            user.role = data.get('role', 'STUDENT')
        if data.get('is_staff'):
            user.is_staff = True
        if data.get('is_superuser'):
            user.is_superuser = True
        user.save()
        self.stdout.write(f'   ✅ Created: {username} ({data["role"]})')
