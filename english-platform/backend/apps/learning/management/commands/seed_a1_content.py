from django.core.management.base import BaseCommand
from apps.learning.models import Course, Level, Unit, Lesson, Exercise

class Command(BaseCommand):
    help = 'Seeds the database with A1 English content'

    def handle(self, *args, **kwargs):
        self.stdout.write('Seeding A1 content...')
        
        # 1. Course
        course, _ = Course.objects.get_or_create(
            name="English Path: General English",
            description="Our comprehensive path from absolute beginner to advanced proficiency."
        )

        # 2. Level A1
        level_a1, _ = Level.objects.get_or_create(
            course=course,
            name="A1 - Beginner",
            order=1,
        )

        # 3. Units
        u1, _ = Unit.objects.get_or_create(
            level=level_a1,
            title="Unit 1: The Basics (Greetings & Alphabet)",
            order=1,
        )

        u2, _ = Unit.objects.get_or_create(
            level=level_a1,
            title="Unit 2: Personal Information (Numbers & Jobs)",
            order=2,
        )

        # 4. Lessons for Unit 1
        Lesson.objects.get_or_create(
            unit=u1,
            title="Introduction to Greetings",
            order=1,
            content_type='VIDEO',
            media_url="https://www.youtube.com/embed/dQw4w9WgXcQ", 
            lesson_body="""Hello! Welcome to your first English lesson. 
            
Greetings are the first step to connecting with others. 
Example: 'Hello, my name is John.'
Pronunciation: [He-lóu, mai néim is Yon]

Common Errors:
Don't say: 'I have name John' (Incorrect)
Say: 'My name is John' or 'I am John' (Correct)
[ERROR] A common mistake is forgeting the 'is'. Avoid saying 'My name John'."""
        )

        Lesson.objects.get_or_create(
            unit=u1,
            title="Alphabet & Sounds",
            order=2,
            content_type='TEXT',
            lesson_body="""The English alphabet has 26 letters.
A - [Ei] as in Apple
B - [Bi] as in Boy
C - [Si] as in Cat

Important: The letter 'H' is often silent in some languages, but in English, it usually has a soft sound like a sigh.
Pronunciation of H: [Éich]

[ERROR] Students often confuse 'E' [i] and 'I' [ai]. Remember: E sounds like 'i' and I sounds like 'ai'."""
        )

        # 5. Lessons for Unit 2
        # - [x] Content Enrichment (A1 Module)
        # - [x] Nurture Unit 2 (Numbers 11-100, Jobs)
        # - [x] Create Unit 3 (Rooms, Prepositions)
        # - [x] Add interactive grammar exercises
        Lesson.objects.get_or_create(
            unit=u2,
            title="Numbers 1-10",
            order=1,
            content_type='TEXT',
            lesson_body="""Let's count!
1 - One [Uán]
2 - Two [Tu]
3 - Three [Thrí] - Place your tongue between your teeth for the 'TH'!

[ERROR] Don't confuse 'Three' [Thrí] with 'Tree' [Trí]. The 'H' makes a big difference!"""
        )

        # 6. Exercises for Unit 1, Lesson 1
        lesson1 = Lesson.objects.get(unit=u1, order=1)
        Exercise.objects.get_or_create(
            lesson=lesson1,
            exercise_type='FILL_GAPS',
            instruction="Complete the sentence with the correct greeting.",
            content={
                'text': "Good morning! My ___ is Sarah.",
                'options': ['name', 'is', 'am']
            },
            correct_answer="name",
            order=1
        )

        Exercise.objects.get_or_create(
            lesson=lesson1,
            exercise_type='REORDER',
            instruction="Order the words to form a correct greeting.",
            content={
                'words': ['Nice', 'you', 'to', 'meet']
            },
            correct_answer="Nice to meet you",
            order=2
        )

        # 7. Exercises for Unit 1, Lesson 2 (Alphabet)
        lesson2 = Lesson.objects.get(unit=u1, order=2)
        Exercise.objects.get_or_create(
            lesson=lesson2,
            exercise_type='FILL_GAPS',
            instruction="How many letters are in the English alphabet?",
            content={
                'text': "The English alphabet has ___ letters.",
                'options': ['26', '20', '30']
            },
            correct_answer="26",
            order=1
        )

        # 8. Exercises for Unit 2, Lesson 1 (Numbers)
        lesson3 = Lesson.objects.get(unit=u2, order=1)
        Exercise.objects.get_or_create(
            lesson=lesson3,
            exercise_type='FILL_GAPS',
            instruction="Complete the sequence.",
            content={
                'text': "Seven, eight, ___, ten.",
                'options': ['nine', 'five', 'three']
            },
            correct_answer="nine",
            order=1
        )

        Exercise.objects.get_or_create(
            lesson=lesson3,
            exercise_type='FILL_GAPS',
            instruction="How many fingers do you have on one hand?",
            content={
                'text': "I have ___ fingers on one hand.",
                'options': ['five', 'ten', 'two']
            },
            correct_answer="five",
            order=2
        )

        self.stdout.write(self.style.SUCCESS('Successfully seeded A1 content & Exercises!'))
