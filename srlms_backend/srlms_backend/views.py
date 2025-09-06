from rest_framework import viewsets, permissions
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework import status
from django.db.models import Count, Avg, Q, Sum
from django.utils import timezone
from datetime import timedelta, date
from .models import (
    User, Student, Lecturer, Assignment, Submission, Grade, Badge,
    PunctualityRecord, Analytics, Feedback, Course, StudentAlert, 
    Notification, StudentStudySession, StudentPerformanceSnapshot, 
    StudentLearningInsight, CourseAnalytics
)
from .serializers import (
    UserSerializer, StudentSerializer, LecturerSerializer, AssignmentSerializer,
    SubmissionSerializer, GradeSerializer, BadgeSerializer,
    PunctualityRecordSerializer, AnalyticsSerializer, FeedbackSerializer, 
    MyTokenObtainPairSerializer, CourseSerializer, CourseTeachingSerializer,
    RecentSubmissionSerializer, StudentAlertSerializer, PendingGradingSerializer,
    LecturerAnalyticsSerializer, StudentPerformanceSerializer, StudentEngagementSerializer,
    LearningInsightSerializer, StudySessionSerializer, StudentAnalyticsSerializer
)
from rest_framework.views import APIView
from rest_framework_simplejwt.views import TokenObtainPairView

class MyTokenObtainPairView(TokenObtainPairView):
    serializer_class = MyTokenObtainPairSerializer
    
class IsLecturer(permissions.BasePermission):
    def has_permission(self, request, view):
        return hasattr(request.user, 'lecturer_profile')

class UserViewSet(viewsets.ModelViewSet):
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [permissions.IsAdminUser]

class StudentViewSet(viewsets.ModelViewSet):
    queryset = Student.objects.all()
    serializer_class = StudentSerializer

    def get_permissions(self):
        if self.action == 'create':
            return [permissions.AllowAny()]
        return [permissions.IsAuthenticated()]

class LecturerViewSet(viewsets.ModelViewSet):
    queryset = Lecturer.objects.all()
    serializer_class = LecturerSerializer
    permission_classes = [permissions.IsAuthenticated]

class AssignmentViewSet(viewsets.ModelViewSet):
    queryset = Assignment.objects.all()
    serializer_class = AssignmentSerializer
    permission_classes = [permissions.IsAuthenticated, IsLecturer]

class SubmissionViewSet(viewsets.ModelViewSet):
    queryset = Submission.objects.all()
    serializer_class = SubmissionSerializer
    permission_classes = [permissions.IsAuthenticated]

    @action(detail=True, methods=['post'])
    def ai_grade(self, request, pk=None):
        submission = self.get_object()
        # Example: Call your AI grading function here
        # ai_grade, ai_feedback = your_ai_grading_function(submission.content, submission.assignment.ai_marking_parameters)
        ai_grade = 85.0  # Dummy value
        ai_feedback = "Great job! Your answer was well structured."  # Dummy value

        submission.ai_grade = ai_grade
        submission.ai_feedback = ai_feedback
        submission.is_graded = True
        submission.save()

        return Response({
            "ai_grade": ai_grade,
            "ai_feedback": ai_feedback
        }, status=status.HTTP_200_OK)

    def get_queryset(self):
        user = self.request.user
        if hasattr(user, 'student_profile'):
            return Submission.objects.filter(student=user.student_profile)
        return super().get_queryset()

class GradeViewSet(viewsets.ModelViewSet):
    queryset = Grade.objects.all()
    serializer_class = GradeSerializer
    permission_classes = [permissions.IsAuthenticated]

class BadgeViewSet(viewsets.ModelViewSet):
    queryset = Badge.objects.all()
    serializer_class = BadgeSerializer
    permission_classes = [permissions.IsAuthenticated]

class PunctualityRecordViewSet(viewsets.ModelViewSet):
    queryset = PunctualityRecord.objects.all()
    serializer_class = PunctualityRecordSerializer
    permission_classes = [permissions.IsAuthenticated]

