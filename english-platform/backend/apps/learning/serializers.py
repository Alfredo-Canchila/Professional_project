from rest_framework import serializers
from .models import Course, Level, Unit, Lesson, Enrollment, LessonCompletion, Exercise, Assignment, FinalExam, ExamQuestion, ExamSubmission, CollaborationGroup, GroupAssignment

class ExerciseSerializer(serializers.ModelSerializer):
    class Meta:
        model = Exercise
        fields = '__all__'

class LessonSerializer(serializers.ModelSerializer):
    exercises = ExerciseSerializer(many=True, read_only=True)
    is_completed = serializers.SerializerMethodField()

    class Meta:
        model = Lesson
        fields = ['id', 'title', 'order', 'content_type', 'media_url', 'lesson_body', 'is_completed', 'exercises']

    def get_is_completed(self, obj):
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            return LessonCompletion.objects.filter(student=request.user, lesson=obj).exists()
        return False

class ExamQuestionSerializer(serializers.ModelSerializer):
    class Meta:
        model = ExamQuestion
        fields = '__all__'

class FinalExamSerializer(serializers.ModelSerializer):
    questions = ExamQuestionSerializer(many=True, read_only=True)
    class Meta:
        model = FinalExam
        fields = '__all__'

class UnitSerializer(serializers.ModelSerializer):
    lessons = LessonSerializer(many=True, read_only=True)
    final_exam = FinalExamSerializer(read_only=True)
    class Meta:
        model = Unit
        fields = '__all__'

class LevelSerializer(serializers.ModelSerializer):
    units = UnitSerializer(many=True, read_only=True)
    class Meta:
        model = Level
        fields = '__all__'

class CourseSerializer(serializers.ModelSerializer):
    levels = LevelSerializer(many=True, read_only=True)
    class Meta:
        model = Course
        fields = '__all__'

class EnrollmentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Enrollment
        fields = '__all__'

class AssignmentSerializer(serializers.ModelSerializer):
    lesson_details = LessonSerializer(source='lesson', read_only=True)
    class Meta:
        model = Assignment
        fields = '__all__'
        read_only_fields = ['assigned_by', 'assigned_at']

class ExamSubmissionSerializer(serializers.ModelSerializer):
    class Meta:
        model = ExamSubmission
        fields = '__all__'

class CollaborationGroupSerializer(serializers.ModelSerializer):
    class Meta:
        model = CollaborationGroup
        fields = '__all__'
        read_only_fields = ['created_by', 'created_at']

class GroupAssignmentSerializer(serializers.ModelSerializer):
    group_name = serializers.ReadOnlyField(source='group.name')
    lesson_title = serializers.ReadOnlyField(source='lesson.title')
    class Meta:
        model = GroupAssignment
        fields = '__all__'
        read_only_fields = ['assigned_by', 'assigned_at']
