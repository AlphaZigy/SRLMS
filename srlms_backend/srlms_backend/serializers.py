from rest_framework import serializers
from .models import (
    User, Student, Lecturer, Assignment, Submission, Grade, Badge, PunctualityRecord, 
    Analytics, Feedback, Course, StudentAlert, Notification, StudentStudySession,
    StudentPerformanceSnapshot, StudentLearningInsight, CourseAnalytics
)
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from django.utils import timezone
from datetime import timedelta, date
    
class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id','username', 'email', 'password', 'first_name', 'last_name', 'user_type']
        extra_kwargs = {'password': {'write_only': True}}

    def create(self, validated_data):
        user = User.objects.create_user(**validated_data)
        return user

class LecturerSerializer(serializers.ModelSerializer):
    user = UserSerializer()
    class Meta:
        model = Lecturer
        fields = '__all__'

class CourseSerializer(serializers.ModelSerializer):
    lecturer = LecturerSerializer(read_only=True)

    class Meta:
        model = Course
        fields = ['id', 'name', 'code', 'description', 'lecturer', 'created_at']
        
class StudentSerializer(serializers.ModelSerializer):
    user = UserSerializer()
    courses = CourseSerializer(many=True, read_only=True)

    class Meta:
        model = Student
        fields = [
            'student_number', 'user', 'date_of_birth', 'gender', 'phone_number',
            'expected_hours_per_day', 'expected_start_date',
            'daily_study_time', 'topics_of_interest', 'learning_goals',
            'motivation', 'time_range', 'courses'
        ]

    def create(self, validated_data):
        user_data = validated_data.pop('user')
        user = User.objects.create_user(**user_data)
        student = Student.objects.create(user=user, **validated_data)
        return student
    
class AssignmentSerializer(serializers.ModelSerializer):
    course_detail = CourseSerializer(source='course', read_only=True)
    lecturer_detail = LecturerSerializer(source='lecturer', read_only=True)

    class Meta:
        model = Assignment
        fields = [
            'id', 'lecturer', 'lecturer_detail',
            'course', 'course_detail',
            'title', 'description', 'due_date',
            'ai_marking_parameters', 'created_at'
        ]

class SubmissionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Submission
        fields = '__all__'

class GradeSerializer(serializers.ModelSerializer):
    class Meta:
        model = Grade
        fields = '__all__'

class BadgeSerializer(serializers.ModelSerializer):
    class Meta:
        model = Badge
        fields = '__all__'

class PunctualityRecordSerializer(serializers.ModelSerializer):
    class Meta:
        model = PunctualityRecord
        fields = '__all__'

class AnalyticsSerializer(serializers.ModelSerializer):
    class Meta:
        model = Analytics
        fields = '__all__'

class FeedbackSerializer(serializers.ModelSerializer):
    class Meta:
        model = Feedback
        fields = '__all__'

class MyTokenObtainPairSerializer(TokenObtainPairSerializer):

    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)
        return token

    def validate(self, attrs):
        try:
            data = super().validate(attrs)
            user = self.user

            if user.user_type == 'lecturer':
                data['user'] = LecturerSerializer(user.lecturer_profile).data
                return data
            elif user.user_type == 'student':
                data['user'] = StudentSerializer(user.student_profile).data
                print("Student profile data:", data)
                return data
            else:
                data['user'] = UserSerializer(user).data
                return data
        except Exception as e:
            print(str(e))
            raise serializers.ValidationError(str(e))

# Dashboard-specific serializers
class CourseTeachingSerializer(serializers.ModelSerializer):
    students = serializers.SerializerMethodField()
    assignments = serializers.SerializerMethodField()
    avgGrade = serializers.SerializerMethodField()

    class Meta:
        model = Course
        fields = ['id', 'code', 'name', 'description', 'students', 'assignments', 'avgGrade']

    def get_students(self, obj):
        return obj.student_count

    def get_assignments(self, obj):
        return obj.assignment_count

    def get_avgGrade(self, obj):
        return round(obj.average_grade, 1) if obj.average_grade else 0

class RecentSubmissionSerializer(serializers.ModelSerializer):
    student = serializers.CharField(source='student.user.get_full_name')
    studentId = serializers.IntegerField(source='student.id')
    assignment = serializers.CharField(source='assignment.title')
    assignmentId = serializers.IntegerField(source='assignment.id')
    course = serializers.CharField(source='assignment.course.name')
    courseCode = serializers.CharField(source='assignment.course.code')
    submitted = serializers.SerializerMethodField()
    grade = serializers.SerializerMethodField()

    class Meta:
        model = Submission
        fields = ['id', 'student', 'studentId', 'assignment', 'assignmentId', 
                 'course', 'courseCode', 'submitted', 'grade', 'is_graded']

    def get_submitted(self, obj):
        now = timezone.now()
        diff = now - obj.submitted_at
        if diff.days > 0:
            return f"{diff.days} day{'s' if diff.days > 1 else ''} ago"
        elif diff.seconds > 3600:
            hours = diff.seconds // 3600
            return f"{hours} hour{'s' if hours > 1 else ''} ago"
        else:
            return "Today"

    def get_grade(self, obj):
        if hasattr(obj, 'grade') and obj.grade.exists():
            return obj.grade.first().score
        return None

