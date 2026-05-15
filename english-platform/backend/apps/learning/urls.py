from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import CourseViewSet, LevelViewSet, UnitViewSet, LessonViewSet, EnrollmentViewSet, AssignmentViewSet, FinalExamViewSet, ExamSubmissionViewSet, CollaborationGroupViewSet, GroupAssignmentViewSet

router = DefaultRouter()
router.register(r'courses', CourseViewSet)
router.register(r'levels', LevelViewSet)
router.register(r'units', UnitViewSet)
router.register(r'lessons', LessonViewSet)
router.register(r'enrollments', EnrollmentViewSet)
router.register(r'assignments', AssignmentViewSet)
router.register(r'exams', FinalExamViewSet)
router.register(r'exam-submissions', ExamSubmissionViewSet)
router.register(r'collaboration-groups', CollaborationGroupViewSet)
router.register(r'group-assignments', GroupAssignmentViewSet)

urlpatterns = [
    path('', include(router.urls)),
]
