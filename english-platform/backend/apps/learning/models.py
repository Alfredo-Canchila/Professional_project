from django.db import models
from django.conf import settings

class Course(models.Model):
    name = models.CharField(max_length=100)
    description = models.TextField()

    def __str__(self):
        return self.name

class Level(models.Model):
    course = models.ForeignKey(Course, related_name='levels', on_delete=models.CASCADE)
    name = models.CharField(max_length=50) # Ej. A1, A2, B1, B2, C1, C2
    order = models.IntegerField(default=1)

    def __str__(self):
        return f"{self.course.name} - {self.name}"

class Unit(models.Model):
    level = models.ForeignKey(Level, related_name='units', on_delete=models.CASCADE)
    title = models.CharField(max_length=200)
    order = models.IntegerField(default=1)

    def __str__(self):
        return self.title

class Lesson(models.Model):
    CONTENT_TYPES = (
        ('VIDEO', 'Video'),
        ('AUDIO', 'Audio'),
        ('TEXT', 'Text'),
        ('INTERACTIVE', 'Interactive'),
    )
    unit = models.ForeignKey(Unit, related_name='lessons', on_delete=models.CASCADE)
    title = models.CharField(max_length=200)
    content_type = models.CharField(max_length=20, choices=CONTENT_TYPES)
    media_url = models.URLField(blank=True, null=True) 
    lesson_body = models.TextField(blank=True, null=True)
    order = models.IntegerField(default=1)

    def __str__(self):
        return f"Lesson: {self.title}"

class Enrollment(models.Model):
    student = models.ForeignKey(settings.AUTH_USER_MODEL, related_name='enrollments', on_delete=models.CASCADE)
    level = models.ForeignKey(Level, on_delete=models.CASCADE)
    progress_percentage = models.FloatField(default=0.0)
    enrolled_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('student', 'level')

class LessonCompletion(models.Model):
    student = models.ForeignKey(settings.AUTH_USER_MODEL, related_name='lesson_completions', on_delete=models.CASCADE)
    lesson = models.ForeignKey(Lesson, related_name='completions', on_delete=models.CASCADE)
    completed_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('student', 'lesson')

    def __str__(self):
        return f"{self.student.username} - {self.lesson.title}"

class Exercise(models.Model):
    lesson = models.ForeignKey(Lesson, related_name='exercises', on_delete=models.CASCADE)
    exercise_type = models.CharField(max_length=20, choices=[
        ('FILL_GAPS', 'Fill in the Gaps'),
        ('REORDER', 'Reorder Sentence'),
    ])
    instruction = models.TextField()
    content = models.JSONField(help_text="Structure depends on type. For GAPS: {'text': 'He __ a student', 'options': ['is', 'are']}. For REORDER: {'words': ['I', 'am', 'John']}")
    correct_answer = models.CharField(max_length=255)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['order']

    def __str__(self):
        return f"{self.exercise_type} - {self.lesson.title}"

class Badge(models.Model):
    BADGE_TYPES = [
        ('UNIT', 'Unit Complete'),
        ('STREAK', 'Streak'),
        ('XP', 'XP Milestone'),
    ]
    name = models.CharField(max_length=100)
    description = models.TextField()
    icon = models.CharField(max_length=10, default='🏅')  # emoji
    badge_type = models.CharField(max_length=20, choices=BADGE_TYPES)
    threshold = models.IntegerField(default=1)  # e.g., unit_id or streak number

    def __str__(self):
        return f"{self.icon} {self.name}"

class UserBadge(models.Model):
    student = models.ForeignKey(settings.AUTH_USER_MODEL, related_name='badges', on_delete=models.CASCADE)
    badge = models.ForeignKey(Badge, on_delete=models.CASCADE)
    awarded_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('student', 'badge')

    def __str__(self):
        return f"{self.student.username} - {self.badge.name}"

class Assignment(models.Model):
    student = models.ForeignKey(settings.AUTH_USER_MODEL, related_name='assignments', on_delete=models.CASCADE)
    lesson = models.ForeignKey(Lesson, on_delete=models.CASCADE)
    assigned_by = models.ForeignKey(settings.AUTH_USER_MODEL, related_name='given_assignments', null=True, on_delete=models.SET_NULL)
    assigned_at = models.DateTimeField(auto_now_add=True)
    due_date = models.DateTimeField(null=True, blank=True)
    is_completed = models.BooleanField(default=False)

    class Meta:
        ordering = ['-assigned_at']

    def __str__(self):
        return f"Assignment: {self.lesson.title} for {self.student.username}"

class FinalExam(models.Model):
    title = models.CharField(max_length=200)
    unit = models.OneToOneField(Unit, on_delete=models.CASCADE, related_name='final_exam')
    is_active = models.BooleanField(default=True)
    required_score = models.IntegerField(default=70)

    def __str__(self):
        return f"Exam: {self.title} (Unit {self.unit.order})"

class ExamQuestion(models.Model):
    QUESTION_TYPES = (
        ('MULTIPLE_CHOICE', 'Multiple Choice'),
        ('TEXT', 'Short Text'),
    )
    exam = models.ForeignKey(FinalExam, on_delete=models.CASCADE, related_name='questions')
    text = models.TextField()
    question_type = models.CharField(max_length=20, choices=QUESTION_TYPES, default='MULTIPLE_CHOICE')
    options = models.JSONField(null=True, blank=True)
    correct_answer = models.CharField(max_length=200)
    points = models.IntegerField(default=10)

    def __str__(self):
        return f"Q: {self.text[:30]}"

class ExamSubmission(models.Model):
    student = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='exam_submissions')
    exam = models.ForeignKey(FinalExam, on_delete=models.CASCADE, related_name='submissions')
    score = models.IntegerField(default=0)
    passed = models.BooleanField(default=False)
    answers = models.JSONField(default=dict)
    feedback = models.TextField(blank=True, null=True)
    submitted_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.student.username} - {self.exam.title}: {self.score}"

class UnlockedTip(models.Model):
    student = models.ForeignKey(settings.AUTH_USER_MODEL, related_name='unlocked_tips', on_delete=models.CASCADE)
    lesson = models.ForeignKey(Lesson, related_name='unlocked_by_students', on_delete=models.CASCADE)
    unlocked_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('student', 'lesson')

    def __str__(self):
        return f"{self.student.username} unlocked tip for {self.lesson.title}"


class CollaborationGroup(models.Model):
    name = models.CharField(max_length=100)
    students = models.ManyToManyField(settings.AUTH_USER_MODEL, related_name='collaboration_groups')
    created_at = models.DateTimeField(auto_now_add=True)
    created_by = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, related_name='created_groups')

    def __str__(self):
        return self.name

class GroupAssignment(models.Model):
    group = models.ForeignKey(CollaborationGroup, related_name='assignments', on_delete=models.CASCADE)
    lesson = models.ForeignKey(Lesson, on_delete=models.CASCADE)
    assigned_by = models.ForeignKey(settings.AUTH_USER_MODEL, related_name='given_group_assignments', on_delete=models.SET_NULL, null=True)
    assigned_at = models.DateTimeField(auto_now_add=True)
    is_completed = models.BooleanField(default=False)
    progress_notes = models.TextField(blank=True, null=True)

    def __str__(self):
        return f"Group Assignment: {self.lesson.title} for {self.group.name}"

