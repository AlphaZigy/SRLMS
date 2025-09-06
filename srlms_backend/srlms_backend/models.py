from django.db import models
from django.contrib.auth.models import AbstractUser
from django.utils import timezone
import uuid
from django.conf import settings

# User roles
class User(AbstractUser):
    USER_TYPE_CHOICES = (
        ('admin', 'Admin'),
        ('lecturer', 'Lecturer'),
        ('student', 'Student'),
    )
    user_type = models.CharField(max_length=10, choices=USER_TYPE_CHOICES, default='student')

    def is_student(self):
        return self.user_type == 'student'

    def is_lecturer(self):
        return self.user_type == 'lecturer'

    def is_admin(self):
        return self.user_type == 'admin'


class Lecturer(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='lecturer_profile')
    staff_id = models.CharField(max_length=20, unique=True, blank=True)
    department = models.CharField(max_length=100, blank=True)
    # Add more lecturer-specific fields as needed

    def __str__(self):
        return self.user.get_full_name()


class Student(models.Model):
    GENDER_CHOICES = (
        ('male', 'Male'),
        ('female', 'Female'),
        ('other', 'Other'),
    )

    STATUS_CHOICES = (
        ('active', 'Active'),
        ('inactive', 'Inactive'),
        ('at-risk', 'At Risk'),
    )

    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='student_profile')
    student_number = models.CharField(max_length=20, unique=True, blank=True)
    date_of_birth = models.DateField(null=True, blank=True)
    gender = models.CharField(max_length=10, choices=GENDER_CHOICES, default='other')
    phone_number = models.CharField(max_length=20, blank=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='active')
    last_active = models.DateTimeField(auto_now=True)
    
    # Self-regulation fields
    expected_hours_per_day = models.PositiveIntegerField(default=8)
    expected_start_date = models.DateField(null=True, blank=True)
    daily_study_time = models.TimeField(default='18:00')  # e.g., 18:00 for 6pm
    topics_of_interest = models.TextField(default='', help_text="Comma-separated topics")
    learning_goals = models.TextField(default='')
    motivation = models.TextField(blank=True)
    enrolled_on = models.DateTimeField(default=timezone.now)
    time_range = models.CharField(max_length=50, blank=True)
    
    # Dashboard-specific fields for student tracking
    weekly_study_target = models.FloatField(default=32.0, help_text="Target study hours per week")
    current_streak_days = models.PositiveIntegerField(default=0)
    longest_streak_days = models.PositiveIntegerField(default=0)
    total_badges_available = models.PositiveIntegerField(default=15)

    def __str__(self):
        return f"{self.user.get_full_name()} ({self.student_number})"

    def get_topics_list(self):
        return [t.strip() for t in self.topics_of_interest.split(",") if t.strip()]

    def save(self, *args, **kwargs):
        if not self.student_number:
            # Example: S + Year + 6-digit random
            self.student_number = f"S{timezone.now().year}{str(uuid.uuid4().int)[:6]}"
        super().save(*args, **kwargs)

    @property
    def average_grade(self):
        """Calculate average grade across all assignments"""
        grades = self.grades.all()
        if grades:
            return sum(grade.score for grade in grades) / len(grades)
        return 0

    @property
    def assignments_completed(self):
        """Count completed assignments"""
        return self.submissions.filter(is_graded=True).count()

    @property
    def total_assignments(self):
        """Count total assignments available to this student"""
        return Assignment.objects.filter(course__students=self).count()

    @property
    def completion_percentage(self):
        """Calculate assignment completion percentage"""
        total = self.total_assignments
        if total > 0:
            return (self.assignments_completed / total) * 100
        return 0

    @property
    def weekly_study_hours(self):
        """Calculate study hours for current week"""
        from django.utils import timezone
        from datetime import timedelta
        
        # Get current week start (Monday)
        today = timezone.now().date()
        start_of_week = today - timedelta(days=today.weekday())
        end_of_week = start_of_week + timedelta(days=6)
        
        # Sum study hours for current week
        weekly_analytics = self.study_sessions.filter(
            date__range=[start_of_week, end_of_week]
        )
        return sum(session.hours_studied for session in weekly_analytics)

    @property
    def weekly_progress_percentage(self):
        """Calculate progress towards weekly study target"""
        current_hours = self.weekly_study_hours
        if self.weekly_study_target > 0:
            return min(100, (current_hours / self.weekly_study_target) * 100)
        return 0

    @property
    def badges_earned_count(self):
        """Count earned badges"""
        return self.badges.count()

    @property
    def performance_grade_letter(self):
        """Get letter grade based on average performance"""
        avg = self.average_grade
        if avg >= 95:
            return "A+"
        elif avg >= 90:
            return "A"
        elif avg >= 87:
            return "A-"
        elif avg >= 83:
            return "B+"
        elif avg >= 80:
            return "B"
        elif avg >= 77:
            return "B-"
        elif avg >= 73:
            return "C+"
        elif avg >= 70:
            return "C"
        elif avg >= 67:
            return "C-"
        elif avg >= 65:
            return "D"
        else:
            return "F"


