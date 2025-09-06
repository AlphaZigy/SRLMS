import React, { useState } from 'react';
import { Container, Card, Table, Button, Badge, Modal, Form, Row, Col, Alert, InputGroup, Dropdown } from 'react-bootstrap';
import Header from '../components/Header';

interface Student {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  studentId: string;
  enrolledCourses: string[];
  averageGrade: number;
  assignmentsCompleted: number;
  totalAssignments: number;
  lastActive: string;
  status: 'active' | 'inactive' | 'at-risk';
  issues: string[];
}

const StudentManagement: React.FC = () => {
  const [students] = useState<Student[]>([
    {
      id: 1,
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@university.edu',
      studentId: 'STU001',
      enrolledCourses: ['CS201', 'CS301'],
      averageGrade: 85,
      assignmentsCompleted: 12,
      totalAssignments: 15,
      lastActive: '2 hours ago',
      status: 'active',
      issues: []
    },
    {
      id: 2,
      firstName: 'Jane',
      lastName: 'Smith',
      email: 'jane.smith@university.edu',
      studentId: 'STU002',
      enrolledCourses: ['CS201', 'CS401'],
      averageGrade: 92,
      assignmentsCompleted: 14,
      totalAssignments: 15,
      lastActive: '1 hour ago',
      status: 'active',
      issues: []
    },
    {
      id: 3,
      firstName: 'Alex',
      lastName: 'Brown',
      email: 'alex.brown@university.edu',
      studentId: 'STU003',
      enrolledCourses: ['CS201'],
      averageGrade: 58,
      assignmentsCompleted: 6,
      totalAssignments: 15,
      lastActive: '3 days ago',
      status: 'at-risk',
      issues: ['Low assignment completion', 'Declining grades', 'Infrequent participation']
    },
    {
      id: 4,
      firstName: 'Emily',
      lastName: 'Davis',
      email: 'emily.davis@university.edu',
      studentId: 'STU004',
      enrolledCourses: ['CS301', 'CS401'],
      averageGrade: 78,
      assignmentsCompleted: 11,
      totalAssignments: 15,
      lastActive: '1 day ago',
      status: 'active',
      issues: []
    },
    {
      id: 5,
      firstName: 'Chris',
      lastName: 'Miller',
      email: 'chris.miller@university.edu',
      studentId: 'STU005',
      enrolledCourses: ['CS401'],
      averageGrade: 65,
      assignmentsCompleted: 8,
      totalAssignments: 15,
      lastActive: '2 days ago',
      status: 'at-risk',
      issues: ['Missing assignments', 'Needs additional support']
    }
  ]);

  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [showStudentModal, setShowStudentModal] = useState(false);
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterCourse, setFilterCourse] = useState('all');
  const [emailContent, setEmailContent] = useState({
    subject: '',
    message: ''
  });

  const courses = ['CS201', 'CS301', 'CS401'];

  const filteredStudents = students.filter(student => {
    const matchesSearch = 
      student.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.studentId.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = filterStatus === 'all' || student.status === filterStatus;
    const matchesCourse = filterCourse === 'all' || student.enrolledCourses.includes(filterCourse);

    return matchesSearch && matchesStatus && matchesCourse;
  });

  const getStatusBadge = (status: string) => {
    const variants = {
      'active': 'success',
      'inactive': 'secondary',
      'at-risk': 'danger'
    };
    return <Badge bg={variants[status as keyof typeof variants]}>{status.toUpperCase()}</Badge>;
  };

  const getGradeBadge = (grade: number) => {
    if (grade >= 90) return <Badge bg="success">{grade}%</Badge>;
    if (grade >= 80) return <Badge bg="primary">{grade}%</Badge>;
    if (grade >= 70) return <Badge bg="warning">{grade}%</Badge>;
    return <Badge bg="danger">{grade}%</Badge>;
  };

  const handleViewStudent = (student: Student) => {
    setSelectedStudent(student);
    setShowStudentModal(true);
  };

  const handleSendEmail = (student: Student) => {
    setSelectedStudent(student);
    setEmailContent({
      subject: `Message from your instructor regarding ${filterCourse !== 'all' ? filterCourse : 'your courses'}`,
      message: `Dear ${student.firstName},\n\nI hope this message finds you well. I wanted to reach out to discuss your progress in our course.\n\nBest regards,\nYour Instructor`
    });
    setShowEmailModal(true);
  };

  const handleSendEmailSubmit = () => {
    // Here you would typically send the email via your backend
    console.log('Sending email to:', selectedStudent?.email);
    console.log('Subject:', emailContent.subject);
    console.log('Message:', emailContent.message);
    
    setShowEmailModal(false);
    alert('Email sent successfully!');
  };

  const completionPercentage = (completed: number, total: number) => {
    return Math.round((completed / total) * 100);
  };

  const atRiskStudents = students.filter(s => s.status === 'at-risk').length;
  const activeStudents = students.filter(s => s.status === 'active').length;
  const averageCompletion = Math.round(
    students.reduce((sum, s) => sum + completionPercentage(s.assignmentsCompleted, s.totalAssignments), 0) / students.length
  );

  return (
    <>
      <Header />
      <Container className="page-container">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2>
            <i className="fas fa-users me-2 text-primary"></i>
            Student Management
          </h2>
          <div>
            <Button variant="primary" className="me-2">
              <i className="fas fa-download me-1"></i>
              Export Data
            </Button>
            <Button variant="success">
              <i className="fas fa-plus me-1"></i>
              Add Student
            </Button>
          </div>
        </div>

        {/* Statistics Cards */}
        <Row className="mb-4">
          <Col md={3}>
            <Card className="text-center border-primary">
              <Card.Body>
                <i className="fas fa-user-graduate text-primary" style={{ fontSize: '2rem' }}></i>
                <h4 className="mt-2 mb-0">{students.length}</h4>
                <small className="text-muted">Total Students</small>
              </Card.Body>
            </Card>
          </Col>
          <Col md={3}>
            <Card className="text-center border-success">
              <Card.Body>
                <i className="fas fa-check-circle text-success" style={{ fontSize: '2rem' }}></i>
                <h4 className="mt-2 mb-0">{activeStudents}</h4>
                <small className="text-muted">Active Students</small>
              </Card.Body>
            </Card>
          </Col>
          <Col md={3}>
            <Card className="text-center border-danger">
              <Card.Body>
                <i className="fas fa-exclamation-triangle text-danger" style={{ fontSize: '2rem' }}></i>
                <h4 className="mt-2 mb-0">{atRiskStudents}</h4>
                <small className="text-muted">At-Risk Students</small>
              </Card.Body>
            </Card>
          </Col>
          <Col md={3}>
            <Card className="text-center border-info">
              <Card.Body>
                <i className="fas fa-chart-line text-info" style={{ fontSize: '2rem' }}></i>
                <h4 className="mt-2 mb-0">{averageCompletion}%</h4>
                <small className="text-muted">Avg Completion</small>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Filters and Search */}
        <Card className="mb-4">
          <Card.Body>
            <Row>
              <Col md={4}>
                <Form.Group>
                  <Form.Label>Search Students</Form.Label>
                  <InputGroup>
                    <InputGroup.Text>
                      <i className="fas fa-search"></i>
                    </InputGroup.Text>
                    <Form.Control
                      type="text"
                      placeholder="Search by name, email, or student ID"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </InputGroup>
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group>
                  <Form.Label>Filter by Status</Form.Label>
                  <Form.Select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                  >
                    <option value="all">All Statuses</option>
                    <option value="active">Active</option>
                    <option value="at-risk">At Risk</option>
                    <option value="inactive">Inactive</option>
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group>
                  <Form.Label>Filter by Course</Form.Label>
                  <Form.Select
                    value={filterCourse}
                    onChange={(e) => setFilterCourse(e.target.value)}
                  >
                    <option value="all">All Courses</option>
                    {courses.map(course => (
                      <option key={course} value={course}>{course}</option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>
          </Card.Body>
        </Card>

        {/* At-Risk Students Alert */}
        {atRiskStudents > 0 && (
          <Alert variant="warning" className="mb-4">
            <i className="fas fa-exclamation-triangle me-2"></i>
            <strong>Attention Required:</strong> You have {atRiskStudents} student(s) who need immediate attention.
          </Alert>
        )}

        {/* Students Table */}
        <Card>
          <Card.Header>
            <h5 className="mb-0">
              <i className="fas fa-table me-2"></i>
              Students ({filteredStudents.length})
            </h5>
          </Card.Header>
          <Card.Body>
            <Table responsive hover>
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Student ID</th>
                  <th>Courses</th>
                  <th>Average Grade</th>
                  <th>Progress</th>
                  <th>Status</th>
                  <th>Last Active</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.map((student) => (
                  <tr key={student.id}>
                    <td>
                      <div>
                        <strong>{student.firstName} {student.lastName}</strong>
                        <div className="text-muted small">{student.email}</div>
                      </div>
                    </td>
                    <td>
                      <code>{student.studentId}</code>
                    </td>
                    <td>
                      {student.enrolledCourses.map(course => (
                        <Badge key={course} bg="info" className="me-1">{course}</Badge>
                      ))}
                    </td>
                    <td>{getGradeBadge(student.averageGrade)}</td>
                    <td>
                      <div className="d-flex align-items-center">
                        <div className="progress flex-grow-1 me-2" style={{ height: '20px' }}>
                          <div
                            className="progress-bar"
                            role="progressbar"
                            style={{ width: `${completionPercentage(student.assignmentsCompleted, student.totalAssignments)}%` }}
                            aria-valuenow={completionPercentage(student.assignmentsCompleted, student.totalAssignments)}
                            aria-valuemin={0}
                            aria-valuemax={100}
                          />
                        </div>
                        <small className="text-muted">
                          {student.assignmentsCompleted}/{student.totalAssignments}
                        </small>
                      </div>
                    </td>
                    <td>{getStatusBadge(student.status)}</td>
                    <td>
                      <small className="text-muted">{student.lastActive}</small>
                    </td>
                    <td>
                      <Dropdown>
                        <Dropdown.Toggle variant="outline-secondary" size="sm">
                          <i className="fas fa-ellipsis-v"></i>
                        </Dropdown.Toggle>
                        <Dropdown.Menu>
                          <Dropdown.Item onClick={() => handleViewStudent(student)}>
                            <i className="fas fa-eye me-2"></i>View Details
                          </Dropdown.Item>
                          <Dropdown.Item onClick={() => handleSendEmail(student)}>
                            <i className="fas fa-envelope me-2"></i>Send Email
                          </Dropdown.Item>
                          <Dropdown.Item href={`/student-progress/${student.id}`}>
                            <i className="fas fa-chart-line me-2"></i>View Progress
                          </Dropdown.Item>
                          <Dropdown.Divider />
                          <Dropdown.Item className="text-danger">
                            <i className="fas fa-ban me-2"></i>Suspend Student
                          </Dropdown.Item>
                        </Dropdown.Menu>
                      </Dropdown>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>

            {filteredStudents.length === 0 && (
              <div className="text-center py-4">
                <i className="fas fa-search text-muted" style={{ fontSize: '3rem' }}></i>
                <p className="text-muted mt-2">No students found matching your criteria.</p>
              </div>
            )}
          </Card.Body>
        </Card>

        {/* Student Details Modal */}
        <Modal show={showStudentModal} onHide={() => setShowStudentModal(false)} size="lg">
          <Modal.Header closeButton>
            <Modal.Title>Student Details</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {selectedStudent && (
              <>
                <Row>
                  <Col md={6}>
                    <h5>{selectedStudent.firstName} {selectedStudent.lastName}</h5>
                    <p><strong>Student ID:</strong> {selectedStudent.studentId}</p>
                    <p><strong>Email:</strong> {selectedStudent.email}</p>
                    <p><strong>Status:</strong> {getStatusBadge(selectedStudent.status)}</p>
                    <p><strong>Last Active:</strong> {selectedStudent.lastActive}</p>
                  </Col>
                  <Col md={6}>
                    <p><strong>Enrolled Courses:</strong></p>
                    <div className="mb-3">
                      {selectedStudent.enrolledCourses.map(course => (
                        <Badge key={course} bg="info" className="me-1">{course}</Badge>
                      ))}
                    </div>
                    <p><strong>Average Grade:</strong> {getGradeBadge(selectedStudent.averageGrade)}</p>
                    <p><strong>Assignment Progress:</strong> {selectedStudent.assignmentsCompleted}/{selectedStudent.totalAssignments} ({completionPercentage(selectedStudent.assignmentsCompleted, selectedStudent.totalAssignments)}%)</p>
                  </Col>
                </Row>

                {selectedStudent.issues.length > 0 && (
                  <Alert variant="warning">
                    <h6>Issues Identified:</h6>
                    <ul className="mb-0">
                      {selectedStudent.issues.map((issue, index) => (
                        <li key={index}>{issue}</li>
                      ))}
                    </ul>
                  </Alert>
                )}

                <Alert variant="info">
                  <h6>Recommended Actions:</h6>
                  <ul className="mb-0">
                    <li>Schedule one-on-one meeting during office hours</li>
                    <li>Provide additional study resources</li>
                    <li>Connect with academic advisor if needed</li>
                    <li>Offer tutoring or study group opportunities</li>
                  </ul>
                </Alert>
              </>
            )}
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowStudentModal(false)}>
              Close
            </Button>
            <Button variant="primary" onClick={() => {
              setShowStudentModal(false);
              if (selectedStudent) handleSendEmail(selectedStudent);
            }}>
              Send Email
            </Button>
          </Modal.Footer>
        </Modal>

        {/* Email Modal */}
        <Modal show={showEmailModal} onHide={() => setShowEmailModal(false)} size="lg">
          <Modal.Header closeButton>
            <Modal.Title>Send Email to {selectedStudent?.firstName} {selectedStudent?.lastName}</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form>
              <Form.Group className="mb-3">
                <Form.Label>To</Form.Label>
                <Form.Control
                  type="email"
                  value={selectedStudent?.email || ''}
                  readOnly
                  className="bg-light"
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Subject</Form.Label>
                <Form.Control
                  type="text"
                  value={emailContent.subject}
                  onChange={(e) => setEmailContent(prev => ({ ...prev, subject: e.target.value }))}
                  placeholder="Enter email subject"
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Message</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={8}
                  value={emailContent.message}
                  onChange={(e) => setEmailContent(prev => ({ ...prev, message: e.target.value }))}
                  placeholder="Enter your message"
                />
              </Form.Group>
            </Form>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowEmailModal(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleSendEmailSubmit}>
              <i className="fas fa-paper-plane me-1"></i>
              Send Email
            </Button>
          </Modal.Footer>
        </Modal>
      </Container>
    </>
  );
};

export default StudentManagement;
