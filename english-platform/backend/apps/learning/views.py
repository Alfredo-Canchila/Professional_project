from rest_framework import viewsets, permissions
from rest_framework.decorators import action
from rest_framework.response import Response
from django.utils import timezone
from .serializers import (
    CourseSerializer, LevelSerializer, UnitSerializer, 
    LessonSerializer, EnrollmentSerializer, AssignmentSerializer, FinalExamSerializer, ExamSubmissionSerializer,
    CollaborationGroupSerializer, GroupAssignmentSerializer
)
from .models import Course, Level, Unit, Lesson, Enrollment, LessonCompletion, Badge, UserBadge, Assignment, FinalExam, ExamSubmission, UnlockedTip, CollaborationGroup, GroupAssignment

class AssignmentViewSet(viewsets.ModelViewSet):
    queryset = Assignment.objects.select_related('lesson', 'student', 'assigned_by').all()
    serializer_class = AssignmentSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        if user.role in ['ADMIN', 'TEACHER']:
            return Assignment.objects.all()
        return Assignment.objects.filter(student=user)

    def perform_create(self, serializer):
        if self.request.user.role in ['ADMIN', 'TEACHER']:
            serializer.save(assigned_by=self.request.user)
        else:
            serializer.save()

    @action(detail=True, methods=['post'])
    def mark_completed(self, request, pk=None):
        assignment = self.get_object()
        if request.user == assignment.student or request.user.role in ['ADMIN', 'TEACHER']:
            assignment.is_completed = True
            assignment.save()
            return Response({'status': 'completed'})
        return Response({'detail': 'Not permitted'}, status=403)

# Add existing views back via append. wait, replace_file_content expects exact match. 
# It's better to just swap lines 1-9 to add the import, and then append at the bottom.


XP_PER_LESSON = 50
POINTS_PER_LESSON = 100
TIP_UNLOCK_COST = 500 # Adjust as needed

class CourseViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Course.objects.all()
    serializer_class = CourseSerializer
    permission_classes = [permissions.IsAuthenticated]

class LevelViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Level.objects.all()
    serializer_class = LevelSerializer
    permission_classes = [permissions.IsAuthenticated]

class UnitViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Unit.objects.all()
    serializer_class = UnitSerializer
    permission_classes = [permissions.IsAuthenticated]

class LessonViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Lesson.objects.all()
    serializer_class = LessonSerializer
    permission_classes = [permissions.IsAuthenticated]

    @action(detail=True, methods=['post'])
    def complete(self, request, pk=None):
        lesson = self.get_object()
        user = request.user
        today = timezone.now().date()
        
        # Mark completion (idempotent)
        completion, created = LessonCompletion.objects.get_or_create(
            student=user, lesson=lesson
        )
        
        xp_earned = 0
        points_earned = 0
        credits_earned = 0
        new_badges = []
        streak_updated = False
        milestone_reached = False

        if created:
            old_xp = user.xp_points or 0
            # --- Award XP and Points ---
            user.xp_points = old_xp + XP_PER_LESSON
            user.points_balance = (user.points_balance or 0) + POINTS_PER_LESSON
            xp_earned = XP_PER_LESSON
            points_earned = POINTS_PER_LESSON

            # --- Update streak ---
            last = user.last_activity_date
            old_streak = user.streak_count or 0
            if last is None or (today - last).days > 1:
                user.streak_count = 1
            elif (today - last).days == 1:
                user.streak_count = old_streak + 1
                streak_updated = True
                # Check streak milestone (every 7 days)
                if user.streak_count % 7 == 0:
                    user.class_credits = (user.class_credits or 0) + 1
                    credits_earned += 1
                    milestone_reached = True

            # Check XP milestone (every 1000 XP)
            if (old_xp // 1000) < (user.xp_points // 1000):
                user.class_credits = (user.class_credits or 0) + 1
                credits_earned += 1
                milestone_reached = True

            user.last_activity_date = today
            user.save()

            # --- Check unit badge ---
            unit = lesson.unit
            unit_lessons = Lesson.objects.filter(unit=unit).count()
            completed_in_unit = LessonCompletion.objects.filter(
                student=user, lesson__unit=unit
            ).count()
            if completed_in_unit >= unit_lessons:
                badge, _ = Badge.objects.get_or_create(
                    name=f"{unit.title} Complete",
                    defaults={
                        'description': f"Completed all lessons in {unit.title}",
                        'icon': '🏅',
                        'badge_type': 'UNIT',
                        'threshold': unit.id
                    }
                )
                user_badge, badge_created = UserBadge.objects.get_or_create(
                    student=user, badge=badge
                )
                if badge_created:
                    new_badges.append({'name': badge.name, 'icon': badge.icon})

        # --- Update enrollment progress ---
        level = lesson.unit.level
        enrollment, _ = Enrollment.objects.get_or_create(student=user, level=level)
        total_lessons = Lesson.objects.filter(unit__level=level).count()
        completed_lessons = LessonCompletion.objects.filter(
            student=user, lesson__unit__level=level
        ).count()
        if total_lessons > 0:
            enrollment.progress_percentage = (completed_lessons / total_lessons) * 100
            enrollment.save()
            
        return Response({
            'status': 'success',
            'progress': enrollment.progress_percentage,
            'completed': True,
            'xp_earned': xp_earned,
            'points_earned': points_earned,
            'credits_earned': credits_earned,
            'total_xp': user.xp_points,
            'points_balance': user.points_balance,
            'class_credits': user.class_credits,
            'streak': user.streak_count,
            'streak_updated': streak_updated,
            'milestone_reached': milestone_reached,
            'new_badges': new_badges,
        })

    @action(detail=True, methods=['post'])
    def unlock_tip(self, request, pk=None):
        lesson = self.get_object()
        user = request.user
        
        if user.points_balance < TIP_UNLOCK_COST:
            return Response({'detail': 'Not enough points'}, status=400)
            
        unlocked, created = UnlockedTip.objects.get_or_create(
            student=user, lesson=lesson
        )
        
        if created:
            user.points_balance -= TIP_UNLOCK_COST
            user.save()
            return Response({
                'status': 'unlocked',
                'points_balance': user.points_balance
            })
        
        return Response({'detail': 'Already unlocked'}, status=200)

class EnrollmentViewSet(viewsets.ModelViewSet):
    queryset = Enrollment.objects.all()
    serializer_class = EnrollmentSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return self.queryset.filter(student=self.request.user)

class LessonCompletionViewSet(viewsets.ReadOnlyModelViewSet):
    """Returns all lesson completions for the current user."""
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return LessonCompletion.objects.filter(student=self.request.user).select_related('lesson').order_by('-completed_at')

    def list(self, request, *args, **kwargs):
        qs = self.get_queryset()
        data = [{
            'id': c.id,
            'lesson': {'title': c.lesson.title, 'unit': c.lesson.unit.title},
            'completed_at': c.completed_at,
        } for c in qs]
        return Response(data)

class UserBadgeViewSet(viewsets.ReadOnlyModelViewSet):
    """Returns all badges earned by the current user."""
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return UserBadge.objects.filter(student=self.request.user).select_related('badge')

    def list(self, request, *args, **kwargs):
        qs = self.get_queryset()
        data = [{
            'id': ub.id,
            'badge': {'name': ub.badge.name, 'icon': ub.badge.icon, 'description': ub.badge.description},
            'awarded_at': ub.awarded_at,
        } for ub in qs]
        return Response(data)

class FinalExamViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = FinalExam.objects.prefetch_related('questions').all()
    serializer_class = FinalExamSerializer
    permission_classes = [permissions.IsAuthenticated]

class ExamSubmissionViewSet(viewsets.ModelViewSet):
    queryset = ExamSubmission.objects.select_related('exam', 'student').all()
    serializer_class = ExamSubmissionSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        if user.role in ['ADMIN', 'TEACHER']:
            return ExamSubmission.objects.all()
        return ExamSubmission.objects.filter(student=user)

    def perform_create(self, serializer):
        # Determine pass/fail based on score and exam
        exam = serializer.validated_data.get('exam')
        score = serializer.validated_data.get('score', 0)
        passed = score >= exam.required_score
        serializer.save(student=self.request.user, passed=passed)


class CollaborationGroupViewSet(viewsets.ModelViewSet):
    queryset = CollaborationGroup.objects.all()
    serializer_class = CollaborationGroupSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        serializer.save(created_by=self.request.user)

class GroupAssignmentViewSet(viewsets.ModelViewSet):
    queryset = GroupAssignment.objects.all()
    serializer_class = GroupAssignmentSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        if user.role in ['ADMIN', 'TEACHER']:
            return GroupAssignment.objects.all()
        return GroupAssignment.objects.filter(group__students=user)

    def perform_create(self, serializer):
        serializer.save(assigned_by=self.request.user)