class AnalyticsViewSet(viewsets.ModelViewSet):
    queryset = Analytics.objects.all()
    serializer_class = AnalyticsSerializer
    permission_classes = [permissions.IsAuthenticated]

    @action(detail=True, methods=['post'])
    def ai_suggest(self, request, pk=None):
        analytics = self.get_object()
        # Example: Call your AI suggestion function here
        # suggestion = your_ai_suggestion_function(analytics)
        suggestion = "Try studying earlier in the day for better retention."  # Dummy value
        analytics.suggestions = suggestion
        analytics.save()
        return Response({"suggestion": suggestion}, status=status.HTTP_200_OK)

class FeedbackViewSet(viewsets.ModelViewSet):
    queryset = Feedback.objects.all()
    serializer_class = FeedbackSerializer
    permission_classes = [permissions.IsAuthenticated]

class StudentRegistrationView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        print("Registration data received:", request.data)
        serializer = StudentSerializer(data=request.data)
        if serializer.is_valid():
            student = serializer.save()
            print("Student created successfully:", student)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        else:
            print("Serializer errors:", serializer.errors)
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class CourseViewSet(viewsets.ModelViewSet):
    queryset = Course.objects.all()
    serializer_class = CourseSerializer

    def perform_create(self, serializer):
        # Auto-set the lecturer as the current user
        lecturer = self.request.user.lecturer_profile
        serializer.save(lecturer=lecturer)

# Lecturer Dashboard Views
class LecturerDashboardView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        if not hasattr(request.user, 'lecturer_profile'):
            return Response({'error': 'Not a lecturer'}, status=status.HTTP_403_FORBIDDEN)
        
        lecturer = request.user.lecturer_profile
        
        # Get courses teaching
        courses = Course.objects.filter(lecturer=lecturer)
        courses_data = CourseTeachingSerializer(courses, many=True).data
        
        # Get recent submissions (last 10)
        recent_submissions = Submission.objects.filter(
            assignment__lecturer=lecturer
        ).order_by('-submitted_at')[:10]
        recent_submissions_data = RecentSubmissionSerializer(recent_submissions, many=True).data
        
        # Get students needing attention
        student_alerts = StudentAlert.objects.filter(
            course__lecturer=lecturer,
            resolved=False
        ).order_by('-created_at')
        students_attention_data = StudentAlertSerializer(student_alerts, many=True).data
        
        # Get pending grading
        pending_assignments = Assignment.objects.filter(
            lecturer=lecturer
        ).annotate(
            ungraded_count=Count('submissions', filter=Q(submissions__is_graded=False))
        ).filter(ungraded_count__gt=0)
        pending_grading_data = PendingGradingSerializer(pending_assignments, many=True).data
        
        # Calculate analytics
        total_students = sum(course.student_count for course in courses)
        total_assignments = sum(course.assignment_count for course in courses)
        avg_grade = sum(course.average_grade for course in courses) / len(courses) if courses else 0
        pending_grading_count = sum(assignment.submissions.filter(is_graded=False).count() for assignment in Assignment.objects.filter(lecturer=lecturer))
        
        analytics_data = {
            'totalCourses': len(courses),
            'totalStudents': total_students,
            'totalAssignments': total_assignments,
            'averageGrade': round(avg_grade, 1),
            'pendingGradingCount': pending_grading_count,
            'studentsNeedingAttentionCount': len(students_attention_data),
            'submissionRate': 85.0,  # Calculate based on actual data
            'completionRate': 78.0   # Calculate based on actual data
        }
        
        return Response({
            'coursesTeaching': courses_data,
            'recentSubmissions': recent_submissions_data,
            'studentsNeedingAttention': students_attention_data,
            'pendingGrading': pending_grading_data,
            'analytics': analytics_data
        })

