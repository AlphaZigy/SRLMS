"""
URL configuration for srlms_backend project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/5.1/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import TokenRefreshView
from .views import (
    UserViewSet, StudentViewSet, LecturerViewSet, AssignmentViewSet,
    SubmissionViewSet, GradeViewSet, BadgeViewSet,
    PunctualityRecordViewSet, AnalyticsViewSet, FeedbackViewSet,
    StudentRegistrationView, MyTokenObtainPairView, CourseViewSet,
    LecturerDashboardView, LecturerCoursesView, LecturerRecentSubmissionsView,
    LecturerStudentAlertsView, LecturerPendingGradingView,
    StudentDashboardView, StudentPerformanceView, StudentEngagementView,
    StudentLearningInsightsView, StudentStudySessionsView, StudentAnalyticsView
)

router = DefaultRouter()
router.register(r'users', UserViewSet)
router.register(r'students', StudentViewSet)
router.register(r'lecturers', LecturerViewSet)
router.register(r'assignments', AssignmentViewSet)
router.register(r'submissions', SubmissionViewSet)
router.register(r'grades', GradeViewSet)
router.register(r'badges', BadgeViewSet)
router.register(r'punctuality', PunctualityRecordViewSet)
router.register(r'analytics', AnalyticsViewSet)
router.register(r'feedback', FeedbackViewSet)
router.register(r'courses', CourseViewSet)

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include(router.urls)),
    path('api/register/', StudentRegistrationView.as_view(), name='student-register'),
    path('api/token/', MyTokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('api/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    
    # Lecturer Dashboard URLs
    path('api/lecturer/dashboard/', LecturerDashboardView.as_view(), name='lecturer-dashboard'),
    path('api/lecturer/courses/', LecturerCoursesView.as_view(), name='lecturer-courses'),
    path('api/lecturer/recent-submissions/', LecturerRecentSubmissionsView.as_view(), name='lecturer-recent-submissions'),
    path('api/lecturer/students-alerts/', LecturerStudentAlertsView.as_view(), name='lecturer-student-alerts'),
    path('api/lecturer/pending-grading/', LecturerPendingGradingView.as_view(), name='lecturer-pending-grading'),
    
    # Student Dashboard URLs
    path('api/student/dashboard/', StudentDashboardView.as_view(), name='student-dashboard'),
    path('api/student/performance/', StudentPerformanceView.as_view(), name='student-performance'),
    path('api/student/engagement/', StudentEngagementView.as_view(), name='student-engagement'),
    path('api/student/learning-insights/', StudentLearningInsightsView.as_view(), name='student-learning-insights'),
    path('api/student/study-sessions/', StudentStudySessionsView.as_view(), name='student-study-sessions'),
    path('api/student/analytics/', StudentAnalyticsView.as_view(), name='student-analytics'),
]