class Course(models.Model):
    name = models.CharField(max_length=200, default='Unnamed Course')
    code = models.CharField(max_length=20, unique=True, default='COURSE001')
    description = models.TextField(blank=True)
    lecturer = models.ForeignKey(Lecturer, on_delete=models.CASCADE, related_name='courses')
    students = models.ManyToManyField('Student', related_name='courses', blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.code} - {self.name}"

    @property
    def student_count(self):
        return self.students.count()

    @property
    def assignment_count(self):
        return self.assignments.count()

    @property
    def average_grade(self):
        """Calculate average grade for this course"""
        grades = Grade.objects.filter(assignment__course=self)
        if grades:
            return sum(grade.score for grade in grades) / len(grades)
        return 0

    @property
    def active_students(self):
        return self.students.filter(status='active').count()

    @property
    def at_risk_students(self):
        return self.students.filter(status='at-risk').count()


class Assignment(models.Model):
    ASSIGNMENT_TYPE_CHOICES = (
        ('assignment', 'Assignment'),
        ('quiz', 'Quiz'),
        ('exam', 'Exam'),
        ('project', 'Project'),
        ('lab', 'Lab'),
    )

    DIFFICULTY_CHOICES = (
        ('easy', 'Easy'),
        ('medium', 'Medium'),
        ('hard', 'Hard'),
    )

    lecturer = models.ForeignKey('Lecturer', on_delete=models.CASCADE, related_name='assignments')
    course = models.ForeignKey('Course', on_delete=models.CASCADE, related_name='assignments')
    title = models.CharField(max_length=255, default='Untitled Assignment')
    description = models.TextField(default='')
    assignment_type = models.CharField(max_length=20, choices=ASSIGNMENT_TYPE_CHOICES, default='assignment')
    difficulty = models.CharField(max_length=10, choices=DIFFICULTY_CHOICES, default='medium')
    due_date = models.DateTimeField()
    max_attempts = models.PositiveIntegerField(default=1)
    total_points = models.FloatField(default=100)
    estimated_time = models.PositiveIntegerField(default=60, help_text="Estimated time in minutes")
    instructions = models.TextField(blank=True)
    resources = models.TextField(blank=True)
    
    # Settings
    enable_plagiarism_check = models.BooleanField(default=True)
    enable_ai_grading = models.BooleanField(default=False)
    show_results_after_submission = models.BooleanField(default=True)
    allow_late_submission = models.BooleanField(default=False)
    late_penalty = models.PositiveIntegerField(default=10, help_text="Penalty percentage for late submissions")
    
    ai_marking_parameters = models.JSONField(default=dict, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title

    @property
    def submission_count(self):
        return self.submissions.count()

    @property
    def submission_rate(self):
        """Calculate submission rate percentage"""
        total_students = self.course.student_count
        if total_students > 0:
            return (self.submission_count / total_students) * 100
        return 0

    @property
    def completion_rate(self):
        """Calculate completion rate percentage"""
        total_students = self.course.student_count
        completed_submissions = self.submissions.filter(is_graded=True).count()
        if total_students > 0:
            return (completed_submissions / total_students) * 100
        return 0

    @property
    def average_grade(self):
        """Calculate average grade for this assignment"""
        grades = self.grades.all()
        if grades:
            return sum(grade.score for grade in grades) / len(grades)
        return 0


class Question(models.Model):
    QUESTION_TYPE_CHOICES = (
        ('multiple-choice', 'Multiple Choice'),
        ('short-answer', 'Short Answer'),
        ('essay', 'Essay'),
        ('code', 'Code'),
        ('true-false', 'True/False'),
    )

    assignment = models.ForeignKey(Assignment, on_delete=models.CASCADE, related_name='questions')
    question_type = models.CharField(max_length=20, choices=QUESTION_TYPE_CHOICES, default='multiple_choice')
    question_text = models.TextField()
    options = models.JSONField(default=list, blank=True)  # For multiple choice options
    correct_answer = models.TextField(blank=True)
    points = models.FloatField(default=10)
    rubric = models.TextField(blank=True)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['order']

    def __str__(self):
        return f"{self.assignment.title} - Question {self.order}"


class RubricCriteria(models.Model):
    assignment = models.ForeignKey(Assignment, on_delete=models.CASCADE, related_name='rubric_criteria')
    criteria = models.CharField(max_length=200)
    excellent = models.TextField()
    good = models.TextField()
    satisfactory = models.TextField()
    needs_improvement = models.TextField()
    points = models.FloatField()

    def __str__(self):
        return f"{self.assignment.title} - {self.criteria}"


class Submission(models.Model):
    assignment = models.ForeignKey(Assignment, on_delete=models.CASCADE, related_name='submissions')
    student = models.ForeignKey('Student', on_delete=models.CASCADE, related_name='submissions')
    content = models.TextField()
    submitted_at = models.DateTimeField(auto_now_add=True)
    ai_grade = models.FloatField(null=True, blank=True)
    ai_feedback = models.TextField(blank=True)
    is_graded = models.BooleanField(default=False)
    attempt_number = models.PositiveIntegerField(default=1)
    plagiarism_score = models.FloatField(null=True, blank=True)

    class Meta:
        unique_together = ['assignment', 'student', 'attempt_number']

    def __str__(self):
        return f"{self.student} - {self.assignment}"

    @property
    def is_late(self):
        return self.submitted_at > self.assignment.due_date


class Grade(models.Model):
    student = models.ForeignKey('Student', on_delete=models.CASCADE, related_name='grades')
    assignment = models.ForeignKey(Assignment, on_delete=models.CASCADE, related_name='grades')
    submission = models.ForeignKey(Submission, on_delete=models.CASCADE, related_name='grade', null=True, blank=True)
    score = models.FloatField()
    feedback = models.TextField(blank=True)
    awarded_at = models.DateTimeField(auto_now_add=True)
    graded_by = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True)

    class Meta:
        unique_together = ['student', 'assignment']

    def __str__(self):
        return f"{self.student} - {self.assignment} - {self.score}"