class LecturerCoursesView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        if not hasattr(request.user, 'lecturer_profile'):
            return Response({'error': 'Not a lecturer'}, status=status.HTTP_403_FORBIDDEN)
        
        lecturer = request.user.lecturer_profile
        courses = Course.objects.filter(lecturer=lecturer)
        serializer = CourseTeachingSerializer(courses, many=True)
        return Response(serializer.data)

class LecturerRecentSubmissionsView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        if not hasattr(request.user, 'lecturer_profile'):
            return Response({'error': 'Not a lecturer'}, status=status.HTTP_403_FORBIDDEN)
        
        lecturer = request.user.lecturer_profile
        limit = int(request.query_params.get('limit', 20))
        
        recent_submissions = Submission.objects.filter(
            assignment__lecturer=lecturer
        ).order_by('-submitted_at')[:limit]
        
        serializer = RecentSubmissionSerializer(recent_submissions, many=True)
        return Response(serializer.data)

class LecturerStudentAlertsView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        if not hasattr(request.user, 'lecturer_profile'):
            return Response({'error': 'Not a lecturer'}, status=status.HTTP_403_FORBIDDEN)
        
        lecturer = request.user.lecturer_profile
        
        student_alerts = StudentAlert.objects.filter(
            course__lecturer=lecturer,
            resolved=False
        ).order_by('-created_at')
        
        serializer = StudentAlertSerializer(student_alerts, many=True)
        return Response(serializer.data)

class LecturerPendingGradingView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        if not hasattr(request.user, 'lecturer_profile'):
            return Response({'error': 'Not a lecturer'}, status=status.HTTP_403_FORBIDDEN)
        
        lecturer = request.user.lecturer_profile
        
        pending_assignments = Assignment.objects.filter(
            lecturer=lecturer
        ).annotate(
            ungraded_count=Count('submissions', filter=Q(submissions__is_graded=False))
        ).filter(ungraded_count__gt=0)
        
        serializer = PendingGradingSerializer(pending_assignments, many=True)
        return Response(serializer.data)

# Student Dashboard Views
class StudentDashboardView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        if not hasattr(request.user, 'student_profile'):
            return Response({'error': 'Not a student'}, status=status.HTTP_403_FORBIDDEN)
        
        student = request.user.student_profile
        
        # Get performance data
        performance_data = {
            'studyTimeThisWeek': student.weekly_study_hours,
            'targetStudyHours': student.weekly_study_target,
            'weeklyProgress': student.weekly_progress_percentage,
            'assignmentsCompleted': student.assignments_completed,
            'totalAssignments': student.total_assignments,
            'completionPercentage': student.completion_percentage,
            'overallPerformance': student.average_grade,
            'gradeLetter': student.performance_grade_letter,
            'averageGrade': student.average_grade
        }
        
        # Get engagement data
        engagement_data = {
            'currentStreak': student.current_streak_days,
            'longestStreak': student.longest_streak_days,
            'badgesEarned': student.badges_earned_count,
            'totalBadgesAvailable': student.total_badges_available
        }
        
        # Get learning insights
        insights = StudentLearningInsight.objects.filter(
            student=student
        ).order_by('-created_at')[:10]
        insights_data = LearningInsightSerializer(insights, many=True).data
        
        # Get recent study sessions
        study_sessions = StudentStudySession.objects.filter(
            student=student
        ).order_by('-date')[:15]
        sessions_data = StudySessionSerializer(study_sessions, many=True).data
        
        # Get analytics data
        analytics_data = self._get_student_analytics(student)
        
        return Response({
            'performance': performance_data,
            'engagement': engagement_data,
            'learningInsights': insights_data,
            'studySessions': sessions_data,
            'analytics': analytics_data
        })

    def _get_student_analytics(self, student):
        # Get weekly study hours for the last 7 weeks
        weekly_hours = []
        for i in range(7):
            week_start = date.today() - timedelta(weeks=i)
            week_end = week_start + timedelta(days=6)
            week_hours = StudentStudySession.objects.filter(
                student=student,
                date__range=[week_start, week_end]
            ).aggregate(total=Sum('hours_studied'))['total'] or 0
            weekly_hours.append(week_hours)
        
        # Get performance trend (last 10 assignments)
        recent_grades = Grade.objects.filter(
            student=student
        ).order_by('-awarded_at')[:10].values_list('score', flat=True)
        performance_trend = list(recent_grades)
        
        # Get course performances
        course_performances = {}
        for course in student.courses.all():
            grades = Grade.objects.filter(student=student, assignment__course=course)
            if grades.exists():
                course_performances[course.code] = {
                    'averageGrade': grades.aggregate(avg=Avg('score'))['avg'],
                    'assignmentsCompleted': grades.count(),
                    'totalAssignments': course.assignments.count()
                }
        
        # Mock skill assessment data
        skill_assessment = {
            'Programming': 85,
            'Problem Solving': 78,
            'Data Structures': 82,
            'Algorithms': 75,
            'Database Design': 88
        }
        
        # Mock accuracy rates
        accuracy_rates = [82, 85, 78, 90, 87, 85, 89]
        
        return {
            'weeklyStudyHours': weekly_hours,
            'performanceTrend': performance_trend,
            'coursePerformances': course_performances,
            'skillAssessment': skill_assessment,
            'accuracyRates': accuracy_rates
        }

