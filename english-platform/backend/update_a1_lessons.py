import re
import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'core.settings')
django.setup()

from apps.learning.models import Lesson

count = 0
for l in Lesson.objects.all():
    body = l.lesson_body
    if '**' in body:
        # Convert **Title:** or **Title** to ### Title
        body = re.sub(r'\*\*(.+?):?\*\*\s*\n', r'### \1\n', body)
        body = body.replace('### Tip', 'Tip:')
        body = body.replace('### Important Rule 📏', 'Watch out: Important Rule')
        body = body.replace('### Preposition Tip 💡', 'Tip: Preposition Rule')
        body = body.replace('### Tip 💡', 'Tip:')
        body = body.replace('### Pronunciation Tip 🔊', 'Pronunciation:')
        
        if l.lesson_body != body:
            l.lesson_body = body
            l.save()
            count += 1

print(f'Updated {count} lessons with premium markup.')
