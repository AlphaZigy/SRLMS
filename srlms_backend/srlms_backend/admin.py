from django.contrib import admin
from .models import (
    User, Student, Lecturer, Course, Assignment, Submission, Grade,
    Badge, PunctualityRecord, Analytics, Feedback
)

@admin.register(User)
class UserAdmin(admin.ModelAdmin):
    list_display = ("username", "email", "user_type", "is_active", "is_staff")
    search_fields = ("username", "email", "user_type")

@admin.register(Student)
class StudentAdmin(admin.ModelAdmin):
    list_display = ("student_number", "user", "gender", "date_of_birth")
    search_fields = ("student_number", "user__username", "user__email")

@admin.register(Lecturer)
class LecturerAdmin(admin.ModelAdmin):
    list_display = ("staff_id", "user", "department")
    search_fields = ("staff_id", "user__username", "user__email", "department")

@admin.register(Course)
class CourseAdmin(admin.ModelAdmin):
    list_display = ("code", "name", "lecturer", "created_at")
    search_fields = ("code", "name", "lecturer__user__username")

@admin.register(Assignment)
class AssignmentAdmin(admin.ModelAdmin):
    list_display = ("title", "lecturer", "course", "due_date", "created_at")
    search_fields = ("title", "lecturer__user__username", "course__name")

@admin.register(Submission)
class SubmissionAdmin(admin.ModelAdmin):
    list_display = ("assignment", "student", "submitted_at", "ai_grade", "is_graded")
    search_fields = ("assignment__title", "student__user__username")

@admin.register(Grade)
class GradeAdmin(admin.ModelAdmin):
    list_display = ("student", "assignment", "score", "awarded_at")
    search_fields = ("student__user__username", "assignment__title")

@admin.register(Badge)
class BadgeAdmin(admin.ModelAdmin):
    list_display = ("student", "name", "awarded_by_ai", "awarded_at")
    search_fields = ("student__user__username", "name")

@admin.register(PunctualityRecord)
class PunctualityRecordAdmin(admin.ModelAdmin):
    list_display = ("student", "date", "actual_start_time", "expected_start_time", "deviation_minutes")
    search_fields = ("student__user__username",)

@admin.register(Analytics)
class AnalyticsAdmin(admin.ModelAdmin):
    list_display = ("student", "date", "hours_studied", "goals_achieved")
    search_fields = ("student__user__username",)

@admin.register(Feedback)
class FeedbackAdmin(admin.ModelAdmin):
    list_display = ("student", "created_at", "is_ai_generated")
    search_fields = ("student__user__username", "content")