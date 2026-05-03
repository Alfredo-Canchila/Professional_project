from django.core.management.base import BaseCommand
from apps.learning.models import Course, Level, Unit, Lesson, Exercise

class Command(BaseCommand):
    help = 'Expand Unit 2 and add Unit 3 content'

    def handle(self, *args, **kwargs):
        course, _ = Course.objects.get_or_create(name="English Path: General English")
        level, _ = Level.objects.get_or_create(course=course, name="A1 - Beginner")

        # --- UNIT 2: Personal Information ---
        u2, _ = Unit.objects.get_or_create(level=level, title="Unit 2: Personal Information (Numbers & Jobs)", order=2)
        
        # Lesson 2: Numbers 11-100
        l2_2, _ = Lesson.objects.get_or_create(
            unit=u2, title="Numbers 11 to 100", order=2, content_type='TEXT',
            lesson_body="""Now that you know 1-10, let's go higher!
11 - Eleven [I-lév-en]
12 - Twelve [Tu-élv]
20 - Twenty [Tu-én-ti]
30 - Thirty [Thér-ti]
100 - One Hundred [Uán Hán-dred]

[ERROR] Watch out for the 'teen' vs 'ty' sounds! 
13 (Thirteen) ends in a long 'eeen' sound.
30 (Thirty) ends in a short 'i' sound."""
        )
        Exercise.objects.get_or_create(
            lesson=l2_2, exercise_type='FILL_GAPS', instruction='Complete the sequence.',
            content={'text': 'Ten, twenty, ___, forty.', 'options': ['thirty', 'thirteen', 'three']},
            correct_answer='thirty', order=1
        )

        # Lesson 3: Common Jobs
        l2_3, _ = Lesson.objects.get_or_create(
            unit=u2, title="Common Jobs & Professions", order=3, content_type='VIDEO',
            media_url='https://www.youtube.com/embed/example3',
            lesson_body="""What do you do for a living?
Teacher - [Tí-cher]
Doctor - [Dóc-tor]
Engineer - [En-yi-níer]
Student - [Stú-dent]

Example: 'I am a teacher.'
Example: 'He is a student.'
[ERROR] Remember to use 'a' or 'an' before a job!"""
        )
        Exercise.objects.get_or_create(
            lesson=l2_3, exercise_type='REORDER', instruction='Put the words in order.',
            content={'words': ['a', 'am', 'I', 'doctor', '.']},
            correct_answer='I am a doctor.', order=1
        )

        # --- UNIT 3: My Surroundings ---
        u3, _ = Unit.objects.get_or_create(level=level, title="Unit 3: My Surroundings (House & Prepositions)", order=3)
        
        # Lesson 1: Rooms in a House
        l3_1, _ = Lesson.objects.get_or_create(
            unit=u3, title="Rooms in a House", order=1, content_type='VIDEO',
            media_url='https://www.youtube.com/embed/example4',
            lesson_body="""Where do you live?
Living room - [Lí-vin rum]
Kitchen - [Kí-chen]
Bedroom - [Béd-rum]
Bathroom - [Báth-rum]

Example: 'I am in the kitchen.'
Example: 'The TV is in the living room.'"""
        )
        Exercise.objects.get_or_create(
            lesson=l3_1, exercise_type='FILL_GAPS', instruction='Where do you cook?',
            content={'text': 'I cook dinner in the ___.', 'options': ['kitchen', 'bedroom', 'bathroom']},
            correct_answer='kitchen', order=1
        )

        # Lesson 2: Prepositions of Place
        l3_2, _ = Lesson.objects.get_or_create(
            unit=u3, title="Grammar: In, On, Under", order=2, content_type='INTERACTIVE',
            lesson_body="""Use these words to say WHERE things are:
IN - Inside something (The cat is in the box)
ON - On the surface (The book is on the table)
UNDER - Below something (The keys are under the chair)"""
        )
        Exercise.objects.get_or_create(
            lesson=l3_2, exercise_type='FILL_GAPS', instruction='Choose the correct preposition.',
            content={'text': 'The laptop is ___ the desk.', 'options': ['on', 'in', 'under']},
            correct_answer='on', order=1
        )
        Exercise.objects.get_or_create(
            lesson=l3_2, exercise_type='REORDER', instruction='Order the sentence.',
            content={'words': ['The', 'dog', 'is', 'under', 'the', 'table', '.']},
            correct_answer='The dog is under the table.', order=2
        )

        self.stdout.write(self.style.SUCCESS('Successfully expanded Unit 2 and seeded Unit 3'))
