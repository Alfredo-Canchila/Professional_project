from django.core.management.base import BaseCommand
from apps.learning.models import Course, Level, Unit, Lesson, Exercise
from apps.learning.management.commands._a1_data_part1 import UNIT_DATA_PART_1
from apps.learning.management.commands._a1_data_part2 import UNIT_DATA_PART_2

class Command(BaseCommand):
    help = 'Seeds the database with full A1 English content (35 topics)'

    def handle(self, *args, **kwargs):
        self.stdout.write('Seeding comprehensive A1 content...')
        
        # Merge both parts
        all_units = UNIT_DATA_PART_1 + UNIT_DATA_PART_2

        # 1. Ensure Course exists
        course, _ = Course.objects.get_or_create(
            name="English Path: General English",
            defaults={"description": "Our comprehensive path from absolute beginner to advanced proficiency."}
        )

        # 2. Ensure Level A1 exists
        level_a1, _ = Level.objects.get_or_create(
            course=course,
            name="A1 - Beginner",
            defaults={"order": 1}
        )

        unit_order = 1
        for unit_data in all_units:
            self.stdout.write(f"Processing {unit_data['unit_title']}...")
            
            # Create or update unit
            unit, created = Unit.objects.update_or_create(
                level=level_a1,
                title=unit_data['unit_title'],
                defaults={'order': unit_order}
            )
            
            lesson_order = 1
            for lesson_data in unit_data['lessons']:
                # Create or update lesson
                lesson, created = Lesson.objects.update_or_create(
                    unit=unit,
                    title=lesson_data['title'],
                    defaults={
                        'order': lesson_order,
                        'content_type': lesson_data['content_type'],
                        'lesson_body': lesson_data['lesson_body'],
                    }
                )
                
                # Setup Exercises
                # We can delete old exercises for this lesson to ensure it gets the fresh ones
                if not created:
                    Exercise.objects.filter(lesson=lesson).delete()
                
                ex_order = 1
                for ex_data in lesson_data.get('exercises', []):
                    Exercise.objects.create(
                        lesson=lesson,
                        exercise_type=ex_data['type'],
                        instruction=ex_data['instruction'],
                        content=ex_data['content'],
                        correct_answer=ex_data['correct_answer'],
                        order=ex_order
                    )
                    ex_order += 1
                
                lesson_order += 1
            
            unit_order += 1

        self.stdout.write(self.style.SUCCESS('Successfully seeded all 35 A1 topics & Exercises!'))
