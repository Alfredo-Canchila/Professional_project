from django.core.management.base import BaseCommand
from apps.learning.models import Course, Level, Unit, Lesson, Exercise

class Command(BaseCommand):
    help = 'Nurture Units 4 and 5 with detailed exercises'

    def handle(self, *args, **kwargs):
        course, _ = Course.objects.get_or_create(name='English Path: General English')
        level, _ = Level.objects.get_or_create(course=course, name='A1 - Beginner', order=1)

        # Unit 4: Socializing & Free Time
        u4, _ = Unit.objects.get_or_create(level=level, title='Unit 4: Socializing & Free Time', order=4)
        
        l4_2, _ = Lesson.objects.get_or_create(
            unit=u4, title='Grammar: Making Plans', content_type='INTERACTIVE', order=2,
            lesson_body="How to invite friends out.\nExample: Do you want to go to the cinema?\nExample: Let's have dinner on Friday."
        )
        
        # 5+ Exercises for Unit 4 (including previous ones)
        Exercise.objects.get_or_create(
            lesson=l4_2, exercise_type='FILL_GAPS', instruction='Complete the invitation.',
            content={'text': 'Do you ___ to watch a movie?', 'options': ['want', 'likes', 'go']},
            correct_answer='want', order=1
        )
        Exercise.objects.get_or_create(
            lesson=l4_2, exercise_type='REORDER', instruction='Order the question.',
            content={'words': ['you', 'Do', 'free', 'are', 'tomorrow', '?']},
            correct_answer='Are you free tomorrow?', order=2
        )
        Exercise.objects.get_or_create(
            lesson=l4_2, exercise_type='FILL_GAPS', instruction='Answer the invitation.',
            content={'text': 'Yes, I ___ love to!', 'options': ['would', 'do', 'am']},
            correct_answer='would', order=3
        )
        Exercise.objects.get_or_create(
            lesson=l4_2, exercise_type='REORDER', instruction='Polite refusal.',
            content={'words': ['sorry', 'I', 'am', ',', 'I', 'busy', 'am']},
            correct_answer='I am sorry, I am busy', order=4
        )
        Exercise.objects.get_or_create(
            lesson=l4_2, exercise_type='FILL_GAPS', instruction='Suggest a place.',
            content={'text': 'Let’s ___ to the park.', 'options': ['go', 'visit', 'walk']},
            correct_answer='go', order=5
        )

        # Unit 5: Workplace English
        u5, _ = Unit.objects.get_or_create(level=level, title='Unit 5: Workplace English', order=5)
        
        l5_3, _ = Lesson.objects.get_or_create(
            unit=u5, title='Grammar: Requests & Permission', content_type='INTERACTIVE', order=3,
            lesson_body="Polite ways to ask for things at work.\nExample: Could I borrow your pen?\nExample: May I leave early today?"
        )
        
        # 5+ Exercises for Unit 5
        Exercise.objects.get_or_create(
            lesson=l5_3, exercise_type='FILL_GAPS', instruction='Ask politely for help.',
            content={'text': '___ you help me with this report?', 'options': ['Could', 'Are', 'Do']},
            correct_answer='Could', order=1
        )
        Exercise.objects.get_or_create(
            lesson=l5_3, exercise_type='REORDER', instruction='Order the request.',
            content={'words': ['I', 'May', 'open', 'the', 'window', '?']},
            correct_answer='May I open the window?', order=2
        )
        Exercise.objects.get_or_create(
            lesson=l5_3, exercise_type='FILL_GAPS', instruction='Professional response.',
            content={'text': 'Of ___, help yourself!', 'options': ['course', 'sure', 'ok']},
            correct_answer='course', order=3
        )
        Exercise.objects.get_or_create(
            lesson=l5_3, exercise_type='REORDER', instruction='Asking for a meeting.',
            content={'words': ['we', 'Can', 'a', 'meeting', 'have', 'now', '?']},
            correct_answer='Can we have a meeting now?', order=4
        )
        Exercise.objects.get_or_create(
            lesson=l5_3, exercise_type='FILL_GAPS', instruction='Ending a polite request.',
            content={'text': 'Thank you ___ your help.', 'options': ['for', 'by', 'of']},
            correct_answer='for', order=5
        )

        self.stdout.write(self.style.SUCCESS('Successfully nurtured Units 4 and 5 with 5 exercises each!'))
