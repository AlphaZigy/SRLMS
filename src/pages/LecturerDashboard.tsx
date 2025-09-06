import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import type { RootState, AppDispatch } from "../redux/store";
import { 
  fetchLecturerDashboardData,
  clearError,
  type StudentNeedingAttention 
} from "../redux/lecturerDashboardSlice";
import Header from "../components/Header";
import { Container, Card, Row, Col, ProgressBar, Badge, Alert, Button, Modal, Table, Spinner } from "react-bootstrap";
import { CourseChart } from "../components/charts/CourseChart";
import PanctuationChart from "../components/charts/PanctuationChart";
import { PerfomanceChart } from "../components/charts/PerfomanceChart";
import { RadarChart } from "../components/charts/RadarChart";

const LecturerDashboard: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { 
    coursesTeaching, 
    recentSubmissions, 
    studentsNeedingAttention, 
    pendingGrading, 
    analytics, 
    loading, 
    error 
  } = useSelector((state: RootState) => state.lecturerDashboard);

  const [showStudentModal, setShowStudentModal] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<StudentNeedingAttention | null>(null);

  useEffect(() => {
    dispatch(fetchLecturerDashboardData());
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      // Auto-clear error after 5 seconds
      const timer = setTimeout(() => {
        dispatch(clearError());
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [error, dispatch]);

  // Add custom styles for hover effects
  const cardHoverStyle = {
    transition: 'all 0.3s ease',
    cursor: 'pointer',
    transform: 'translateY(0)',
  };

  const cardHoverEffectStyle = {
    transform: 'translateY(-5px)',
    boxShadow: '0 8px 25px rgba(0,0,0,0.15)',
  };

  const getPriorityBadge = (priority: string) => {
    const colors = {
      high: "danger",
      medium: "warning",
      low: "success"
    };
    return <Badge bg={colors[priority as keyof typeof colors]}>{priority.toUpperCase()}</Badge>;
  };

  const handleStudentClick = (student: StudentNeedingAttention) => {
    setSelectedStudent(student);
    setShowStudentModal(true);
  };

  if (loading) {
    return (
      <>
        <Header />
        <Container className="d-flex justify-content-center align-items-center" style={{ minHeight: "50vh" }}>
          <Spinner animation="border" variant="primary" />
        </Container>
      </>
    );
  }

  return (
    <>
      <Header />
      <Container className="page-container">
        {error && (
          <Alert variant="danger" dismissible onClose={() => dispatch(clearError())}>
            {error}
          </Alert>
        )}
        
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="mb-0">
            <i className="fas fa-chalkboard-teacher me-2 text-primary"></i>
            Lecturer Dashboard
          </h2>
          <div className="text-muted">
            <i className="fas fa-calendar me-1"></i>
            {new Date().toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </div>
        </div>

        {/* Teaching Summary Section */}
        <Row className="mb-4">
          <Col md={3}>
            <Card 
              className="h-100 border-primary shadow-sm"
              style={cardHoverStyle}
              onMouseEnter={(e) => Object.assign(e.currentTarget.style, cardHoverEffectStyle)}
              onMouseLeave={(e) => Object.assign(e.currentTarget.style, cardHoverStyle)}
            >
              <Card.Body className="text-center">
                <div className="mb-3">
                  <i className="fas fa-book text-primary" style={{ fontSize: '2.5rem' }}></i>
                </div>
                <Card.Title className="text-primary">
                  Courses Teaching
                </Card.Title>
                <h3 className="text-primary mb-3">{coursesTeaching.length}</h3>
                <small className="text-muted">
                  Total Students: {analytics?.totalStudents || 0}
                </small>
              </Card.Body>
            </Card>
          </Col>
          <Col md={3}>
            <Card 
              className="h-100 border-warning shadow-sm"
              style={cardHoverStyle}
              onMouseEnter={(e) => Object.assign(e.currentTarget.style, cardHoverEffectStyle)}
              onMouseLeave={(e) => Object.assign(e.currentTarget.style, cardHoverStyle)}
            >
              <Card.Body className="text-center">
                <div className="mb-3">
                  <i className="fas fa-clipboard-check text-warning" style={{ fontSize: '2.5rem' }}></i>
                </div>
                <Card.Title className="text-warning">
                  Pending Grading
                </Card.Title>
                <h3 className="text-warning mb-3">{analytics?.pendingGradingCount || 0}</h3>
                <small className="text-muted">
                  Across {pendingGrading.length} assignments
                </small>
              </Card.Body>
            </Card>
          </Col>
          <Col md={3}>
            <Card 
              className="h-100 border-danger shadow-sm"
              style={cardHoverStyle}
              onMouseEnter={(e) => Object.assign(e.currentTarget.style, cardHoverEffectStyle)}
              onMouseLeave={(e) => Object.assign(e.currentTarget.style, cardHoverStyle)}
            >
              <Card.Body className="text-center">
                <div className="mb-3">
                  <i className="fas fa-exclamation-triangle text-danger" style={{ fontSize: '2.5rem' }}></i>
                </div>
                <Card.Title className="text-danger">
                  Students Need Attention
                </Card.Title>
                <h3 className="text-danger mb-3">{studentsNeedingAttention.length}</h3>
                <small className="text-muted">
                  Require immediate intervention
                </small>
              </Card.Body>
            </Card>
          </Col>
          <Col md={3}>
            <Card 
              className="h-100 border-success shadow-sm"
              style={cardHoverStyle}
              onMouseEnter={(e) => Object.assign(e.currentTarget.style, cardHoverEffectStyle)}
              onMouseLeave={(e) => Object.assign(e.currentTarget.style, cardHoverStyle)}
            >
              <Card.Body className="text-center">
                <div className="mb-3">
                  <i className="fas fa-chart-line text-success" style={{ fontSize: '2.5rem' }}></i>
                </div>
                <Card.Title className="text-success">
                  Average Grade
                </Card.Title>
                <h3 className="text-success mb-3">
                  {analytics?.averageGrade || 0}%
                </h3>
                <small className="text-muted">
                  Across all courses
                </small>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Quick Actions */}
        <Row className="mb-4">
          <Col>
            <Card className="shadow-sm">
              <Card.Body>
                <Card.Title className="mb-3">
                  <i className="fas fa-bolt me-2 text-primary"></i>
                  Quick Actions
                </Card.Title>
                <div className="d-flex gap-3 flex-wrap">
                  <Badge 
                    bg="primary" 
                    className="p-3"
                    style={{ cursor: 'pointer', fontSize: '0.9rem' }}
                    onClick={() => navigate('/lecturer/assignments/create')}
                  >
                    <i className="fas fa-plus me-2"></i>
                    Create Assignment
                  </Badge>
                  <Badge 
                    bg="success" 
                    className="p-3"
                    style={{ cursor: 'pointer', fontSize: '0.9rem' }}
                    onClick={() => navigate('/lecturer/grading')}
                  >
                    <i className="fas fa-check me-2"></i>
                    Grade Submissions
                  </Badge>
                  <Badge 
                    bg="warning" 
                    className="p-3"
                    style={{ cursor: 'pointer', fontSize: '0.9rem' }}
                    onClick={() => navigate('/lecturer/students')}
                  >
                    <i className="fas fa-users me-2"></i>
                    View Students
                  </Badge>
                  <Badge 
                    bg="info" 
                    className="p-3"
                    style={{ cursor: 'pointer', fontSize: '0.9rem' }}
                    onClick={() => navigate('/lecturer/analytics')}
                  >
                    <i className="fas fa-chart-bar me-2"></i>
                    Course Analytics
                  </Badge>
                  <Badge 
                    bg="dark" 
                    className="p-3"
                    style={{ cursor: 'pointer', fontSize: '0.9rem' }}
                    onClick={() => navigate('/lecturer/notifications')}
                  >
                    <i className="fas fa-bell me-2"></i>
                    Send Notifications
                  </Badge>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Students Needing Attention */}
        <Row className="mb-4">
          <Col>
            <Card className="border-danger">
              <Card.Header className="bg-danger text-white">
                <i className="fas fa-exclamation-circle me-2"></i>
                <strong>Students Requiring Attention</strong>
              </Card.Header>
              <Card.Body>
                <Row>
                  {studentsNeedingAttention.map((student, index) => (
                    <Col md={6} key={index} className="mb-3">
                      <Card 
                        className="border-warning shadow-sm"
                        style={{ cursor: "pointer" }}
                        onClick={() => handleStudentClick(student)}
                      >
                        <Card.Body>
                          <div className="d-flex justify-content-between mb-2">
                            <h6 className="mb-0">{student.name}</h6>
                            {getPriorityBadge(student.priority)}
                          </div>
                          <div className="text-muted small mb-1">
                            <strong>{student.course}</strong>
                          </div>
                          <div className="text-muted small mb-2">
                            {student.issue}
                          </div>
                          <div className="text-muted small">
                            Last active: {student.lastActive}
                          </div>
                        </Card.Body>
                      </Card>
                    </Col>
                  ))}
                </Row>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Recent Activity and Pending Grading */}
        <Row className="mb-4">
          <Col md={8}>
            <Card className="shadow-sm">
              <Card.Header>
                <i className="fas fa-clock me-2"></i>
                <strong>Recent Submissions</strong>
              </Card.Header>
              <Card.Body>
                <Table responsive striped hover>
                  <thead>
                    <tr>
                      <th>Student</th>
                      <th>Assignment</th>
                      <th>Course</th>
                      <th>Submitted</th>
                      <th>Grade</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentSubmissions.map((submission, index) => (
                      <tr key={index}>
                        <td>{submission.student}</td>
                        <td>{submission.assignment}</td>
                        <td><Badge bg="info">{submission.courseCode}</Badge></td>
                        <td>{submission.submitted}</td>
                        <td>
                          {submission.grade !== null ? (
                            <Badge bg={submission.grade >= 80 ? "success" : submission.grade >= 70 ? "warning" : "danger"}>
                              {submission.grade}%
                            </Badge>
                          ) : (
                            <Badge bg="secondary">Pending</Badge>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="shadow-sm">
              <Card.Header>
                <i className="fas fa-hourglass-half me-2"></i>
                <strong>Pending Grading</strong>
              </Card.Header>
              <Card.Body>
                {pendingGrading.map((item, index) => (
                  <div key={index} className="mb-3 p-3 border rounded">
                    <div className="d-flex justify-content-between mb-1">
                      <strong>{item.assignment}</strong>
                      <Badge bg="warning">{item.submissions}</Badge>
                    </div>
                    <div className="text-muted small mb-1">{item.courseCode}</div>
                    <div className="text-muted small">Due: {item.deadline}</div>
                  </div>
                ))}
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Analytics Charts */}
        <div className="mb-4">
          <h4 className="mb-3">
            <i className="fas fa-chart-bar me-2 text-primary"></i>
            Course Analytics
          </h4>
          <Row xs={1} md={2} xl={4} className="g-4">
            <Col>
              <Card 
                className="h-100 shadow-sm"
                style={cardHoverStyle}
                onMouseEnter={(e) => Object.assign(e.currentTarget.style, cardHoverEffectStyle)}
                onMouseLeave={(e) => Object.assign(e.currentTarget.style, cardHoverStyle)}
              >
                <Card.Body>
                  <Card.Title className="text-primary">
                    <i className="fas fa-chart-line me-2"></i>
                    Student Progress
                  </Card.Title>
                  <div style={{ height: "200px" }}>
                    <CourseChart />
                  </div>
                  <div className="mt-3 p-2 bg-light rounded">
                    <small className="text-muted">
                      <strong>Shows:</strong> Overall student progress trends across all courses and assignments.
                    </small>
                  </div>
                </Card.Body>
              </Card>
            </Col>
            <Col>
              <Card 
                className="h-100 shadow-sm"
                style={cardHoverStyle}
                onMouseEnter={(e) => Object.assign(e.currentTarget.style, cardHoverEffectStyle)}
                onMouseLeave={(e) => Object.assign(e.currentTarget.style, cardHoverStyle)}
              >
                <Card.Body>
                  <Card.Title className="text-success">
                    <i className="fas fa-spider me-2"></i>
                    Course Performance
                  </Card.Title>
                  <div style={{ height: "200px" }}>
                    <RadarChart />
                  </div>
                  <div className="mt-3 p-2 bg-light rounded">
                    <small className="text-muted">
                      <strong>Shows:</strong> Comparative performance across different courses and skill areas.
                    </small>
                  </div>
                </Card.Body>
              </Card>
            </Col>
            <Col>
              <Card 
                className="h-100 shadow-sm"
                style={cardHoverStyle}
                onMouseEnter={(e) => Object.assign(e.currentTarget.style, cardHoverEffectStyle)}
                onMouseLeave={(e) => Object.assign(e.currentTarget.style, cardHoverStyle)}
              >
                <Card.Body>
                  <Card.Title className="text-warning">
                    <i className="fas fa-bullseye me-2"></i>
                    Grade Distribution
                  </Card.Title>
                  <div style={{ height: "200px" }}>
                    <PanctuationChart />
                  </div>
                  <div className="mt-3 p-2 bg-light rounded">
                    <small className="text-muted">
                      <strong>Shows:</strong> Distribution of grades across all assignments and courses.
                    </small>
                  </div>
                </Card.Body>
              </Card>
            </Col>
            <Col>
              <Card 
                className="h-100 shadow-sm"
                style={cardHoverStyle}
                onMouseEnter={(e) => Object.assign(e.currentTarget.style, cardHoverEffectStyle)}
                onMouseLeave={(e) => Object.assign(e.currentTarget.style, cardHoverStyle)}
              >
                <Card.Body>
                  <Card.Title className="text-info">
                    <i className="fas fa-chart-pie me-2"></i>
                    Submission Rates
                  </Card.Title>
                  <div style={{ height: "200px" }}>
                    <PerfomanceChart />
                  </div>
                  <div className="mt-3 p-2 bg-light rounded">
                    <small className="text-muted">
                      <strong>Shows:</strong> Assignment submission rates and completion statistics.
                    </small>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </div>

        {/* Course Overview */}
        <Row className="mb-4">
          <Col>
            <Card className="shadow-sm">
              <Card.Header>
                <i className="fas fa-graduation-cap me-2"></i>
                <strong>Course Overview</strong>
              </Card.Header>
              <Card.Body>
                <Row>
                  {coursesTeaching.map((course, index) => (
                    <Col md={4} key={index} className="mb-3">
                      <Card className="border-primary">
                        <Card.Body>
                          <div className="d-flex justify-content-between mb-2">
                            <h5 className="mb-0">{course.code}</h5>
                            <Badge bg="primary">{course.students} students</Badge>
                          </div>
                          <h6 className="text-muted mb-3">{course.name}</h6>
                          <div className="mb-2">
                            <div className="d-flex justify-content-between">
                              <span>Average Grade:</span>
                              <span className="text-success">{course.avgGrade}%</span>
                            </div>
                            <ProgressBar variant="success" now={course.avgGrade} className="mt-1" />
                          </div>
                          <div className="text-muted small">
                            {course.assignments} assignments created
                          </div>
                        </Card.Body>
                      </Card>
                    </Col>
                  ))}
                </Row>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Student Detail Modal */}
        <Modal show={showStudentModal} onHide={() => setShowStudentModal(false)} size="lg">
          <Modal.Header closeButton>
            <Modal.Title>Student Details</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {selectedStudent && (
              <>
                <h5>{selectedStudent.name}</h5>
                <p><strong>Course:</strong> {selectedStudent.course}</p>
                <p><strong>Issue:</strong> {selectedStudent.issue}</p>
                <p><strong>Priority:</strong> {getPriorityBadge(selectedStudent.priority)}</p>
                <p><strong>Last Active:</strong> {selectedStudent.lastActive}</p>
                
                <Alert variant="info">
                  <h6>Recommended Actions:</h6>
                  <ul className="mb-0">
                    <li>Send personalized email with support resources</li>
                    <li>Schedule one-on-one meeting during office hours</li>
                    <li>Provide additional practice materials</li>
                    <li>Connect with academic advisor if needed</li>
                  </ul>
                </Alert>
              </>
            )}
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowStudentModal(false)}>
              Close
            </Button>
            <Button variant="primary">
              Send Email
            </Button>
            <Button variant="success">
              Schedule Meeting
            </Button>
          </Modal.Footer>
        </Modal>
      </Container>
    </>
  );
};

export default LecturerDashboard;