class StudentAlertSerializer(serializers.ModelSerializer):
    name = serializers.CharField(source='student.user.get_full_name')
    studentId = serializers.IntegerField(source='student.id')
    course = serializers.CharField(source='course.name')
    courseCode = serializers.CharField(source='course.code')
    issue = serializers.CharField(source='issue_description')
    issueType = serializers.CharField(source='issue_type')
    lastActive = serializers.SerializerMethodField()

    class Meta:
        model = StudentAlert
        fields = ['id', 'name', 'studentId', 'course', 'courseCode', 'issue', 
                 'issueType', 'priority', 'lastActive']

    def get_lastActive(self, obj):
        # Get the last activity from student's last_active field
        last_active = obj.student.last_active
        if last_active:
            diff = timezone.now() - last_active
            if diff.days > 0:
                return f"{diff.days} day{'s' if diff.days > 1 else ''} ago"
            elif diff.seconds > 3600:
                hours = diff.seconds // 3600
                return f"{hours} hour{'s' if hours > 1 else ''} ago"
            else:
                return "Recently"
        return "Unknown"

class PendingGradingSerializer(serializers.ModelSerializer):
    assignment = serializers.CharField(source='title')
    course = serializers.CharField(source='course.name')
    courseCode = serializers.CharField(source='course.code')
    submissions = serializers.SerializerMethodField()
    deadline = serializers.SerializerMethodField()
    dueDate = serializers.DateTimeField(source='due_date')

    class Meta:
        model = Assignment
        fields = ['id', 'assignment', 'course', 'courseCode', 'submissions', 'deadline', 'dueDate']

    def get_submissions(self, obj):
        return obj.submissions.filter(is_graded=False).count()

    def get_deadline(self, obj):
        now = timezone.now()
        if obj.due_date < now:
            return "Overdue"
        diff = obj.due_date - now
        if diff.days > 0:
            return f"In {diff.days} day{'s' if diff.days > 1 else ''}"
        elif diff.seconds > 3600:
            hours = diff.seconds // 3600
            return f"In {hours} hour{'s' if hours > 1 else ''}"
        else:
            return "Today"

class LecturerAnalyticsSerializer(serializers.Serializer):
    totalCourses = serializers.IntegerField()
    totalStudents = serializers.IntegerField()
    totalAssignments = serializers.IntegerField()
    averageGrade = serializers.FloatField()
    pendingGradingCount = serializers.IntegerField()
    studentsNeedingAttentionCount = serializers.IntegerField()
    submissionRate = serializers.FloatField()
    completionRate = serializers.FloatField()

# Student Dashboard Serializers
class StudentPerformanceSerializer(serializers.Serializer):
    studyTimeThisWeek = serializers.FloatField()
    targetStudyHours = serializers.FloatField()
    weeklyProgress = serializers.FloatField()
    assignmentsCompleted = serializers.IntegerField()
    totalAssignments = serializers.IntegerField()
    completionPercentage = serializers.FloatField()
    overallPerformance = serializers.FloatField()
    gradeLetter = serializers.CharField()
    averageGrade = serializers.FloatField()

class StudentEngagementSerializer(serializers.Serializer):
    currentStreak = serializers.IntegerField()
    longestStreak = serializers.IntegerField()
    badgesEarned = serializers.IntegerField()
    totalBadgesAvailable = serializers.IntegerField()

class LearningInsightSerializer(serializers.ModelSerializer):
    type = serializers.CharField(source='insight_type')
    isRead = serializers.BooleanField(source='is_read')
    createdAt = serializers.DateTimeField(source='created_at')
    relatedCourse = serializers.CharField(source='related_course.name', allow_null=True)

    class Meta:
        model = StudentLearningInsight
        fields = ['id', 'type', 'title', 'message', 'priority', 'isRead', 'createdAt', 'relatedCourse']

class StudySessionSerializer(serializers.ModelSerializer):
    course = serializers.CharField(source='course.name', allow_null=True)

    class Meta:
        model = StudentStudySession
        fields = ['id', 'date', 'start_time', 'end_time', 'hours_studied', 'course', 
                 'topics_covered', 'session_type', 'notes']

class StudentAnalyticsSerializer(serializers.Serializer):
    weeklyStudyHours = serializers.ListField(child=serializers.FloatField())
    performanceTrend = serializers.ListField(child=serializers.FloatField())
    coursePerformances = serializers.DictField()
    skillAssessment = serializers.DictField()
    accuracyRates = serializers.ListField(child=serializers.FloatField())