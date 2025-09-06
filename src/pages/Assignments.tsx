import React, { useState } from "react";
import { Container, Card, Row, Col, Badge, Button, Modal, Form, Alert } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";

interface Assignment {
  id: number;
  title: string;
  description: string;
  course: {
    code: string;
    name: string;
  };
  dueDate: string;
  createdDate: string;
  maxPoints: number;
  submissionType: string;
  status: "pending" | "submitted" | "graded" | "overdue";
  priority: "high" | "medium" | "low";
  estimatedTime: string;
  difficulty: "easy" | "medium" | "hard";
}

const Assignments: React.FC = () => {
  const navigate = useNavigate();
  const [showSubmissionModal, setShowSubmissionModal] = useState(false);
  const [selectedAssignment, setSelectedAssignment] = useState<Assignment | null>(null);
  const [submissionFile, setSubmissionFile] = useState<File | null>(null);
  const [submissionText, setSubmissionText] = useState("");
  const [plagiarismCheck, setPlagiarismCheck] = useState(false);
  const [aiGrading, setAiGrading] = useState(false);

  // Mock assignments data
  const assignments: Assignment[] = [
    {
      id: 1,
      title: "Binary Search Tree Implementation",
      description: "Programming assignment focusing on tree data structures and algorithms",
      course: { code: "CS201", name: "Data Structures" },
      dueDate: "2025-07-20",
      createdDate: "2025-07-15",
      maxPoints: 100,
      submissionType: "code",
      status: "pending",
      priority: "high",
      estimatedTime: "4-6 hours",
      difficulty: "medium"
    },
    {
      id: 2,
      title: "Database Normalization Exercise",
      description: "Document-based assignment on database design principles",
      course: { code: "CS401", name: "Database Systems" },
      dueDate: "2025-07-25",
      createdDate: "2025-07-16",
      maxPoints: 80,
      submissionType: "document",
      status: "pending",
      priority: "medium",
      estimatedTime: "3-4 hours",
      difficulty: "medium"
    },
    {
      id: 3,
      title: "React Component Development",
      description: "Project-based assignment involving frontend development",
      course: { code: "CS501", name: "Web Development" },
      dueDate: "2025-07-30",
      createdDate: "2025-07-17",
      maxPoints: 120,
      submissionType: "project",
      status: "pending",
      priority: "low",
      estimatedTime: "6-8 hours",
      difficulty: "hard"
    },
    {
      id: 4,
      title: "Algorithm Analysis Report",
      description: "Research and analysis assignment on computational complexity",
      course: { code: "CS301", name: "Algorithms" },
      dueDate: "2025-07-18",
      createdDate: "2025-07-10",
      maxPoints: 90,
      submissionType: "report",
      status: "overdue",
      priority: "high",
      estimatedTime: "5-7 hours",
      difficulty: "hard"
    },
    {
      id: 5,
      title: "Data Structures Quiz",
      description: "Online quiz covering linked lists, stacks, and queues",
      course: { code: "CS201", name: "Data Structures" },
      dueDate: "2025-08-05",
      createdDate: "2025-07-17",
      maxPoints: 85,
      submissionType: "quiz",
      status: "submitted",
      priority: "medium",
      estimatedTime: "45 minutes",
      difficulty: "easy"
    },
    {
      id: 6,
      title: "Web Security Assessment",
      description: "Interactive assignment with text-based responses",
      course: { code: "CS501", name: "Web Development" },
      dueDate: "2025-08-10",
      createdDate: "2025-07-17",
      maxPoints: 95,
      submissionType: "text",
      status: "pending",
      priority: "medium",
      estimatedTime: "2-3 hours",
      difficulty: "medium"
    }
  ];

  // Sort assignments by priority and due date
  const sortedAssignments = [...assignments].sort((a, b) => {
    const priorityOrder = { high: 3, medium: 2, low: 1 };
    const statusOrder = { overdue: 4, pending: 3, submitted: 2, graded: 1 };
    
    if (a.status !== b.status) {
      return statusOrder[b.status] - statusOrder[a.status];
    }
    if (a.priority !== b.priority) {
      return priorityOrder[b.priority] - priorityOrder[a.priority];
    }
    return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
  });

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      pending: { variant: "warning", text: "Pending" },
      submitted: { variant: "success", text: "Submitted" },
      graded: { variant: "info", text: "Graded" },
      overdue: { variant: "danger", text: "Overdue" }
    };
    const config = statusConfig[status as keyof typeof statusConfig];
    return <Badge bg={config.variant}>{config.text}</Badge>;
  };

  const getDifficultyBadge = (difficulty: string) => {
    const difficultyConfig = {
      easy: { variant: "success", text: "Easy" },
      medium: { variant: "warning", text: "Medium" },
      hard: { variant: "danger", text: "Hard" }
    };
    const config = difficultyConfig[difficulty as keyof typeof difficultyConfig];
    return <Badge bg={config.variant}>{config.text}</Badge>;
  };

  const getSubmissionTypeBadge = (submissionType: string) => {
    const typeConfig = {
      code: { variant: "info", text: "Code", icon: "fas fa-code" },
      document: { variant: "secondary", text: "Document", icon: "fas fa-file-alt" },
      project: { variant: "primary", text: "Project", icon: "fas fa-folder-open" },
      report: { variant: "dark", text: "Report", icon: "fas fa-file-pdf" },
      quiz: { variant: "warning", text: "Quiz", icon: "fas fa-question-circle" },
      text: { variant: "success", text: "Text Response", icon: "fas fa-edit" }
    };
    const config = typeConfig[submissionType as keyof typeof typeConfig];
    return (
      <Badge bg={config.variant}>
        <i className={`${config.icon} me-1`}></i>
        {config.text}
      </Badge>
    );
  };

  const getAssignmentTypeDescription = (submissionType: string) => {
    const descriptions = {
      code: "Programming assignment requiring code implementation",
      document: "Document-based assignment with file upload",
      project: "Comprehensive project with multiple deliverables",
      report: "Research and analysis report assignment",
      quiz: "Online quiz with multiple choice/short answers",
      text: "Text-based responses completed online"
    };
    return descriptions[submissionType as keyof typeof descriptions] || "Assignment details";
  };

  const handleAssignmentClick = (assignment: Assignment) => {
    navigate(`/assignments/${assignment.id}`, { state: { assignment } });
  };

  const handleSubmissionSubmit = async () => {
    if (!selectedAssignment) return;

    setPlagiarismCheck(true);
    // Simulate plagiarism check
    setTimeout(() => {
      setPlagiarismCheck(false);
      setAiGrading(true);
      
      // Simulate AI grading
      setTimeout(() => {
        setAiGrading(false);
        setShowSubmissionModal(false);
        setSelectedAssignment(null);
        setSubmissionFile(null);
        setSubmissionText("");
        alert("Assignment submitted successfully! Plagiarism check passed and AI grading completed.");
      }, 3000);
    }, 2000);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <>
      <Header />
      <Container className="page-container">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="mb-0">
            <i className="fas fa-tasks me-2 text-primary"></i>
            Assignments
          </h2>
          <div className="text-muted">
            <i className="fas fa-exclamation-circle me-1"></i>
            {assignments.filter(a => a.status === "pending").length} assignments pending
          </div>
        </div>

        {/* Priority Assignments */}
        <Row className="mb-4">
          <Col>
            <Card className="border-danger">
              <Card.Header className="bg-danger text-white">
                <i className="fas fa-fire me-2"></i>
                <strong>High Priority & Overdue</strong>
              </Card.Header>
              <Card.Body>
                <Row>
                  {sortedAssignments
                    .filter(a => a.priority === "high" || a.status === "overdue")
                    .slice(0, 3)
                    .map(assignment => (
                      <Col md={4} key={assignment.id} className="mb-3">
                        <Card 
                          className="h-100 border-danger shadow-sm"
                          style={{ cursor: "pointer", transition: "transform 0.2s" }}
                          onClick={() => handleAssignmentClick(assignment)}
                          onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-3px)"}
                          onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}
                        >
                          <Card.Body>
                            <div className="d-flex justify-content-between mb-2">
                              {getStatusBadge(assignment.status)}
                              {getSubmissionTypeBadge(assignment.submissionType)}
                            </div>
                            <Card.Title className="h6">{assignment.title}</Card.Title>
                            <div className="text-muted small mb-2">
                              <strong>{assignment.course.code}</strong> - {assignment.course.name}
                            </div>
                            <div className="text-muted small mb-1">
                              <i className="fas fa-calendar-alt me-1"></i>
                              Due: {formatDate(assignment.dueDate)}
                            </div>
                            <div className="text-muted small mb-1">
                              <i className="fas fa-clock me-1"></i>
                              {assignment.estimatedTime}
                            </div>
                            <div className="text-muted small">
                              <i className="fas fa-star me-1"></i>
                              {assignment.maxPoints} points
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

        {/* All Assignments */}
        <Row>
          <Col>
            <Card>
              <Card.Header>
                <i className="fas fa-list me-2"></i>
                <strong>All Assignments</strong>
              </Card.Header>
              <Card.Body>
                <Row>
                  {sortedAssignments.map(assignment => (
                    <Col md={6} lg={4} key={assignment.id} className="mb-4">
                      <Card 
                        className="h-100 shadow-sm"
                        style={{ cursor: "pointer", transition: "all 0.3s ease" }}
                        onClick={() => handleAssignmentClick(assignment)}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.transform = "translateY(-5px)";
                          e.currentTarget.style.boxShadow = "0 8px 25px rgba(0,0,0,0.15)";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.transform = "translateY(0)";
                          e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.1)";
                        }}
                      >
                        <Card.Body>
                          <div className="d-flex justify-content-between mb-3">
                            {getStatusBadge(assignment.status)}
                            {getSubmissionTypeBadge(assignment.submissionType)}
                          </div>
                          
                          <Card.Title className="h5 mb-3">{assignment.title}</Card.Title>
                          
                          <div className="mb-3">
                            <div className="d-flex align-items-center mb-2">
                              <i className="fas fa-graduation-cap me-2 text-primary"></i>
                              <strong>{assignment.course.code}</strong> - {assignment.course.name}
                            </div>
                            <div className="d-flex align-items-center mb-2">
                              <i className="fas fa-calendar-alt me-2 text-success"></i>
                              <span>Due: {formatDate(assignment.dueDate)}</span>
                            </div>
                            <div className="d-flex align-items-center mb-2">
                              <i className="fas fa-clock me-2 text-warning"></i>
                              <span>Est. Time: {assignment.estimatedTime}</span>
                            </div>
                            <div className="d-flex align-items-center mb-2">
                              <i className="fas fa-star me-2 text-info"></i>
                              <span>{assignment.maxPoints} points</span>
                            </div>
                            <div className="d-flex align-items-center mb-2">
                              <i className="fas fa-layer-group me-2 text-secondary"></i>
                              <span>Difficulty: </span>
                              <span className="ms-1">{getDifficultyBadge(assignment.difficulty)}</span>
                            </div>
                          </div>

                          <Card.Text className="text-muted small">
                            {getAssignmentTypeDescription(assignment.submissionType)}
                          </Card.Text>

                          <div className="d-flex justify-content-between align-items-center mt-3">
                            <small className="text-muted">
                              Created: {formatDate(assignment.createdDate)}
                            </small>
                            <div className="d-flex gap-2">
                              <Button 
                                variant="outline-primary" 
                                size="sm"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleAssignmentClick(assignment);
                                }}
                              >
                                <i className="fas fa-eye me-1"></i>
                                View Details
                              </Button>
                              <Button 
                                variant="primary" 
                                size="sm"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedAssignment(assignment);
                                  setShowSubmissionModal(true);
                                }}
                                disabled={assignment.status === "submitted" || assignment.status === "graded"}
                              >
                                {assignment.status === "submitted" ? "Submitted" : "Submit"}
                              </Button>
                            </div>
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

        {/* Submission Modal */}
        <Modal show={showSubmissionModal} onHide={() => setShowSubmissionModal(false)} size="lg">
          <Modal.Header closeButton>
            <Modal.Title>Submit Assignment</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {selectedAssignment && (
              <>
                <h5>{selectedAssignment.title}</h5>
                <p className="text-muted">{selectedAssignment.course.code} - {selectedAssignment.course.name}</p>
                
                <Form>
                  <Form.Group className="mb-3">
                    <Form.Label>Submission Type</Form.Label>
                    <Form.Select>
                      <option value={selectedAssignment.submissionType}>
                        {selectedAssignment.submissionType.charAt(0).toUpperCase() + selectedAssignment.submissionType.slice(1)}
                      </option>
                    </Form.Select>
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Upload File</Form.Label>
                    <Form.Control
                      type="file"
                      onChange={(e) => setSubmissionFile((e.target as HTMLInputElement).files?.[0] || null)}
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Additional Notes</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={3}
                      value={submissionText}
                      onChange={(e) => setSubmissionText(e.target.value)}
                      placeholder="Add any additional notes or comments..."
                    />
                  </Form.Group>

                  {plagiarismCheck && (
                    <Alert variant="info">
                      <i className="fas fa-search me-2"></i>
                      Running plagiarism check...
                    </Alert>
                  )}

                  {aiGrading && (
                    <Alert variant="warning">
                      <i className="fas fa-robot me-2"></i>
                      AI is grading your submission...
                    </Alert>
                  )}
                </Form>
              </>
            )}
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowSubmissionModal(false)}>
              Cancel
            </Button>
            <Button 
              variant="primary" 
              onClick={handleSubmissionSubmit}
              disabled={!submissionFile || plagiarismCheck || aiGrading}
            >
              {plagiarismCheck ? "Checking..." : aiGrading ? "Grading..." : "Submit Assignment"}
            </Button>
          </Modal.Footer>
        </Modal>
      </Container>
    </>
  );
};

export default Assignments;
