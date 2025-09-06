import React, { useEffect } from "react";
import { Container, Card, Row, Col, ProgressBar, Badge, Alert } from "react-bootstrap";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import type { RootState } from "../redux/store";
import Header from "../components/Header";

import { CourseChart } from "../components/charts/CourseChart";
import PanctuationChart from "../components/charts/PanctuationChart";
import { PerfomanceChart } from "../components/charts/PerfomanceChart";
import { RadarChart } from "../components/charts/RadarChart";

const Dashboard: React.FC = () => {
  const user = useSelector((state: RootState) => state.auth.user);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate("/login");
    } else if (user.user?.user_type === "lecturer") {
      navigate("/lecturer-dashboard");
    } else if (user.user?.user_type === "student") {
      navigate("/student-dashboard");
    }
  }, [user, navigate]);

  return (
    <>
      <Header />
      <Container className="main-content my-3">
        <h2 className="mb-4">Dashboard</h2>
        
        {/* Learning Summary Section */}
        <Row className="mb-4">
          <Col md={4}>
            <Card className="h-100 border-primary">
              <Card.Body>
                <Card.Title className="text-primary">
                  <i className="fas fa-clock me-2"></i>
                  Study Time This Week
                </Card.Title>
                <h3 className="text-primary">24.5 hours</h3>
                <ProgressBar variant="primary" now={75} className="mb-2" />
                <small className="text-muted">
                  Target: 32 hours/week
                </small>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="h-100 border-success">
              <Card.Body>
                <Card.Title className="text-success">
                  <i className="fas fa-trophy me-2"></i>
                  Assignments Completed
                </Card.Title>
                <h3 className="text-success">12/15</h3>
                <ProgressBar variant="success" now={80} className="mb-2" />
                <small className="text-muted">
                  3 assignments remaining
                </small>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="h-100 border-warning">
              <Card.Body>
                <Card.Title className="text-warning">
                  <i className="fas fa-star me-2"></i>
                  Overall Performance
                </Card.Title>
                <h3 className="text-warning">85%</h3>
                <ProgressBar variant="warning" now={85} className="mb-2" />
                <small className="text-muted">
                  Above average performance
                </small>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Quick Actions */}
        <Row className="mb-4">
          <Col>
            <Card>
              <Card.Body>
                <Card.Title>Quick Actions</Card.Title>
                <div className="d-flex gap-2 flex-wrap">
                  <Badge bg="primary" className="p-2">
                    <i className="fas fa-book me-1"></i>
                    Continue Learning
                  </Badge>
                  <Badge bg="success" className="p-2">
                    <i className="fas fa-tasks me-1"></i>
                    View Assignments
                  </Badge>
                  <Badge bg="warning" className="p-2">
                    <i className="fas fa-chart-line me-1"></i>
                    View Progress
                  </Badge>
                  <Badge bg="info" className="p-2">
                    <i className="fas fa-calendar me-1"></i>
                    Schedule Study
                  </Badge>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Learning Insights */}
        <Row className="mb-4">
          <Col>
            <Alert variant="info" className="mb-0">
              <Alert.Heading>
                <i className="fas fa-lightbulb me-2"></i>
                Learning Insights
              </Alert.Heading>
              <p className="mb-2">
                <strong>Great progress this week!</strong> You've completed 80% of your assignments and maintained consistent study habits.
              </p>
              <p className="mb-0">
                <strong>Recommendation:</strong> Focus on Data Structures topics - your performance in this area can be improved with 2-3 more hours of practice.
              </p>
            </Alert>
          </Col>
        </Row>

        {/* Analytics Charts */}
        <h4 className="mb-3">Analytics Overview</h4>
        <Row xs={1} md={2} xl={4} className="g-4">
          <Col>
            <Card className="h-100">
              <Card.Body>
                <Card.Title>Line Chart</Card.Title>
                <div style={{ height: "200px" }}>
                  <CourseChart />
                </div>
              </Card.Body>
            </Card>
          </Col>
          <Col>
            <Card className="h-100">
              <Card.Body>
                <Card.Title>Radar Chart</Card.Title>
                <div style={{ height: "200px" }}>
                  <RadarChart />
                </div>
              </Card.Body>
            </Card>
          </Col>
          <Col>
            <Card className="h-100">
              <Card.Body>
                <Card.Title>Doughnut Chart</Card.Title>
                <div style={{ height: "200px" }}>
                  <PanctuationChart />
                </div>
              </Card.Body>
            </Card>
          </Col>
          <Col>
            <Card className="h-100">
              <Card.Body>
                <Card.Title>Polar Area Chart</Card.Title>
                <div style={{ height: "200px" }}>
                  <PerfomanceChart />
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default Dashboard;