class StudentAlert(models.Model):
    PRIORITY_CHOICES = (
        ('low', 'Low'),
        ('medium', 'Medium'),
        ('high', 'High'),
    )

    ISSUE_TYPE_CHOICES = (
        ('low_completion', 'Low Assignment Completion'),
        ('failing_grades', 'Failing Grade Average'),
        ('missing_assignments', 'Missing Assignments'),
        ('declining_performance', 'Declining Performance'),
        ('infrequent_participation', 'Infrequent Participation'),
        ('attendance_issues', 'Attendance Issues'),
    )

    student = models.ForeignKey(Student, on_delete=models.CASCADE, related_name='alerts')
    course = models.ForeignKey(Course, on_delete=models.CASCADE, related_name='student_alerts')
    issue_type = models.CharField(max_length=30, choices=ISSUE_TYPE_CHOICES)
    issue_description = models.TextField()
    priority = models.CharField(max_length=10, choices=PRIORITY_CHOICES, default='medium')
    created_at = models.DateTimeField(auto_now_add=True)
    resolved = models.BooleanField(default=False)
    resolved_at = models.DateTimeField(null=True, blank=True)
    action_taken = models.TextField(blank=True)

    def __str__(self):
        return f"{self.student.user.get_full_name()} - {self.get_issue_type_display()}"


