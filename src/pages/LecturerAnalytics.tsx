import React, { useState } from 'react';
import { Container, Card, Row, Col, Table, Badge, Button, Form, Alert } from 'react-bootstrap';
import Header from '../components/Header';
import { CourseChart } from '../components/charts/CourseChart';
import PanctuationChart from '../components/charts/PanctuationChart';
import { PerfomanceChart } from '../components/charts/PerfomanceChart';
import { RadarChart } from '../components/charts/RadarChart';

interface CourseAnalytics {
  courseCode: string;
  courseName: string;
  totalStudents: number;
  activeStudents: number;
  averageGrade: number;
  assignmentsCreated: number;
  submissionRate: number;
  completionRate: number;
  atRiskStudents: number;
  topPerformers: number;
}

interface StudentPerformance {
  name: string;
  studentId: string;
  averageGrade: number;
  assignmentsCompleted: number;
  totalAssignments: number;
  trend: 'improving' | 'declining' | 'stable';
  lastActive: string;
}

const LecturerAnalytics: React.FC = () => {
  const [selectedCourse, setSelectedCourse] = useState('CS201');
  const [timeRange, setTimeRange] = useState('semester');

  const courses: CourseAnalytics[] = [
    {
      courseCode: 'CS201',
      courseName: 'Data Structures',
      totalStudents: 45,
      activeStudents: 42,
      averageGrade: 82.5,
      assignmentsCreated: 8,
      submissionRate: 89.2,
      completionRate: 85.7,
      atRiskStudents: 3,
      topPerformers: 12
    },
    {
      courseCode: 'CS301',
      courseName: 'Algorithms',
      totalStudents: 38,
      activeStudents: 35,
      averageGrade: 78.3,
      assignmentsCreated: 6,
      submissionRate: 91.5,
      completionRate: 82.4,
      atRiskStudents: 5,
      topPerformers: 8
    },
    {
      courseCode: 'CS401',
      courseName: 'Database Systems',
      totalStudents: 52,
      activeStudents: 48,
      averageGrade: 85.1,
      assignmentsCreated: 7,
      submissionRate: 87.8,
      completionRate: 88.3,
      atRiskStudents: 4,
      topPerformers: 15
    }
  ];

  const topPerformingStudents: StudentPerformance[] = [
    { name: 'Jane Smith', studentId: 'STU002', averageGrade: 95.2, assignmentsCompleted: 8, totalAssignments: 8, trend: 'improving', lastActive: '2 hours ago' },
    { name: 'John Doe', studentId: 'STU001', averageGrade: 92.8, assignmentsCompleted: 8, totalAssignments: 8, trend: 'stable', lastActive: '1 day ago' },
    { name: 'Sarah Wilson', studentId: 'STU006', averageGrade: 91.5, assignmentsCompleted: 7, totalAssignments: 8, trend: 'improving', lastActive: '3 hours ago' },
    { name: 'Mike Johnson', studentId: 'STU007', averageGrade: 89.2, assignmentsCompleted: 8, totalAssignments: 8, trend: 'stable', lastActive: '1 hour ago' },
    { name: 'Lisa Garcia', studentId: 'STU008', averageGrade: 87.6, assignmentsCompleted: 7, totalAssignments: 8, trend: 'declining', lastActive: '5 hours ago' }
  ];

  const strugglingStudents: StudentPerformance[] = [
    { name: 'Alex Brown', studentId: 'STU003', averageGrade: 58.2, assignmentsCompleted: 4, totalAssignments: 8, trend: 'declining', lastActive: '3 days ago' },
    { name: 'Chris Miller', studentId: 'STU005', averageGrade: 65.8, assignmentsCompleted: 5, totalAssignments: 8, trend: 'declining', lastActive: '2 days ago' },
    { name: 'Emily Davis', studentId: 'STU004', averageGrade: 68.4, assignmentsCompleted: 6, totalAssignments: 8, trend: 'improving', lastActive: '1 day ago' }
  ];

  const assignmentAnalytics = [
    { name: 'Binary Search Tree', submissions: 42, avgGrade: 85.3, difficulty: 'Medium', completionRate: 93.3 },
    { name: 'Linked Lists', submissions: 45, avgGrade: 88.1, difficulty: 'Easy', completionRate: 100 },
    { name: 'Graph Algorithms', submissions: 38, avgGrade: 76.5, difficulty: 'Hard', completionRate: 84.4 },
    { name: 'Sorting Algorithms', submissions: 44, avgGrade: 82.7, difficulty: 'Medium', completionRate: 97.8 },
    { name: 'Tree Traversal', submissions: 35, avgGrade: 79.2, difficulty: 'Medium', completionRate: 77.8 }
  ];

  const currentCourse = courses.find(c => c.courseCode === selectedCourse);

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'improving': return <i className="fas fa-arrow-up text-success"></i>;
      case 'declining': return <i className="fas fa-arrow-down text-danger"></i>;
      case 'stable': return <i className="fas fa-minus text-warning"></i>;
      default: return null;
    }
  };

  const getGradeBadge = (grade: number) => {
    if (grade >= 90) return <Badge bg="success">{grade.toFixed(1)}%</Badge>;
    if (grade >= 80) return <Badge bg="primary">{grade.toFixed(1)}%</Badge>;
    if (grade >= 70) return <Badge bg="warning">{grade.toFixed(1)}%</Badge>;
    return <Badge bg="danger">{grade.toFixed(1)}%</Badge>;
  };

  const getDifficultyBadge = (difficulty: string) => {
    const variants = {
      'Easy': 'success',
      'Medium': 'warning',
      'Hard': 'danger'
    };
    return <Badge bg={variants[difficulty as keyof typeof variants]}>{difficulty}</Badge>;
  };

  return (
    <>
      <Header />
      <Container className="page-container">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2>
            <i className="fas fa-chart-bar me-2 text-primary"></i>
            Course Analytics
          </h2>
          <div>
            <Button variant="outline-primary" className="me-2">
              <i className="fas fa-download me-1"></i>
              Export Report
            </Button>
            <Button variant="primary">
              <i className="fas fa-sync me-1"></i>
              Refresh Data
            </Button>
          </div>
        </div>

        {/* Filters */}
        <Card className="mb-4">
          <Card.Body>
            <Row>
              <Col md={6}>
                <Form.Group>
                  <Form.Label>Select Course</Form.Label>
                  <Form.Select
                    value={selectedCourse}
                    onChange={(e) => setSelectedCourse(e.target.value)}
                  >
                    {courses.map(course => (
                      <option key={course.courseCode} value={course.courseCode}>
                        {course.courseCode} - {course.courseName}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group>
                  <Form.Label>Time Range</Form.Label>
                  <Form.Select
                    value={timeRange}
                    onChange={(e) => setTimeRange(e.target.value)}
                  >
                    <option value="week">This Week</option>
                    <option value="month">This Month</option>
                    <option value="semester">This Semester</option>
                    <option value="year">This Year</option>
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>
          </Card.Body>
        </Card>

        {/* Course Overview Cards */}
        {currentCourse && (
          <Row className="mb-4">
            <Col md={3}>
              <Card className="text-center border-primary h-100">
                <Card.Body>
                  <i className="fas fa-users text-primary" style={{ fontSize: '2rem' }}></i>
                  <h4 className="mt-2 mb-0">{currentCourse.totalStudents}</h4>
                  <small className="text-muted">Total Students</small>
                  <div className="mt-2">
                    <small className="text-success">
                      {currentCourse.activeStudents} active
                    </small>
                  </div>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3}>
              <Card className="text-center border-success h-100">
                <Card.Body>
                  <i className="fas fa-chart-line text-success" style={{ fontSize: '2rem' }}></i>
                  <h4 className="mt-2 mb-0">{currentCourse.averageGrade.toFixed(1)}%</h4>
                  <small className="text-muted">Average Grade</small>
                  <div className="mt-2">
                    <small className="text-muted">
                      Across {currentCourse.assignmentsCreated} assignments
                    </small>
                  </div>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3}>
              <Card className="text-center border-info h-100">
                <Card.Body>
                  <i className="fas fa-percentage text-info" style={{ fontSize: '2rem' }}></i>
                  <h4 className="mt-2 mb-0">{currentCourse.submissionRate.toFixed(1)}%</h4>
                  <small className="text-muted">Submission Rate</small>
                  <div className="mt-2">
                    <small className="text-muted">
                      {currentCourse.completionRate.toFixed(1)}% completion
                    </small>
                  </div>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3}>
              <Card className="text-center border-warning h-100">
                <Card.Body>
                  <i className="fas fa-exclamation-triangle text-warning" style={{ fontSize: '2rem' }}></i>
                  <h4 className="mt-2 mb-0">{currentCourse.atRiskStudents}</h4>
                  <small className="text-muted">At-Risk Students</small>
                  <div className="mt-2">
                    <small className="text-success">
                      {currentCourse.topPerformers} top performers
                    </small>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        )}

        {/* Charts Section */}
        <Row className="mb-4">
          <Col md={6}>
            <Card className="h-100">
              <Card.Header>
                <h6 className="mb-0">
                  <i className="fas fa-chart-line me-2"></i>
                  Student Progress Trends
                </h6>
              </Card.Header>
              <Card.Body>
                <div style={{ height: '300px' }}>
                  <CourseChart />
                </div>
                <Alert variant="info" className="mt-3 mb-0">
                  <small>
                    <strong>Insight:</strong> Overall progress shows steady improvement with a 12% increase in average scores over the past month.
                  </small>
                </Alert>
              </Card.Body>
            </Card>
          </Col>
          <Col md={6}>
            <Card className="h-100">
              <Card.Header>
                <h6 className="mb-0">
                  <i className="fas fa-chart-pie me-2"></i>
                  Grade Distribution
                </h6>
              </Card.Header>
              <Card.Body>
                <div style={{ height: '300px' }}>
                  <PanctuationChart />
                </div>
                <Alert variant="warning" className="mt-3 mb-0">
                  <small>
                    <strong>Insight:</strong> 23% of students are in the C range (70-79%), suggesting need for additional support materials.
                  </small>
                </Alert>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <Row className="mb-4">
          <Col md={6}>
            <Card className="h-100">
              <Card.Header>
                <h6 className="mb-0">
                  <i className="fas fa-spider me-2"></i>
                  Skill Assessment Radar
                </h6>
              </Card.Header>
              <Card.Body>
                <div style={{ height: '300px' }}>
                  <RadarChart />
                </div>
                <Alert variant="success" className="mt-3 mb-0">
                  <small>
                    <strong>Insight:</strong> Students excel in theoretical concepts but need improvement in practical implementation skills.
                  </small>
                </Alert>
              </Card.Body>
            </Card>
          </Col>
          <Col md={6}>
            <Card className="h-100">
              <Card.Header>
                <h6 className="mb-0">
                  <i className="fas fa-tasks me-2"></i>
                  Assignment Performance
                </h6>
              </Card.Header>
              <Card.Body>
                <div style={{ height: '300px' }}>
                  <PerfomanceChart />
                </div>
                <Alert variant="info" className="mt-3 mb-0">
                  <small>
                    <strong>Insight:</strong> Hard difficulty assignments show 15% lower completion rates, consider providing more scaffolding.
                  </small>
                </Alert>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Assignment Analytics */}
        <Row className="mb-4">
          <Col>
            <Card>
              <Card.Header>
                <h6 className="mb-0">
                  <i className="fas fa-clipboard-list me-2"></i>
                  Assignment Performance Analysis
                </h6>
              </Card.Header>
              <Card.Body>
                <Table responsive hover>
                  <thead>
                    <tr>
                      <th>Assignment</th>
                      <th>Submissions</th>
                      <th>Average Grade</th>
                      <th>Difficulty</th>
                      <th>Completion Rate</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {assignmentAnalytics.map((assignment, index) => (
                      <tr key={index}>
                        <td><strong>{assignment.name}</strong></td>
                        <td>{assignment.submissions}</td>
                        <td>{getGradeBadge(assignment.avgGrade)}</td>
                        <td>{getDifficultyBadge(assignment.difficulty)}</td>
                        <td>
                          <div className="d-flex align-items-center">
                            <div className="progress me-2" style={{ width: '100px', height: '20px' }}>
                              <div
                                className="progress-bar"
                                role="progressbar"
                                style={{ width: `${assignment.completionRate}%` }}
                                aria-valuenow={assignment.completionRate}
                                aria-valuemin={0}
                                aria-valuemax={100}
                              />
                            </div>
                            <small>{assignment.completionRate.toFixed(1)}%</small>
                          </div>
                        </td>
                        <td>
                          {assignment.completionRate >= 90 ? (
                            <Badge bg="success">Excellent</Badge>
                          ) : assignment.completionRate >= 80 ? (
                            <Badge bg="primary">Good</Badge>
                          ) : assignment.completionRate >= 70 ? (
                            <Badge bg="warning">Needs Attention</Badge>
                          ) : (
                            <Badge bg="danger">Poor</Badge>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Student Performance Tables */}
        <Row className="mb-4">
          <Col md={6}>
            <Card>
              <Card.Header className="bg-success text-white">
                <h6 className="mb-0">
                  <i className="fas fa-trophy me-2"></i>
                  Top Performing Students
                </h6>
              </Card.Header>
              <Card.Body>
                <Table responsive>
                  <thead>
                    <tr>
                      <th>Student</th>
                      <th>Average</th>
                      <th>Progress</th>
                      <th>Trend</th>
                    </tr>
                  </thead>
                  <tbody>
                    {topPerformingStudents.map((student, index) => (
                      <tr key={index}>
                        <td>
                          <div>
                            <strong>{student.name}</strong>
                            <div className="text-muted small">{student.studentId}</div>
                          </div>
                        </td>
                        <td>{getGradeBadge(student.averageGrade)}</td>
                        <td>
                          <small>{student.assignmentsCompleted}/{student.totalAssignments}</small>
                        </td>
                        <td>{getTrendIcon(student.trend)}</td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </Card.Body>
            </Card>
          </Col>
          <Col md={6}>
            <Card>
              <Card.Header className="bg-warning text-white">
                <h6 className="mb-0">
                  <i className="fas fa-exclamation-triangle me-2"></i>
                  Students Needing Support
                </h6>
              </Card.Header>
              <Card.Body>
                <Table responsive>
                  <thead>
                    <tr>
                      <th>Student</th>
                      <th>Average</th>
                      <th>Progress</th>
                      <th>Trend</th>
                    </tr>
                  </thead>
                  <tbody>
                    {strugglingStudents.map((student, index) => (
                      <tr key={index}>
                        <td>
                          <div>
                            <strong>{student.name}</strong>
                            <div className="text-muted small">{student.studentId}</div>
                          </div>
                        </td>
                        <td>{getGradeBadge(student.averageGrade)}</td>
                        <td>
                          <small>{student.assignmentsCompleted}/{student.totalAssignments}</small>
                        </td>
                        <td>{getTrendIcon(student.trend)}</td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Recommendations */}
        <Card>
          <Card.Header>
            <h6 className="mb-0">
              <i className="fas fa-lightbulb me-2"></i>
              AI-Powered Recommendations
            </h6>
          </Card.Header>
          <Card.Body>
            <Row>
              <Col md={4}>
                <Alert variant="info">
                  <h6>📚 Content Recommendations</h6>
                  <ul className="mb-0 small">
                    <li>Add more practice problems for graph algorithms</li>
                    <li>Create video tutorials for tree traversal concepts</li>
                    <li>Develop interactive coding exercises</li>
                  </ul>
                </Alert>
              </Col>
              <Col md={4}>
                <Alert variant="warning">
                  <h6>👥 Student Support</h6>
                  <ul className="mb-0 small">
                    <li>Schedule office hours for struggling students</li>
                    <li>Create study groups for peer learning</li>
                    <li>Send encouraging messages to at-risk students</li>
                  </ul>
                </Alert>
              </Col>
              <Col md={4}>
                <Alert variant="success">
                  <h6>📈 Course Improvements</h6>
                  <ul className="mb-0 small">
                    <li>Increase assignment difficulty gradually</li>
                    <li>Add more real-world project examples</li>
                    <li>Implement peer review assignments</li>
                  </ul>
                </Alert>
              </Col>
            </Row>
          </Card.Body>
        </Card>
      </Container>
    </>
  );
};

export default LecturerAnalytics;