class StudentPerformanceView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        if not hasattr(request.user, 'student_profile'):
            return Response({'error': 'Not a student'}, status=status.HTTP_403_FORBIDDEN)
        
        student = request.user.student_profile
        
        performance_data = {
            'studyTimeThisWeek': student.weekly_study_hours,
            'targetStudyHours': student.weekly_study_target,
            'weeklyProgress': student.weekly_progress_percentage,
            'assignmentsCompleted': student.assignments_completed,
            'totalAssignments': student.total_assignments,
            'completionPercentage': student.completion_percentage,
            'overallPerformance': student.average_grade,
            'gradeLetter': student.performance_grade_letter,
            'averageGrade': student.average_grade
        }
        
        return Response(performance_data)

class StudentEngagementView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        if not hasattr(request.user, 'student_profile'):
            return Response({'error': 'Not a student'}, status=status.HTTP_403_FORBIDDEN)
        
        student = request.user.student_profile
        
        engagement_data = {
            'currentStreak': student.current_streak_days,
            'longestStreak': student.longest_streak_days,
            'badgesEarned': student.badges_earned_count,
            'totalBadgesAvailable': student.total_badges_available
        }
        
        return Response(engagement_data)

class StudentLearningInsightsView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        if not hasattr(request.user, 'student_profile'):
            return Response({'error': 'Not a student'}, status=status.HTTP_403_FORBIDDEN)
        
        student = request.user.student_profile
        
        insights = StudentLearningInsight.objects.filter(
            student=student
        ).order_by('-created_at')
        
        serializer = LearningInsightSerializer(insights, many=True)
        return Response(serializer.data)

class StudentStudySessionsView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        if not hasattr(request.user, 'student_profile'):
            return Response({'error': 'Not a student'}, status=status.HTTP_403_FORBIDDEN)
        
        student = request.user.student_profile
        limit = int(request.query_params.get('limit', 30))
        days = int(request.query_params.get('days', 30))
        
        date_from = date.today() - timedelta(days=days)
        
        study_sessions = StudentStudySession.objects.filter(
            student=student,
            date__gte=date_from
        ).order_by('-date')[:limit]
        
        serializer = StudySessionSerializer(study_sessions, many=True)
        return Response(serializer.data)

class StudentAnalyticsView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        if not hasattr(request.user, 'student_profile'):
            return Response({'error': 'Not a student'}, status=status.HTTP_403_FORBIDDEN)
        
        student = request.user.student_profile
        dashboard_view = StudentDashboardView()
        analytics_data = dashboard_view._get_student_analytics(student)
        
        return Response(analytics_data)