class Notification(models.Model):
    NOTIFICATION_TYPE_CHOICES = (
        ('assignment', 'Assignment'),
        ('student', 'Student'),
        ('system', 'System'),
        ('grade', 'Grade'),
    )

    PRIORITY_CHOICES = (
        ('low', 'Low'),
        ('medium', 'Medium'),
        ('high', 'High'),
    )

    recipient = models.ForeignKey(User, on_delete=models.CASCADE, related_name='notifications')
    notification_type = models.CharField(max_length=20, choices=NOTIFICATION_TYPE_CHOICES)
    title = models.CharField(max_length=200)
    message = models.TextField()
    priority = models.CharField(max_length=10, choices=PRIORITY_CHOICES, default='medium')
    read = models.BooleanField(default=False)
    action_required = models.BooleanField(default=False)
    related_student = models.ForeignKey(Student, on_delete=models.CASCADE, null=True, blank=True)
    related_course = models.ForeignKey(Course, on_delete=models.CASCADE, null=True, blank=True)
    related_assignment = models.ForeignKey(Assignment, on_delete=models.CASCADE, null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.title} - {self.recipient.username}"

    @property
    def timestamp_display(self):
        """Return human-readable timestamp"""
        now = timezone.now()
        diff = now - self.created_at
        
        if diff.days > 0:
            return f"{diff.days} day{'s' if diff.days > 1 else ''} ago"
        elif diff.seconds > 3600:
            hours = diff.seconds // 3600
            return f"{hours} hour{'s' if hours > 1 else ''} ago"
        elif diff.seconds > 60:
            minutes = diff.seconds // 60
            return f"{minutes} minute{'s' if minutes > 1 else ''} ago"
        else:
            return "Just now"


class Badge(models.Model):
    student = models.ForeignKey('Student', on_delete=models.CASCADE, related_name='badges')
    name = models.CharField(max_length=100)
    description = models.TextField()
    awarded_by_ai = models.BooleanField(default=True)
    awarded_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.student} - {self.name}"


class PunctualityRecord(models.Model):
    student = models.ForeignKey('Student', on_delete=models.CASCADE, related_name='punctuality_records')
    date = models.DateField()
    actual_start_time = models.TimeField()
    expected_start_time = models.TimeField()
    deviation_minutes = models.IntegerField()  # +ve = late, -ve = early

    def __str__(self):
        return f"{self.student} - {self.date}"


class Analytics(models.Model):
    student = models.ForeignKey('Student', on_delete=models.CASCADE, related_name='analytics')
    date = models.DateField()
    hours_studied = models.FloatField()
    goals_achieved = models.BooleanField(default=False)
    suggestions = models.TextField(blank=True)  # AI-generated suggestions

    def __str__(self):
        return f"{self.student} - {self.date}"


class Feedback(models.Model):
    student = models.ForeignKey('Student', on_delete=models.CASCADE, related_name='feedbacks')
    content = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    is_ai_generated = models.BooleanField(default=False)

    def __str__(self):
        return f"Feedback for {self.student} - {self.created_at.date()}"


class CourseAnalytics(models.Model):
    """Store aggregated analytics for courses"""
    course = models.OneToOneField(Course, on_delete=models.CASCADE, related_name='analytics')
    submission_rate = models.FloatField(default=0)
    completion_rate = models.FloatField(default=0)
    average_grade = models.FloatField(default=0)
    at_risk_student_count = models.PositiveIntegerField(default=0)
    top_performer_count = models.PositiveIntegerField(default=0)
    last_updated = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Analytics for {self.course.code}"


