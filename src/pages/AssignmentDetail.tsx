import React, { useState } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import { Container, Card, Row, Col, Button, Modal, Form, Alert, Badge, ProgressBar } from "react-bootstrap";
import Header from "../components/Header";

interface BaseAssignment {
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

interface Assignment extends BaseAssignment {
  instructions: string;
  resources: string[];
  rubric: {
    criteria: string;
    excellent: string;
    good: string;
    satisfactory: string;
    needsImprovement: string;
  }[];
}

const AssignmentDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const navigate = useNavigate();
  const [showSubmissionModal, setShowSubmissionModal] = useState(false);
  const [submissionFile, setSubmissionFile] = useState<File | null>(null);
  const [submissionText, setSubmissionText] = useState("");
  const [plagiarismCheck, setPlagiarismCheck] = useState(false);
  const [aiGrading, setAiGrading] = useState(false);
  const [plagiarismResult, setPlagiarismResult] = useState<number | null>(null);
  const [aiGrade, setAiGrade] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<string>("");

  // Get assignment from location state or create mock data based on submission type
  const createMockAssignment = (baseAssignment: BaseAssignment): Assignment => {
    const mockInstructions = {
      code: `
        <h4>Programming Assignment Instructions</h4>
        <p>This is a programming assignment that requires you to implement code solutions.</p>
        <ul>
          <li><strong>Code Quality:</strong> Write clean, well-documented code</li>
          <li><strong>Testing:</strong> Include comprehensive test cases</li>
          <li><strong>Documentation:</strong> Provide clear README and comments</li>
          <li><strong>Functionality:</strong> Ensure all requirements are met</li>
        </ul>
        
        <h5>Submission Requirements:</h5>
        <ul>
          <li>Submit source code files</li>
          <li>Include test files</li>
          <li>Provide documentation</li>
          <li>Follow coding standards</li>
        </ul>
      `,
      document: `
        <h4>Document Assignment Instructions</h4>
        <p>This assignment requires you to create and submit a document.</p>
        <ul>
          <li><strong>Format:</strong> Follow the specified document format</li>
          <li><strong>Content:</strong> Address all required topics</li>
          <li><strong>Research:</strong> Use credible sources and cite properly</li>
          <li><strong>Quality:</strong> Ensure professional presentation</li>
        </ul>
        
        <h5>Submission Requirements:</h5>
        <ul>
          <li>Submit in PDF or Word format</li>
          <li>Include bibliography if required</li>
          <li>Follow citation standards</li>
          <li>Check grammar and spelling</li>
        </ul>
      `,
      project: `
        <h4>Project Assignment Instructions</h4>
        <p>This is a comprehensive project assignment with multiple components.</p>
        <ul>
          <li><strong>Planning:</strong> Create a project plan and timeline</li>
          <li><strong>Implementation:</strong> Develop the required solution</li>
          <li><strong>Testing:</strong> Thoroughly test your implementation</li>
          <li><strong>Documentation:</strong> Provide complete project documentation</li>
        </ul>
        
        <h5>Submission Requirements:</h5>
        <ul>
          <li>Submit complete project files</li>
          <li>Include project documentation</li>
          <li>Provide setup instructions</li>
          <li>Include demonstration materials</li>
        </ul>
      `,
      quiz: `
        <h4>Quiz Instructions</h4>
        <p>This is an online quiz that tests your knowledge on the course material.</p>
        <ul>
          <li><strong>Time Limit:</strong> Complete within the allocated time</li>
          <li><strong>Attempts:</strong> Check the number of allowed attempts</li>
          <li><strong>Format:</strong> Multiple choice and short answer questions</li>
          <li><strong>Resources:</strong> Check if open book or closed book</li>
        </ul>
        
        <h5>Quiz Guidelines:</h5>
        <ul>
          <li>Read all questions carefully</li>
          <li>Manage your time effectively</li>
          <li>Review your answers before submission</li>
          <li>Contact instructor if technical issues arise</li>
        </ul>
      `,
      text: `
        <h4>Text Response Assignment Instructions</h4>
        <p>This assignment requires written responses to be submitted online.</p>
        <ul>
          <li><strong>Length:</strong> Follow the specified word/character limits</li>
          <li><strong>Format:</strong> Use proper paragraph structure</li>
          <li><strong>Content:</strong> Address all parts of the question</li>
          <li><strong>Quality:</strong> Demonstrate understanding and critical thinking</li>
        </ul>
        
        <h5>Submission Requirements:</h5>
        <ul>
          <li>Type responses directly in the text area</li>
          <li>Use proper grammar and spelling</li>
          <li>Support arguments with examples</li>
          <li>Stay within word limits</li>
        </ul>
      `,
      report: `
        <h4>Report Assignment Instructions</h4>
        <p>This assignment requires you to write a comprehensive report.</p>
        <ul>
          <li><strong>Research:</strong> Conduct thorough research on the topic</li>
          <li><strong>Analysis:</strong> Provide critical analysis and insights</li>
          <li><strong>Structure:</strong> Follow proper report format</li>
          <li><strong>Sources:</strong> Use credible sources and cite properly</li>
        </ul>
        
        <h5>Submission Requirements:</h5>
        <ul>
          <li>Submit in PDF format</li>
          <li>Include executive summary</li>
          <li>Provide references and bibliography</li>
          <li>Follow academic writing standards</li>
        </ul>
      `
    };

    const mockResources = {
      code: [
        "Programming Language Documentation",
        "Code Style Guidelines",
        "Testing Framework Documentation",
        "Development Best Practices"
      ],
      document: [
        "Writing Style Guide",
        "Citation Format Guidelines",
        "Research Resources",
        "Document Template"
      ],
      project: [
        "Project Management Tools",
        "Development Frameworks",
        "Testing Guidelines",
        "Documentation Standards"
      ],
      quiz: [
        "Course Materials - All Chapters",
        "Practice Questions",
        "Study Guide",
        "Lecture Notes"
      ],
      text: [
        "Writing Guidelines",
        "Course Readings",
        "Reference Materials",
        "Example Responses"
      ],
      report: [
        "Research Databases",
        "Report Writing Guide",
        "Citation Style Manual",
        "Academic Sources"
      ]
    };

    const mockRubric = [
      {
        criteria: "Content Quality",
        excellent: "Exceptional understanding and comprehensive coverage",
        good: "Good understanding with minor gaps",
        satisfactory: "Adequate understanding, meets basic requirements",
        needsImprovement: "Limited understanding, significant gaps"
      },
      {
        criteria: "Technical Execution",
        excellent: "Flawless execution with advanced techniques",
        good: "Good execution with minor issues",
        satisfactory: "Adequate execution, meets requirements",
        needsImprovement: "Poor execution, major issues"
      },
      {
        criteria: "Organization",
        excellent: "Excellent organization and structure",
        good: "Good organization with minor issues",
        satisfactory: "Adequate organization",
        needsImprovement: "Poor organization, difficult to follow"
      },
      {
        criteria: "Presentation",
        excellent: "Professional presentation, error-free",
        good: "Good presentation with minor errors",
        satisfactory: "Adequate presentation",
        needsImprovement: "Poor presentation, many errors"
      }
    ];

    return {
      ...baseAssignment,
      instructions: mockInstructions[baseAssignment.submissionType as keyof typeof mockInstructions] || mockInstructions.code,
      resources: mockResources[baseAssignment.submissionType as keyof typeof mockResources] || mockResources.code,
      rubric: mockRubric
    };
  };

