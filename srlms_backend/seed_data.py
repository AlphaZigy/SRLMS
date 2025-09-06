#!/usr/bin/env python
import os
import sys
import django
from datetime import datetime, timedelta, date, time
from django.utils import timezone
import random

# Setup Django environment
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'srlms_backend.settings')
django.setup()

from django.contrib.auth import get_user_model
from srlms_backend.models import (
    Lecturer, Student, Course, Assignment, Submission, Grade, Badge,
    PunctualityRecord, Analytics, Feedback, StudentAlert, Notification, 
    RubricCriteria, Question, CourseAnalytics, StudentStudySession,
    StudentPerformanceSnapshot, StudentLearningInsight
)

User = get_user_model()

def create_seed_data():
    print("🌱 Starting to seed the database...")
    
    # Clear existing data (optional - comment out in production)
    print("🧹 Clearing existing data...")
    
    # Clear in reverse order of dependencies
    StudentLearningInsight.objects.all().delete()
    StudentPerformanceSnapshot.objects.all().delete()
    StudentStudySession.objects.all().delete()
    CourseAnalytics.objects.all().delete()
    Notification.objects.all().delete()
    StudentAlert.objects.all().delete()
    Grade.objects.all().delete()
    Submission.objects.all().delete()
    Assignment.objects.all().delete()
    Course.objects.all().delete()
    Student.objects.all().delete()
    Lecturer.objects.all().delete()
    User.objects.filter(username__in=['lecturer1', 'student1', 'student2', 'student3', 'student4', 'student5']).delete()
    
    # Create lecturer user
    print("👨‍🏫 Creating lecturer...")
    lecturer_user = User.objects.create_user(
        username='lecturer1',
        email='lecturer@university.edu',
        password='password123',
        first_name='Dr. John',
        last_name='Smith',
        user_type='lecturer'
    )
    
    lecturer = Lecturer.objects.create(
        user=lecturer_user,
        staff_id='L001',
        department='Computer Science'
    )
    
    # Create student users
    print("👨‍🎓 Creating students...")
    students_data = [
        {'username': 'student1', 'first_name': 'John', 'last_name': 'Doe', 'email': 'john.doe@student.edu'},
        {'username': 'student2', 'first_name': 'Jane', 'last_name': 'Smith', 'email': 'jane.smith@student.edu'},
        {'username': 'student3', 'first_name': 'Mike', 'last_name': 'Johnson', 'email': 'mike.johnson@student.edu'},
        {'username': 'student4', 'first_name': 'Sarah', 'last_name': 'Wilson', 'email': 'sarah.wilson@student.edu'},
        {'username': 'student5', 'first_name': 'Alex', 'last_name': 'Brown', 'email': 'alex.brown@student.edu'},
    ]
    
    students = []
    for student_data in students_data:
        user = User.objects.create_user(
            username=student_data['username'],
            email=student_data['email'],
            password='password123',
            first_name=student_data['first_name'],
            last_name=student_data['last_name'],
            user_type='student'
        )
        
        student = Student.objects.create(
            user=user,
            date_of_birth=date(2000, 1, 1),
            gender='male' if student_data['first_name'] in ['John', 'Mike', 'Alex'] else 'female',
            phone_number=f'+123456789{len(students)}',
            expected_hours_per_day=8,
            expected_start_date=date.today() - timedelta(days=30),
            daily_study_time=time(18, 0),
            topics_of_interest='Programming, Data Structures, Algorithms, Web Development',
            learning_goals='Master computer science fundamentals and build practical skills',
            weekly_study_target=32.0,
            current_streak_days=random.randint(5, 20),
            longest_streak_days=random.randint(15, 50),
            total_badges_available=15
        )
        students.append(student)
    
    # Create courses
    print("📚 Creating courses...")
    courses_data = [
        {'name': 'Data Structures', 'code': 'CS201', 'description': 'Introduction to fundamental data structures'},
        {'name': 'Algorithms', 'code': 'CS301', 'description': 'Algorithm design and analysis'},
        {'name': 'Database Systems', 'code': 'CS401', 'description': 'Database design and management'},
    ]
    
    courses = []
    for course_data in courses_data:
        course = Course.objects.create(
            name=course_data['name'],
            code=course_data['code'],
            description=course_data['description'],
            lecturer=lecturer
        )
        # Enroll all students in all courses
        course.students.set(students)
        courses.append(course)
    
    # Create assignments for each course
    print("📝 Creating assignments...")
    assignments_data = [
        # CS201 - Data Structures
        {'title': 'Binary Search Tree', 'course': 0, 'type': 'assignment', 'difficulty': 'medium'},
        {'title': 'Linked Lists Implementation', 'course': 0, 'type': 'lab', 'difficulty': 'easy'},
        {'title': 'Tree Traversal', 'course': 0, 'type': 'assignment', 'difficulty': 'medium'},
        {'title': 'Hash Table Design', 'course': 0, 'type': 'project', 'difficulty': 'hard'},
        {'title': 'Stack and Queue Quiz', 'course': 0, 'type': 'quiz', 'difficulty': 'easy'},
        {'title': 'Graph Algorithms', 'course': 0, 'type': 'assignment', 'difficulty': 'hard'},
        {'title': 'Heap Operations', 'course': 0, 'type': 'lab', 'difficulty': 'medium'},
        {'title': 'Data Structure Performance', 'course': 0, 'type': 'exam', 'difficulty': 'hard'},
        
        # CS301 - Algorithms
        {'title': 'Sorting Algorithms', 'course': 1, 'type': 'assignment', 'difficulty': 'medium'},
        {'title': 'Algorithm Analysis', 'course': 1, 'type': 'assignment', 'difficulty': 'hard'},
        {'title': 'Dynamic Programming', 'course': 1, 'type': 'project', 'difficulty': 'hard'},
        {'title': 'Greedy Algorithms Quiz', 'course': 1, 'type': 'quiz', 'difficulty': 'medium'},
        {'title': 'Graph Search Algorithms', 'course': 1, 'type': 'lab', 'difficulty': 'medium'},
        {'title': 'Divide and Conquer', 'course': 1, 'type': 'assignment', 'difficulty': 'medium'},
        
        # CS401 - Database Systems
        {'title': 'Database Design', 'course': 2, 'type': 'project', 'difficulty': 'medium'},
        {'title': 'SQL Queries', 'course': 2, 'type': 'assignment', 'difficulty': 'easy'},
        {'title': 'Database Project', 'course': 2, 'type': 'project', 'difficulty': 'hard'},
        {'title': 'Normalization Quiz', 'course': 2, 'type': 'quiz', 'difficulty': 'medium'},
        {'title': 'Indexing and Performance', 'course': 2, 'type': 'lab', 'difficulty': 'medium'},
        {'title': 'Transaction Management', 'course': 2, 'type': 'assignment', 'difficulty': 'hard'},
        {'title': 'NoSQL Databases', 'course': 2, 'type': 'assignment', 'difficulty': 'medium'},
    ]
    
    assignments = []
    for assign_data in assignments_data:
        assignment = Assignment.objects.create(
            title=assign_data['title'],
            description=f"Complete the {assign_data['title']} according to the specifications.",
            course=courses[assign_data['course']],
            lecturer=lecturer,
            assignment_type=assign_data['type'],
            difficulty=assign_data['difficulty'],
            estimated_time=random.randint(60, 300),  # 1-5 hours
            total_points=100,
            due_date=timezone.now() + timedelta(days=random.randint(1, 30)),
            instructions=f"Follow the guidelines for {assign_data['title']}.",
            resources="Course materials and reference books"
        )
        assignments.append(assignment)
    
    # Create submissions and grades
    print("📤 Creating submissions and grades...")
    for assignment in assignments:
        # Randomly select 60-90% of students to submit
        submitting_students = random.sample(students, k=random.randint(3, 5))
        
        for student in submitting_students:
            # Create submission
            submission = Submission.objects.create(
                assignment=assignment,
                student=student,
                content=f"This is {student.user.first_name}'s submission for {assignment.title}.",
                is_graded=random.choice([True, True, True, False])  # 75% graded
            )
            
            # Create grade if submission is graded
            if submission.is_graded:
                score = random.randint(60, 100)
                Grade.objects.create(
                    student=student,
                    assignment=assignment,
                    submission=submission,
                    score=score,
                    feedback=f"Good work on {assignment.title}. Score: {score}/100",
                    graded_by=lecturer.user
                )
    
    # Create badges for students
    print("🏆 Creating badges...")
    badge_names = [
        'First Assignment', 'Perfect Score', 'Streak Master', 'Quick Learner',
        'Consistent Performer', 'Team Player', 'Creative Thinker', 'Problem Solver',
        'Early Bird', 'Night Owl', 'Code Warrior', 'Algorithm Master',
        'Database Expert', 'Project Champion', 'Quiz Champion'
    ]
    
    # Award random badges to students
    for student in students:
        awarded_badge_names = random.sample(badge_names, k=random.randint(5, 12))
        for badge_name in awarded_badge_names:
            Badge.objects.create(
                student=student,
                name=badge_name,
                description=f"Earned for demonstrating {badge_name.lower()} skills",
                awarded_by_ai=random.choice([True, False])
            )
    
    # Create study sessions for students
    print("📖 Creating study sessions...")
    for student in students:
        # Create study sessions for the past 30 days
        for i in range(30):
            session_date = date.today() - timedelta(days=i)
            # 80% chance of having a study session each day
            if random.random() < 0.8:
                course = random.choice(courses)
                assignment = random.choice([a for a in assignments if a.course == course])
                
                start_hour = random.randint(8, 20)
                duration = random.uniform(1.0, 6.0)  # 1-6 hours
                
                StudentStudySession.objects.create(
                    student=student,
                    course=course,
                    assignment=assignment if random.random() < 0.7 else None,
                    date=session_date,
                    start_time=time(start_hour, 0),
                    end_time=time(min(23, start_hour + int(duration)), random.randint(0, 59)),
                    hours_studied=duration,
                    topics_covered=f"Studying {course.name} concepts",
                    session_type=random.choice(['reading', 'practice', 'assignment', 'review']),
                    notes=f"Productive {duration:.1f} hour session on {course.name}"
                )
    
    # Create performance snapshots
    print("📊 Creating performance snapshots...")
    for student in students:
        for i in range(30):  # Last 30 days
            snapshot_date = date.today() - timedelta(days=i)
            week_start = snapshot_date - timedelta(days=snapshot_date.weekday())
            
            # Calculate metrics for this date
            avg_grade = random.uniform(70, 95)
            completed = random.randint(8, 15)
            total = 15
            
            StudentPerformanceSnapshot.objects.create(
                student=student,
                date=snapshot_date,
                week_start=week_start,
                average_grade=avg_grade,
                assignments_completed=completed,
                total_assignments=total,
                completion_percentage=(completed / total) * 100,
                hours_studied_today=random.uniform(2, 8),
                hours_studied_week=random.uniform(20, 35),
                target_hours_week=32.0,
                weekly_progress_percentage=random.uniform(60, 110),
                streak_days=student.current_streak_days,
                badges_earned=student.badges.count(),
                total_badges_available=15,
                course_performances={
                    course.code: {
                        'average_grade': random.uniform(70, 95),
                        'assignments_completed': random.randint(2, 5),
                        'total_assignments': random.randint(5, 8)
                    } for course in courses
                }
            )
    
    # Create learning insights
    print("💡 Creating learning insights...")
    insight_templates = [
        {
            'type': 'achievement',
            'title': 'Great progress this week!',
            'message': "You've completed 80% of your assignments and maintained consistent study habits.",
            'priority': 'medium'
        },
        {
            'type': 'recommendation',
            'title': 'Smart Recommendation',
            'message': "Focus on Data Structures topics - your performance in this area can be improved with 2-3 more hours of practice.",
            'priority': 'high'
        },
        {
            'type': 'encouragement',
            'title': 'Keep up the great work!',
            'message': "Your learning streak of 12 days shows excellent consistency. Keep going!",
            'priority': 'low'
        },
        {
            'type': 'tip',
            'title': 'Study Tip',
            'message': "Try the Pomodoro Technique: 25 minutes of focused study followed by a 5-minute break.",
            'priority': 'medium'
        },
        {
            'type': 'warning',
            'title': 'Assignment Due Soon',
            'message': "You have 3 assignments due in the next 5 days. Plan your time accordingly.",
            'priority': 'high'
        }
    ]
    
    for student in students:
        for template in random.sample(insight_templates, k=random.randint(2, 4)):
            StudentLearningInsight.objects.create(
                student=student,
                insight_type=template['type'],
                title=template['title'],
                message=template['message'],
                priority=template['priority'],
                related_course=random.choice(courses) if random.random() < 0.6 else None,
                is_read=random.choice([True, False]),
                created_at=timezone.now() - timedelta(days=random.randint(0, 7))
            )
    
    # Create student alerts for lecturer dashboard
    print("🚨 Creating student alerts...")
    alert_data = [
        {'student': 4, 'issue': 'Low assignment completion (40%)', 'priority': 'high', 'course': 0, 'type': 'low_completion'},
        {'student': 1, 'issue': 'Failing grade average (58%)', 'priority': 'high', 'course': 1, 'type': 'failing_grades'},
        {'student': 2, 'issue': 'Missing 3 assignments', 'priority': 'medium', 'course': 2, 'type': 'missing_assignments'},
        {'student': 3, 'issue': 'Declined performance trend', 'priority': 'medium', 'course': 0, 'type': 'declining_performance'},
    ]
    
    for alert in alert_data:
        StudentAlert.objects.create(
            student=students[alert['student']],
            course=courses[alert['course']],
            issue_type=alert['type'],
            issue_description=alert['issue'],
            priority=alert['priority'],
            resolved=False
        )
    
    # Create notifications
    print("🔔 Creating notifications...")
    for student in students:
        for i in range(random.randint(2, 5)):
            Notification.objects.create(
                recipient=student.user,
                notification_type='assignment',
                title=f"New assignment posted in {random.choice(courses).name}",
                message=f"A new assignment has been posted. Please check the course page for details.",
                read=random.choice([True, False])
            )
    
    # Create course analytics
    print("📈 Creating course analytics...")
    for course in courses:
        total_students = course.students.count()
        total_assignments = course.assignments.count()
        total_submissions = sum(a.submissions.count() for a in course.assignments.all())
        graded_submissions = sum(a.submissions.filter(is_graded=True).count() for a in course.assignments.all())
        
        CourseAnalytics.objects.create(
            course=course,
            submission_rate=(total_submissions / (total_students * total_assignments)) * 100 if total_assignments > 0 else 0,
            completion_rate=(graded_submissions / total_submissions) * 100 if total_submissions > 0 else 0,
            average_grade=random.uniform(75, 88),
            at_risk_student_count=random.randint(1, 3),
            top_performer_count=random.randint(2, 4)
        )
    
    print("✅ Database seeding completed successfully!")
    print(f"Created:")
    print(f"  - 1 lecturer")
    print(f"  - {len(students)} students")
    print(f"  - {len(courses)} courses")
    print(f"  - {len(assignments)} assignments")
    print(f"  - Multiple badges for each student")
    print(f"  - Study sessions, performance snapshots, learning insights")
    print(f"  - Student alerts, notifications, and analytics")
    
    print("\n🔐 Login credentials:")
    print("Lecturer: username='lecturer1', password='password123'")
    print("Students: username='student1-5', password='password123'")

if __name__ == '__main__':
    create_seed_data()