class StudentStudySession(models.Model):
    """Track individual study sessions for analytics"""
    student = models.ForeignKey(Student, on_delete=models.CASCADE, related_name='study_sessions')
    course = models.ForeignKey(Course, on_delete=models.CASCADE, null=True, blank=True)
    assignment = models.ForeignKey(Assignment, on_delete=models.CASCADE, null=True, blank=True)
    date = models.DateField(default=timezone.now)
    start_time = models.TimeField()
    end_time = models.TimeField()
    hours_studied = models.FloatField()
    topics_covered = models.TextField(blank=True)
    session_type = models.CharField(max_length=50, choices=[
        ('reading', 'Reading'),
        ('practice', 'Practice'),
        ('assignment', 'Assignment Work'),
        ('review', 'Review'),
        ('research', 'Research'),
    ], default='practice')
    notes = models.TextField(blank=True)
    created_at = models.DateTimeField(default=timezone.now)

    class Meta:
        ordering = ['-date', '-start_time']

    def __str__(self):
        return f"{self.student.user.get_full_name()} - {self.date} ({self.hours_studied}h)"


class StudentPerformanceSnapshot(models.Model):
    """Daily/weekly snapshots of student performance for trend analysis"""
    student = models.ForeignKey(Student, on_delete=models.CASCADE, related_name='performance_snapshots')
    date = models.DateField(default=timezone.now)
    week_start = models.DateField()  # Monday of the week
    
    # Performance metrics
    average_grade = models.FloatField(default=0)
    assignments_completed = models.IntegerField(default=0)
    total_assignments = models.IntegerField(default=0)
    completion_percentage = models.FloatField(default=0)
    
    # Study metrics
    hours_studied_today = models.FloatField(default=0)
    hours_studied_week = models.FloatField(default=0)
    target_hours_week = models.FloatField(default=32)
    weekly_progress_percentage = models.FloatField(default=0)
    
    # Engagement metrics
    streak_days = models.IntegerField(default=0)
    badges_earned = models.IntegerField(default=0)
    total_badges_available = models.IntegerField(default=15)
    
    # Course-specific performance
    course_performances = models.JSONField(default=dict, help_text="Course-wise performance data")
    
    class Meta:
        unique_together = ['student', 'date']
        ordering = ['-date']

    def __str__(self):
        return f"{self.student.user.get_full_name()} - {self.date} Performance"


class StudentLearningInsight(models.Model):
    """AI-generated or rule-based learning insights for students"""
    INSIGHT_TYPES = [
        ('achievement', 'Achievement'),
        ('recommendation', 'Recommendation'), 
        ('warning', 'Warning'),
        ('encouragement', 'Encouragement'),
        ('tip', 'Learning Tip'),
    ]
    
    student = models.ForeignKey(Student, on_delete=models.CASCADE, related_name='learning_insights')
    insight_type = models.CharField(max_length=20, choices=INSIGHT_TYPES)
    title = models.CharField(max_length=200)
    message = models.TextField()
    priority = models.CharField(max_length=10, choices=[
        ('low', 'Low'),
        ('medium', 'Medium'),
        ('high', 'High'),
    ], default='medium')
    
    # Context information
    related_course = models.ForeignKey(Course, on_delete=models.CASCADE, null=True, blank=True)
    related_assignment = models.ForeignKey(Assignment, on_delete=models.CASCADE, null=True, blank=True)
    
    # Metadata
    is_read = models.BooleanField(default=False)
    created_at = models.DateTimeField(default=timezone.now)
    expires_at = models.DateTimeField(null=True, blank=True)
    
    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.student.user.get_full_name()} - {self.title}"

    @property
    def is_expired(self):
        if self.expires_at:
            return timezone.now() > self.expires_at
        return False


# Optionally, you can add an AdminProfile if you want to store extra info for admins
