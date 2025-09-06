import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "../redux/store";
import { 
  fetchStudentDashboardData,
  clearError 
} from "../redux/studentDashboardSlice";
import Header from "../components/Header";
import { Container, Card, Row, Col, ProgressBar, Badge, Alert, Spinner } from "react-bootstrap";
import { CourseChart } from "../components/charts/CourseChart";
import PanctuationChart from "../components/charts/PanctuationChart";
import { PerfomanceChart } from "../components/charts/PerfomanceChart";
import { RadarChart } from "../components/charts/RadarChart";

const StudentDashboard: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { 
    performance,
    engagement,
    learningInsights,
    studySessions,
    loading,
    error 
  } = useSelector((state: RootState) => state.studentDashboard);

  useEffect(() => {
    dispatch(fetchStudentDashboardData());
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
      <Container className="main-content my-3">
        {error && (
          <Alert variant="danger" dismissible onClose={() => dispatch(clearError())}>
            {error}
          </Alert>
        )}
        
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="mb-0">
            <i className="fas fa-chart-line me-2 text-primary"></i>
            Student Dashboard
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
        
        {/* Learning Summary Section */}
        <Row className="mb-4">
          <Col md={4}>
            <Card 
              className="h-100 border-primary shadow-sm"
              style={cardHoverStyle}
              onMouseEnter={(e) => Object.assign(e.currentTarget.style, cardHoverEffectStyle)}
              onMouseLeave={(e) => Object.assign(e.currentTarget.style, cardHoverStyle)}
            >
              <Card.Body className="text-center">
                <div className="mb-3">
                  <i className="fas fa-clock text-primary" style={{ fontSize: '2.5rem' }}></i>
                </div>
                <Card.Title className="text-primary">
                  Study Time This Week
                </Card.Title>
                <h3 className="text-primary mb-3">{performance?.studyTimeThisWeek || 0}h</h3>
                <small className="text-muted">
                  Target: {performance?.targetStudyHours || 0}h per week
                </small>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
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
                  Assignments Due
                </Card.Title>
                <h3 className="text-warning mb-3">{(performance?.totalAssignments || 0) - (performance?.assignmentsCompleted || 0)}</h3>
                <small className="text-muted">
                  Within next 7 days
                </small>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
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
                  Overall Average
                </Card.Title>
                <h3 className="text-success mb-3">{performance?.averageGrade || 0}%</h3>
                <small className="text-muted">
                  Across all courses
                </small>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Student Alerts */}
        {learningInsights.length > 0 && (
          <Row className="mb-4">
            <Col>
              <Card className="border-warning">
                <Card.Header className="bg-warning text-dark">
                  <i className="fas fa-exclamation-triangle me-2"></i>
                  <strong>Learning Insights</strong>
                </Card.Header>
                <Card.Body>
                  {learningInsights.map((insight, index) => (
                    <Alert key={index} variant={insight.type === 'warning' ? 'warning' : 'info'} className="mb-2">
                      <div className="d-flex justify-content-between align-items-center">
                        <div>
                          <strong>{insight.title}</strong>
                          <div>{insight.message}</div>
                        </div>
                        <Badge bg={insight.priority === 'high' ? 'danger' : insight.priority === 'medium' ? 'warning' : 'info'}>
                          {insight.priority.toUpperCase()}
                        </Badge>
                      </div>
                    </Alert>
                  ))}
                </Card.Body>
              </Card>
            </Col>
          </Row>
        )}

        {/* Recent Study Sessions and Learning Insights */}
        <Row className="mb-4">
          <Col md={8}>
            <Card className="shadow-sm">
              <Card.Header>
                <i className="fas fa-tasks me-2"></i>
                <strong>Recent Study Sessions</strong>
              </Card.Header>
              <Card.Body>
                {studySessions.slice(0, 5).map((session, index) => (
                  <div key={index} className="border-bottom py-3">
                    <div className="d-flex justify-content-between align-items-start">
                      <div>
                        <h6 className="mb-1">{session.course || 'General Study'}</h6>
                        <small className="text-muted">{session.date} - {session.hoursStudied}h</small>
                      </div>
                      <div className="text-end">
                        <Badge bg={session.sessionType === 'assignment' ? 'primary' : session.sessionType === 'practice' ? 'success' : 'info'}>
                          {session.sessionType.toUpperCase()}
                        </Badge>
                      </div>
                    </div>
                    <div className="mt-2">
                      <small className="text-muted">{session.topicsCovered}</small>
                    </div>
                  </div>
                ))}
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="shadow-sm">
              <Card.Header>
                <i className="fas fa-lightbulb me-2"></i>
                <strong>Learning Tips</strong>
              </Card.Header>
              <Card.Body>
                {learningInsights.filter(insight => insight.type === 'tip' || insight.type === 'recommendation').slice(0, 3).map((insight, index) => (
                  <div key={index} className="mb-3 p-3 border rounded">
                    <div className="d-flex justify-content-between mb-1">
                      <strong>{insight.title}</strong>
                      <Badge bg={insight.type === 'tip' ? 'info' : 'success'}>
                        {insight.type.toUpperCase()}
                      </Badge>
                    </div>
                    <div className="text-muted small">{insight.message}</div>
                    {insight.relatedCourse && (
                      <div className="text-muted small mt-1">Course: {insight.relatedCourse}</div>
                    )}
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
            Analytics Overview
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
                    Progress Tracking
                  </Card.Title>
                  <div style={{ height: "200px" }}>
                    <CourseChart />
                  </div>
                  <div className="mt-3 p-2 bg-light rounded">
                    <small className="text-muted">
                      <strong>Shows:</strong> Your learning progress across courses over time.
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
                    Skills Radar
                  </Card.Title>
                  <div style={{ height: "200px" }}>
                    <RadarChart />
                  </div>
                  <div className="mt-3 p-2 bg-light rounded">
                    <small className="text-muted">
                      <strong>Shows:</strong> Your competency levels across different skill areas.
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
                      <strong>Shows:</strong> Distribution of your grades across all assignments.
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
                    Performance Metrics
                  </Card.Title>
                  <div style={{ height: "200px" }}>
                    <PerfomanceChart />
                  </div>
                  <div className="mt-3 p-2 bg-light rounded">
                    <small className="text-muted">
                      <strong>Shows:</strong> Overall performance metrics and completion rates.
                    </small>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </div>

        {/* Performance Summary */}
        <Row className="mb-4">
          <Col>
            <Card className="shadow-sm">
              <Card.Header>
                <i className="fas fa-chart-line me-2"></i>
                <strong>Performance Summary</strong>
              </Card.Header>
              <Card.Body>
                <Row>
                  <Col md={6} className="mb-3">
                    <Card className="border-primary h-100">
                      <Card.Body>
                        <h5 className="mb-3 text-primary">Study Progress</h5>
                        <div className="mb-2">
                          <div className="d-flex justify-content-between">
                            <span>Weekly Study Time:</span>
                            <span className="text-primary">{performance?.studyTimeThisWeek || 0}h / {performance?.targetStudyHours || 0}h</span>
                          </div>
                          <ProgressBar 
                            variant="primary" 
                            now={performance ? (performance.studyTimeThisWeek / performance.targetStudyHours) * 100 : 0} 
                            className="mt-1" 
                          />
                        </div>
                        <div className="mb-2">
                          <div className="d-flex justify-content-between">
                            <span>Assignments:</span>
                            <span className="text-success">{performance?.assignmentsCompleted || 0} / {performance?.totalAssignments || 0}</span>
                          </div>
                          <ProgressBar 
                            variant="success" 
                            now={performance ? (performance.assignmentsCompleted / performance.totalAssignments) * 100 : 0} 
                            className="mt-1" 
                          />
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>
                  <Col md={6} className="mb-3">
                    <Card className="border-success h-100">
                      <Card.Body>
                        <h5 className="mb-3 text-success">Engagement Metrics</h5>
                        <div className="mb-2">
                          <div className="d-flex justify-content-between">
                            <span>Current Streak:</span>
                            <span className="text-primary">{engagement?.currentStreak || 0} days</span>
                          </div>
                        </div>
                        <div className="mb-2">
                          <div className="d-flex justify-content-between">
                            <span>Longest Streak:</span>
                            <span className="text-success">{engagement?.longestStreak || 0} days</span>
                          </div>
                        </div>
                        <div className="mb-2">
                          <div className="d-flex justify-content-between">
                            <span>Badges Earned:</span>
                            <span className="text-warning">{engagement?.badgesEarned || 0} / {engagement?.totalBadgesAvailable || 0}</span>
                          </div>
                          <ProgressBar 
                            variant="warning" 
                            now={engagement ? (engagement.badgesEarned / engagement.totalBadgesAvailable) * 100 : 0} 
                            className="mt-1" 
                          />
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>
                </Row>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default StudentDashboard;