import React, { useState } from 'react';
import { Container, Card, Form, Button, Row, Col, Alert, Badge, InputGroup, Modal } from 'react-bootstrap';
import Header from '../components/Header';

interface Question {
  id: number;
  type: 'multiple-choice' | 'short-answer' | 'essay' | 'code' | 'true-false';
  question: string;
  options?: string[];
  correctAnswer?: string;
  points: number;
  rubric?: string;
}

interface RubricCriteria {
  id: number;
  criteria: string;
  excellent: string;
  good: string;
  satisfactory: string;
  needsImprovement: string;
  points: number;
}

const CreateAssignment: React.FC = () => {
  const [assignmentData, setAssignmentData] = useState({
    title: '',
    description: '',
    course: '',
    type: 'assignment',
    difficulty: 'medium',
    estimatedTime: 60,
    dueDate: '',
    maxAttempts: 1,
    totalPoints: 100,
    instructions: '',
    resources: '',
    enablePlagiarismCheck: true,
    enableAIGrading: false,
    showResultsAfterSubmission: true,
    allowLateSubmission: false,
    latePenalty: 10
  });

  const [questions, setQuestions] = useState<Question[]>([]);
  const [rubricCriteria, setRubricCriteria] = useState<RubricCriteria[]>([]);
  const [currentStep, setCurrentStep] = useState(1);
  const [showQuestionModal, setShowQuestionModal] = useState(false);
  const [showRubricModal, setShowRubricModal] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState<Question | null>(null);
  const [editingRubric, setEditingRubric] = useState<RubricCriteria | null>(null);

  const courses = [
    { code: 'CS201', name: 'Data Structures' },
    { code: 'CS301', name: 'Algorithms' },
    { code: 'CS401', name: 'Database Systems' }
  ];

  const handleInputChange = (field: string, value: any) => {
    setAssignmentData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const addQuestion = () => {
    setEditingQuestion(null);
    setShowQuestionModal(true);
  };

  const saveQuestion = (question: Question) => {
    if (editingQuestion) {
      setQuestions(prev => prev.map(q => q.id === question.id ? question : q));
    } else {
      setQuestions(prev => [...prev, { ...question, id: Date.now() }]);
    }
    setShowQuestionModal(false);
    setEditingQuestion(null);
  };

  const deleteQuestion = (id: number) => {
    setQuestions(prev => prev.filter(q => q.id !== id));
  };

  const addRubricCriteria = () => {
    setEditingRubric(null);
    setShowRubricModal(true);
  };

  const saveRubricCriteria = (criteria: RubricCriteria) => {
    if (editingRubric) {
      setRubricCriteria(prev => prev.map(c => c.id === criteria.id ? criteria : c));
    } else {
      setRubricCriteria(prev => [...prev, { ...criteria, id: Date.now() }]);
    }
    setShowRubricModal(false);
    setEditingRubric(null);
  };

  const deleteRubricCriteria = (id: number) => {
    setRubricCriteria(prev => prev.filter(c => c.id !== id));
  };

  const handleSubmit = () => {
    // Here you would typically send the data to your backend
    console.log('Assignment Data:', assignmentData);
    console.log('Questions:', questions);
    console.log('Rubric Criteria:', rubricCriteria);
    
    alert('Assignment created successfully!');
  };

  const totalQuestionPoints = questions.reduce((sum, q) => sum + q.points, 0);

  return (
    <>
      <Header />
      <Container className="page-container">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2>
            <i className="fas fa-plus-circle me-2 text-primary"></i>
            Create Assignment
          </h2>
          <div>
            <Button variant="outline-secondary" className="me-2">
              <i className="fas fa-save me-1"></i>
              Save Draft
            </Button>
            <Button variant="success" onClick={handleSubmit}>
              <i className="fas fa-check me-1"></i>
              Publish Assignment
            </Button>
          </div>
        </div>

        {/* Step Progress */}
        <Row className="mb-4">
          <Col>
            <div className="d-flex justify-content-center">
              {[1, 2, 3, 4].map(step => (
                <div
                  key={step}
                  className={`p-3 mx-2 rounded-circle ${currentStep >= step ? 'bg-primary text-white' : 'bg-light'}`}
                  style={{ width: '50px', height: '50px', cursor: 'pointer' }}
                  onClick={() => setCurrentStep(step)}
                >
                  <div className="text-center">
                    {step}
                  </div>
                </div>
              ))}
            </div>
            <div className="d-flex justify-content-center mt-2">
              <small className="text-muted">Basic Info → Questions → Rubric → Review</small>
            </div>
          </Col>
        </Row>

        {/* Step 1: Basic Information */}
        {currentStep === 1 && (
          <Card className="shadow-sm">
            <Card.Header>
              <h5 className="mb-0">
                <i className="fas fa-info-circle me-2"></i>
                Basic Information
              </h5>
            </Card.Header>
            <Card.Body>
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Assignment Title*</Form.Label>
                    <Form.Control
                      type="text"
                      value={assignmentData.title}
                      onChange={(e) => handleInputChange('title', e.target.value)}
                      placeholder="Enter assignment title"
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Course*</Form.Label>
                    <Form.Select
                      value={assignmentData.course}
                      onChange={(e) => handleInputChange('course', e.target.value)}
                    >
                      <option value="">Select course</option>
                      {courses.map(course => (
                        <option key={course.code} value={course.code}>
                          {course.code} - {course.name}
                        </option>
                      ))}
                    </Form.Select>
                  </Form.Group>
                </Col>
              </Row>

              <Form.Group className="mb-3">
                <Form.Label>Description*</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  value={assignmentData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  placeholder="Describe the assignment objectives and requirements"
                />
              </Form.Group>

              <Row>
                <Col md={4}>
                  <Form.Group className="mb-3">
                    <Form.Label>Type</Form.Label>
                    <Form.Select
                      value={assignmentData.type}
                      onChange={(e) => handleInputChange('type', e.target.value)}
                    >
                      <option value="assignment">Assignment</option>
                      <option value="quiz">Quiz</option>
                      <option value="exam">Exam</option>
                      <option value="project">Project</option>
                      <option value="lab">Lab</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
                <Col md={4}>
                  <Form.Group className="mb-3">
                    <Form.Label>Difficulty</Form.Label>
                    <Form.Select
                      value={assignmentData.difficulty}
                      onChange={(e) => handleInputChange('difficulty', e.target.value)}
                    >
                      <option value="easy">Easy</option>
                      <option value="medium">Medium</option>
                      <option value="hard">Hard</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
                <Col md={4}>
                  <Form.Group className="mb-3">
                    <Form.Label>Estimated Time (minutes)</Form.Label>
                    <Form.Control
                      type="number"
                      value={assignmentData.estimatedTime}
                      onChange={(e) => handleInputChange('estimatedTime', parseInt(e.target.value))}
                      min="1"
                    />
                  </Form.Group>
                </Col>
              </Row>

              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Due Date*</Form.Label>
                    <Form.Control
                      type="datetime-local"
                      value={assignmentData.dueDate}
                      onChange={(e) => handleInputChange('dueDate', e.target.value)}
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Max Attempts</Form.Label>
                    <Form.Control
                      type="number"
                      value={assignmentData.maxAttempts}
                      onChange={(e) => handleInputChange('maxAttempts', parseInt(e.target.value))}
                      min="1"
                    />
                  </Form.Group>
                </Col>
              </Row>

              <Form.Group className="mb-3">
                <Form.Label>Instructions</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={4}
                  value={assignmentData.instructions}
                  onChange={(e) => handleInputChange('instructions', e.target.value)}
                  placeholder="Detailed instructions for students"
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Resources & Materials</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  value={assignmentData.resources}
                  onChange={(e) => handleInputChange('resources', e.target.value)}
                  placeholder="List any required resources, textbooks, or materials"
                />
              </Form.Group>

              <Row>
                <Col md={6}>
                  <Form.Check
                    type="checkbox"
                    label="Enable Plagiarism Check"
                    checked={assignmentData.enablePlagiarismCheck}
                    onChange={(e) => handleInputChange('enablePlagiarismCheck', e.target.checked)}
                    className="mb-2"
                  />
                  <Form.Check
                    type="checkbox"
                    label="Enable AI Grading"
                    checked={assignmentData.enableAIGrading}
                    onChange={(e) => handleInputChange('enableAIGrading', e.target.checked)}
                    className="mb-2"
                  />
                  <Form.Check
                    type="checkbox"
                    label="Show Results After Submission"
                    checked={assignmentData.showResultsAfterSubmission}
                    onChange={(e) => handleInputChange('showResultsAfterSubmission', e.target.checked)}
                    className="mb-2"
                  />
                </Col>
                <Col md={6}>
                  <Form.Check
                    type="checkbox"
                    label="Allow Late Submission"
                    checked={assignmentData.allowLateSubmission}
                    onChange={(e) => handleInputChange('allowLateSubmission', e.target.checked)}
                    className="mb-2"
                  />
                  {assignmentData.allowLateSubmission && (
                    <Form.Group className="mb-3">
                      <Form.Label>Late Penalty (%)</Form.Label>
                      <Form.Control
                        type="number"
                        value={assignmentData.latePenalty}
                        onChange={(e) => handleInputChange('latePenalty', parseInt(e.target.value))}
                        min="0"
                        max="100"
                      />
                    </Form.Group>
                  )}
                </Col>
              </Row>
            </Card.Body>
          </Card>
        )}

        {/* Step 2: Questions */}
        {currentStep === 2 && (
          <Card className="shadow-sm">
            <Card.Header className="d-flex justify-content-between align-items-center">
              <h5 className="mb-0">
                <i className="fas fa-question-circle me-2"></i>
                Questions ({questions.length})
              </h5>
              <div>
                <Badge bg="info" className="me-2">
                  Total Points: {totalQuestionPoints}
                </Badge>
                <Button variant="primary" onClick={addQuestion}>
                  <i className="fas fa-plus me-1"></i>
                  Add Question
                </Button>
              </div>
            </Card.Header>
            <Card.Body>
              {questions.length === 0 ? (
                <Alert variant="info">
                  <i className="fas fa-info-circle me-2"></i>
                  No questions added yet. Click "Add Question" to get started.
                </Alert>
              ) : (
                <div className="space-y-3">
                  {questions.map((question, index) => (
                    <Card key={question.id} className="border-left-primary">
                      <Card.Body>
                        <div className="d-flex justify-content-between align-items-start">
                          <div className="flex-grow-1">
                            <h6>
                              Question {index + 1}
                              <Badge bg="secondary" className="ms-2">
                                {question.type}
                              </Badge>
                              <Badge bg="success" className="ms-2">
                                {question.points} pts
                              </Badge>
                            </h6>
                            <p className="mb-2">{question.question}</p>
                            {question.options && (
                              <div className="ms-3">
                                {question.options.map((option, optIndex) => (
                                  <div key={optIndex} className="text-muted small">
                                    {String.fromCharCode(65 + optIndex)}. {option}
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                          <div>
                            <Button
                              variant="outline-primary"
                              size="sm"
                              className="me-2"
                              onClick={() => {
                                setEditingQuestion(question);
                                setShowQuestionModal(true);
                              }}
                            >
                              <i className="fas fa-edit"></i>
                            </Button>
                            <Button
                              variant="outline-danger"
                              size="sm"
                              onClick={() => deleteQuestion(question.id)}
                            >
                              <i className="fas fa-trash"></i>
                            </Button>
                          </div>
                        </div>
                      </Card.Body>
                    </Card>
                  ))}
                </div>
              )}
            </Card.Body>
          </Card>
        )}

        {/* Step 3: Rubric */}
        {currentStep === 3 && (
          <Card className="shadow-sm">
            <Card.Header className="d-flex justify-content-between align-items-center">
              <h5 className="mb-0">
                <i className="fas fa-list-check me-2"></i>
                Grading Rubric ({rubricCriteria.length})
              </h5>
              <Button variant="primary" onClick={addRubricCriteria}>
                <i className="fas fa-plus me-1"></i>
                Add Criteria
              </Button>
            </Card.Header>
            <Card.Body>
              {rubricCriteria.length === 0 ? (
                <Alert variant="info">
                  <i className="fas fa-info-circle me-2"></i>
                  No rubric criteria added yet. Click "Add Criteria" to define grading standards.
                </Alert>
              ) : (
                <div className="table-responsive">
                  <table className="table table-striped">
                    <thead>
                      <tr>
                        <th>Criteria</th>
                        <th>Excellent</th>
                        <th>Good</th>
                        <th>Satisfactory</th>
                        <th>Needs Improvement</th>
                        <th>Points</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {rubricCriteria.map((criteria) => (
                        <tr key={criteria.id}>
                          <td><strong>{criteria.criteria}</strong></td>
                          <td>{criteria.excellent}</td>
                          <td>{criteria.good}</td>
                          <td>{criteria.satisfactory}</td>
                          <td>{criteria.needsImprovement}</td>
                          <td><Badge bg="success">{criteria.points}</Badge></td>
                          <td>
                            <Button
                              variant="outline-primary"
                              size="sm"
                              className="me-2"
                              onClick={() => {
                                setEditingRubric(criteria);
                                setShowRubricModal(true);
                              }}
                            >
                              <i className="fas fa-edit"></i>
                            </Button>
                            <Button
                              variant="outline-danger"
                              size="sm"
                              onClick={() => deleteRubricCriteria(criteria.id)}
                            >
                              <i className="fas fa-trash"></i>
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </Card.Body>
          </Card>
        )}

        {/* Step 4: Review */}
        {currentStep === 4 && (
          <Card className="shadow-sm">
            <Card.Header>
              <h5 className="mb-0">
                <i className="fas fa-eye me-2"></i>
                Review Assignment
              </h5>
            </Card.Header>
            <Card.Body>
              <Alert variant="success">
                <i className="fas fa-check-circle me-2"></i>
                Assignment is ready to publish! Review the details below.
              </Alert>
              
              <Row>
                <Col md={6}>
                  <h6>Basic Information</h6>
                  <p><strong>Title:</strong> {assignmentData.title}</p>
                  <p><strong>Course:</strong> {assignmentData.course}</p>
                  <p><strong>Type:</strong> {assignmentData.type}</p>
                  <p><strong>Difficulty:</strong> {assignmentData.difficulty}</p>
                  <p><strong>Due Date:</strong> {assignmentData.dueDate}</p>
                </Col>
                <Col md={6}>
                  <h6>Configuration</h6>
                  <p><strong>Questions:</strong> {questions.length}</p>
                  <p><strong>Total Points:</strong> {totalQuestionPoints}</p>
                  <p><strong>Rubric Criteria:</strong> {rubricCriteria.length}</p>
                  <p><strong>Plagiarism Check:</strong> {assignmentData.enablePlagiarismCheck ? 'Yes' : 'No'}</p>
                  <p><strong>AI Grading:</strong> {assignmentData.enableAIGrading ? 'Yes' : 'No'}</p>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        )}

        {/* Navigation Buttons */}
        <div className="d-flex justify-content-between mt-4">
          <Button
            variant="outline-secondary"
            onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
            disabled={currentStep === 1}
          >
            <i className="fas fa-arrow-left me-1"></i>
            Previous
          </Button>
          <Button
            variant="primary"
            onClick={() => setCurrentStep(Math.min(4, currentStep + 1))}
            disabled={currentStep === 4}
          >
            Next
            <i className="fas fa-arrow-right ms-1"></i>
          </Button>
        </div>
      </Container>

      {/* Question Modal */}
      <QuestionModal
        show={showQuestionModal}
        onHide={() => setShowQuestionModal(false)}
        question={editingQuestion}
        onSave={saveQuestion}
      />

      {/* Rubric Modal */}
      <RubricModal
        show={showRubricModal}
        onHide={() => setShowRubricModal(false)}
        criteria={editingRubric}
        onSave={saveRubricCriteria}
      />
    </>
  );
};

// Question Modal Component
const QuestionModal: React.FC<{
  show: boolean;
  onHide: () => void;
  question: Question | null;
  onSave: (question: Question) => void;
}> = ({ show, onHide, question, onSave }) => {
  const [questionData, setQuestionData] = useState<Question>({
    id: 0,
    type: 'multiple-choice',
    question: '',
    options: ['', '', '', ''],
    correctAnswer: '',
    points: 10,
    rubric: ''
  });

  React.useEffect(() => {
    if (question) {
      setQuestionData(question);
    } else {
      setQuestionData({
        id: 0,
        type: 'multiple-choice',
        question: '',
        options: ['', '', '', ''],
        correctAnswer: '',
        points: 10,
        rubric: ''
      });
    }
  }, [question]);

  const handleSave = () => {
    onSave(questionData);
  };

  return (
    <Modal show={show} onHide={onHide} size="lg">
      <Modal.Header closeButton>
        <Modal.Title>
          {question ? 'Edit Question' : 'Add Question'}
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          <Row>
            <Col md={8}>
              <Form.Group className="mb-3">
                <Form.Label>Question Type</Form.Label>
                <Form.Select
                  value={questionData.type}
                  onChange={(e) => setQuestionData(prev => ({ ...prev, type: e.target.value as any }))}
                >
                  <option value="multiple-choice">Multiple Choice</option>
                  <option value="true-false">True/False</option>
                  <option value="short-answer">Short Answer</option>
                  <option value="essay">Essay</option>
                  <option value="code">Code</option>
                </Form.Select>
              </Form.Group>
            </Col>
            <Col md={4}>
              <Form.Group className="mb-3">
                <Form.Label>Points</Form.Label>
                <Form.Control
                  type="number"
                  value={questionData.points}
                  onChange={(e) => setQuestionData(prev => ({ ...prev, points: parseInt(e.target.value) }))}
                  min="1"
                />
              </Form.Group>
            </Col>
          </Row>

          <Form.Group className="mb-3">
            <Form.Label>Question</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              value={questionData.question}
              onChange={(e) => setQuestionData(prev => ({ ...prev, question: e.target.value }))}
              placeholder="Enter your question here"
            />
          </Form.Group>

          {questionData.type === 'multiple-choice' && (
            <>
              <Form.Group className="mb-3">
                <Form.Label>Options</Form.Label>
                {questionData.options?.map((option, index) => (
                  <InputGroup key={index} className="mb-2">
                    <InputGroup.Text>{String.fromCharCode(65 + index)}</InputGroup.Text>
                    <Form.Control
                      value={option}
                      onChange={(e) => {
                        const newOptions = [...(questionData.options || [])];
                        newOptions[index] = e.target.value;
                        setQuestionData(prev => ({ ...prev, options: newOptions }));
                      }}
                      placeholder={`Option ${String.fromCharCode(65 + index)}`}
                    />
                  </InputGroup>
                ))}
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Correct Answer</Form.Label>
                <Form.Select
                  value={questionData.correctAnswer}
                  onChange={(e) => setQuestionData(prev => ({ ...prev, correctAnswer: e.target.value }))}
                >
                  <option value="">Select correct answer</option>
                  {questionData.options?.map((option, index) => (
                    <option key={index} value={String.fromCharCode(65 + index)}>
                      {String.fromCharCode(65 + index)} - {option}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>
            </>
          )}

          {questionData.type === 'true-false' && (
            <Form.Group className="mb-3">
              <Form.Label>Correct Answer</Form.Label>
              <Form.Select
                value={questionData.correctAnswer}
                onChange={(e) => setQuestionData(prev => ({ ...prev, correctAnswer: e.target.value }))}
              >
                <option value="">Select correct answer</option>
                <option value="true">True</option>
                <option value="false">False</option>
              </Form.Select>
            </Form.Group>
          )}

          <Form.Group className="mb-3">
            <Form.Label>Grading Rubric (Optional)</Form.Label>
            <Form.Control
              as="textarea"
              rows={2}
              value={questionData.rubric}
              onChange={(e) => setQuestionData(prev => ({ ...prev, rubric: e.target.value }))}
              placeholder="Describe grading criteria for this question"
            />
          </Form.Group>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>
          Cancel
        </Button>
        <Button variant="primary" onClick={handleSave}>
          Save Question
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

// Rubric Modal Component
const RubricModal: React.FC<{
  show: boolean;
  onHide: () => void;
  criteria: RubricCriteria | null;
  onSave: (criteria: RubricCriteria) => void;
}> = ({ show, onHide, criteria, onSave }) => {
  const [criteriaData, setCriteriaData] = useState<RubricCriteria>({
    id: 0,
    criteria: '',
    excellent: '',
    good: '',
    satisfactory: '',
    needsImprovement: '',
    points: 10
  });

  React.useEffect(() => {
    if (criteria) {
      setCriteriaData(criteria);
    } else {
      setCriteriaData({
        id: 0,
        criteria: '',
        excellent: '',
        good: '',
        satisfactory: '',
        needsImprovement: '',
        points: 10
      });
    }
  }, [criteria]);

  const handleSave = () => {
    onSave(criteriaData);
  };

  return (
    <Modal show={show} onHide={onHide} size="lg">
      <Modal.Header closeButton>
        <Modal.Title>
          {criteria ? 'Edit Rubric Criteria' : 'Add Rubric Criteria'}
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          <Row>
            <Col md={8}>
              <Form.Group className="mb-3">
                <Form.Label>Criteria</Form.Label>
                <Form.Control
                  type="text"
                  value={criteriaData.criteria}
                  onChange={(e) => setCriteriaData(prev => ({ ...prev, criteria: e.target.value }))}
                  placeholder="e.g., Code Quality, Problem Solving, etc."
                />
              </Form.Group>
            </Col>
            <Col md={4}>
              <Form.Group className="mb-3">
                <Form.Label>Max Points</Form.Label>
                <Form.Control
                  type="number"
                  value={criteriaData.points}
                  onChange={(e) => setCriteriaData(prev => ({ ...prev, points: parseInt(e.target.value) }))}
                  min="1"
                />
              </Form.Group>
            </Col>
          </Row>

          <Form.Group className="mb-3">
            <Form.Label>Excellent Performance</Form.Label>
            <Form.Control
              as="textarea"
              rows={2}
              value={criteriaData.excellent}
              onChange={(e) => setCriteriaData(prev => ({ ...prev, excellent: e.target.value }))}
              placeholder="Describe excellent performance for this criteria"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Good Performance</Form.Label>
            <Form.Control
              as="textarea"
              rows={2}
              value={criteriaData.good}
              onChange={(e) => setCriteriaData(prev => ({ ...prev, good: e.target.value }))}
              placeholder="Describe good performance for this criteria"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Satisfactory Performance</Form.Label>
            <Form.Control
              as="textarea"
              rows={2}
              value={criteriaData.satisfactory}
              onChange={(e) => setCriteriaData(prev => ({ ...prev, satisfactory: e.target.value }))}
              placeholder="Describe satisfactory performance for this criteria"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Needs Improvement</Form.Label>
            <Form.Control
              as="textarea"
              rows={2}
              value={criteriaData.needsImprovement}
              onChange={(e) => setCriteriaData(prev => ({ ...prev, needsImprovement: e.target.value }))}
              placeholder="Describe what needs improvement for this criteria"
            />
          </Form.Group>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>
          Cancel
        </Button>
        <Button variant="primary" onClick={handleSave}>
          Save Criteria
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default CreateAssignment;