  const assignment: Assignment = location.state?.assignment 
    ? createMockAssignment(location.state.assignment)
    : createMockAssignment({
        id: parseInt(id || "1"),
        title: "Sample Assignment",
        description: "This is a sample assignment for demonstration purposes.",
        course: { code: "CS101", name: "Introduction to Computer Science" },
        dueDate: "2025-07-20",
        createdDate: "2025-07-15",
        maxPoints: 100,
        submissionType: "code",
        status: "pending",
        priority: "medium",
        estimatedTime: "2-4 hours",
        difficulty: "medium"
      });

  const handleSubmissionSubmit = async () => {
    if (!submissionFile) return;

    // Start plagiarism check
    setPlagiarismCheck(true);
    setTimeout(() => {
      setPlagiarismCheck(false);
      const plagiarismScore = Math.random() * 15; // 0-15% similarity
      setPlagiarismResult(plagiarismScore);
      
      if (plagiarismScore > 25) {
        alert("High plagiarism detected! Please review your submission.");
        return;
      }

      // Start AI grading
      setAiGrading(true);
      setTimeout(() => {
        setAiGrading(false);
        
        // Simulate AI grading results
        const grade = Math.floor(Math.random() * 30) + 70; // 70-100 range
        setAiGrade(grade);
        
        // Generate feedback based on grade
        let generatedFeedback = "";
        if (grade >= 90) {
          generatedFeedback = "Excellent work! Your implementation demonstrates strong understanding of BST concepts. Code is well-structured and thoroughly tested.";
        } else if (grade >= 80) {
          generatedFeedback = "Good implementation with minor areas for improvement. Consider adding more edge case handling and documentation.";
        } else if (grade >= 70) {
          generatedFeedback = "Satisfactory work. The basic functionality is correct but needs improvement in code quality and testing.";
        } else {
          generatedFeedback = "Needs significant improvement. Please review the requirements and consider seeking help during office hours.";
        }
        
        setFeedback(generatedFeedback);
        
        setTimeout(() => {
          setShowSubmissionModal(false);
          alert(`Assignment submitted successfully! Grade: ${grade}/100`);
        }, 2000);
      }, 3000);
    }, 2000);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getDaysUntilDue = (dueDate: string) => {
    const now = new Date();
    const due = new Date(dueDate);
    const diffTime = due.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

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

  const getPriorityBadge = (priority: string) => {
    const priorityConfig = {
      high: { variant: "danger", text: "High Priority" },
      medium: { variant: "warning", text: "Medium Priority" },
      low: { variant: "success", text: "Low Priority" }
    };
    const config = priorityConfig[priority as keyof typeof priorityConfig];
    return <Badge bg={config.variant}>{config.text}</Badge>;
  };

  return (
    <>
      <Header />
      <Container className="page-container">
        <Row>
          <Col md={8}>
            {/* Assignment Details */}
            <Card className="mb-4">
              <Card.Header>
                <div className="d-flex justify-content-between align-items-center">
                  <h3 className="mb-0">{assignment.title}</h3>
                  <div>
                    {getStatusBadge(assignment.status)}
                    {getPriorityBadge(assignment.priority)}
                  </div>
                </div>
              </Card.Header>
              <Card.Body>
                <div className="mb-4">
                  <Row>
                    <Col md={6}>
                      <p><strong>Course:</strong> {assignment.course.code} - {assignment.course.name}</p>
                      <p><strong>Due Date:</strong> {formatDate(assignment.dueDate)}</p>
                      <p><strong>Points:</strong> {assignment.maxPoints}</p>
                    </Col>
                    <Col md={6}>
                      <p><strong>Estimated Time:</strong> {assignment.estimatedTime}</p>
                      <p><strong>Difficulty:</strong> {assignment.difficulty}</p>
                      <p><strong>Days Remaining:</strong> {getDaysUntilDue(assignment.dueDate)}</p>
                    </Col>
                  </Row>
                </div>

                <div className="mb-4">
                  <h5>Description</h5>
                  <p>{assignment.description}</p>
                </div>

                <div className="mb-4">
                  <h5>Instructions</h5>
                  <div dangerouslySetInnerHTML={{ __html: assignment.instructions }} />
                </div>

                <div className="mb-4">
                  <h5>Resources</h5>
                  <ul>
                    {assignment.resources && assignment.resources.map((resource, index) => (
                      <li key={index}>{resource}</li>
                    ))}
                  </ul>
                </div>
              </Card.Body>
            </Card>

            {/* Grading Rubric */}
            <Card className="mb-4">
              <Card.Header>
                <h5 className="mb-0">Grading Rubric</h5>
              </Card.Header>
              <Card.Body>
                <div className="table-responsive">
                  <table className="table table-striped">
                    <thead>
                      <tr>
                        <th>Criteria</th>
                        <th>Excellent (90-100)</th>
                        <th>Good (80-89)</th>
                        <th>Satisfactory (70-79)</th>
                        <th>Needs Improvement (0-69)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {assignment.rubric && assignment.rubric.map((row, index) => (
                        <tr key={index}>
                          <td><strong>{row.criteria}</strong></td>
                          <td>{row.excellent}</td>
                          <td>{row.good}</td>
                          <td>{row.satisfactory}</td>
                          <td>{row.needsImprovement}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            {/* Submission Panel */}
            <Card className="mb-4">
              <Card.Header>
                <h5 className="mb-0">Submission</h5>
              </Card.Header>
              <Card.Body>
                <div className="mb-3">
                  <div className="d-flex justify-content-between mb-2">
                    <span>Time Remaining:</span>
                    <span className="text-warning">{getDaysUntilDue(assignment.dueDate)} days</span>
                  </div>
                  <ProgressBar 
                    variant={getDaysUntilDue(assignment.dueDate) > 7 ? "success" : getDaysUntilDue(assignment.dueDate) > 3 ? "warning" : "danger"}
                    now={Math.max(0, Math.min(100, (getDaysUntilDue(assignment.dueDate) / 14) * 100))}
                  />
                </div>

                <div className="mb-3">
                  <p><strong>Submission Type:</strong> {assignment.submissionType}</p>
                  <p><strong>Max Points:</strong> {assignment.maxPoints}</p>
                </div>

                <div className="d-grid gap-2">
                  <Button
                    variant="primary"
                    onClick={() => setShowSubmissionModal(true)}
                    disabled={assignment.status === "submitted" || assignment.status === "graded"}
                  >
                    {assignment.status === "submitted" ? "Already Submitted" : "Submit Assignment"}
                  </Button>
                  <Button
                    variant="outline-secondary"
                    onClick={() => navigate("/assignments")}
                  >
                    Back to Assignments
                  </Button>
                </div>
              </Card.Body>
            </Card>

            {/* Assignment Info */}
            <Card>
              <Card.Header>
                <h5 className="mb-0">Assignment Info</h5>
              </Card.Header>
              <Card.Body>
                <div className="mb-2">
                  <small className="text-muted">Created:</small><br />
                  <span>{formatDate(assignment.createdDate)}</span>
                </div>
                <div className="mb-2">
                  <small className="text-muted">Due:</small><br />
                  <span>{formatDate(assignment.dueDate)}</span>
                </div>
                <div className="mb-2">
                  <small className="text-muted">Status:</small><br />
                  {getStatusBadge(assignment.status)}
                </div>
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
            <h5>{assignment.title}</h5>
            <p className="text-muted">{assignment.course.code} - {assignment.course.name}</p>
            
            <Form>
              <Form.Group className="mb-3">
                <Form.Label>Upload Your Submission</Form.Label>
                <Form.Control
                  type="file"
                  onChange={(e) => setSubmissionFile((e.target as HTMLInputElement).files?.[0] || null)}
                  accept=".zip,.rar,.tar,.gz,.pdf,.doc,.docx"
                />
                <Form.Text className="text-muted">
                  Accepted formats: ZIP, RAR, TAR, PDF, DOC, DOCX (Max size: 50MB)
                </Form.Text>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Submission Comments</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  value={submissionText}
                  onChange={(e) => setSubmissionText(e.target.value)}
                  placeholder="Add any comments about your submission..."
                />
              </Form.Group>

              {plagiarismCheck && (
                <Alert variant="info">
                  <div className="d-flex align-items-center">
                    <div className="spinner-border spinner-border-sm me-2" />
                    <span>Running plagiarism detection...</span>
                  </div>
                </Alert>
              )}

              {plagiarismResult !== null && (
                <Alert variant={plagiarismResult > 25 ? "danger" : "success"}>
                  <i className="fas fa-search me-2"></i>
                  Plagiarism Check: {plagiarismResult.toFixed(1)}% similarity detected
                  {plagiarismResult > 25 && " - Please review your submission"}
                </Alert>
              )}

              {aiGrading && (
                <Alert variant="warning">
                  <div className="d-flex align-items-center">
                    <div className="spinner-border spinner-border-sm me-2" />
                    <span>AI is analyzing and grading your submission...</span>
                  </div>
                </Alert>
              )}

              {aiGrade !== null && (
                <Alert variant="success">
                  <h6>AI Grading Results</h6>
                  <p><strong>Score:</strong> {aiGrade}/100</p>
                  <p><strong>Feedback:</strong> {feedback}</p>
                </Alert>
              )}
            </Form>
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
              {plagiarismCheck ? "Checking Plagiarism..." : aiGrading ? "AI Grading..." : "Submit Assignment"}
            </Button>
          </Modal.Footer>
        </Modal>
      </Container>
    </>
  );
};

export default AssignmentDetail;
