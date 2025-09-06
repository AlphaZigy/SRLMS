import React, { useState } from 'react';
import { Container, Card, Row, Col, Badge, Button, Modal, Form, Alert, ListGroup } from 'react-bootstrap';
import Header from '../components/Header';

interface Notification {
  id: number;
  type: 'assignment' | 'student' | 'system' | 'grade';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  priority: 'low' | 'medium' | 'high';
  actionRequired?: boolean;
  relatedStudent?: string;
  relatedCourse?: string;
}

const LecturerNotifications: React.FC = () => {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: 1,
      type: 'student',
      title: 'Student Needs Attention',
      message: 'Alex Brown has missed 3 consecutive assignments in CS201 and may need additional support.',
      timestamp: '2 hours ago',
      read: false,
      priority: 'high',
      actionRequired: true,
      relatedStudent: 'Alex Brown',
      relatedCourse: 'CS201'
    },
    {
      id: 2,
      type: 'assignment',
      title: 'Assignment Submissions Due',
      message: 'Tree Traversal assignment for CS201 is due today. 12 students have not submitted yet.',
      timestamp: '4 hours ago',
      read: false,
      priority: 'high',
      actionRequired: true,
      relatedCourse: 'CS201'
    },
    {
      id: 3,
      type: 'grade',
      title: 'Grading Reminder',
      message: 'You have 25 assignments waiting to be graded across all courses.',
      timestamp: '6 hours ago',
      read: true,
      priority: 'medium',
      actionRequired: true
    },
    {
      id: 4,
      type: 'student',
      title: 'Student Performance Alert',
      message: 'Emily Davis\'s grades in CS301 have declined significantly over the past 3 assignments.',
      timestamp: '1 day ago',
      read: false,
      priority: 'medium',
      actionRequired: true,
      relatedStudent: 'Emily Davis',
      relatedCourse: 'CS301'
    },
    {
      id: 5,
      type: 'system',
      title: 'Course Analytics Available',
      message: 'New analytics report for CS401 is ready for review.',
      timestamp: '1 day ago',
      read: true,
      priority: 'low',
      actionRequired: false,
      relatedCourse: 'CS401'
    },
    {
      id: 6,
      type: 'assignment',
      title: 'Late Submissions Received',
      message: '3 students submitted Database Design assignment after the deadline.',
      timestamp: '2 days ago',
      read: true,
      priority: 'low',
      actionRequired: false,
      relatedCourse: 'CS401'
    }
  ]);

  const [selectedNotification, setSelectedNotification] = useState<Notification | null>(null);
  const [showNotificationModal, setShowNotificationModal] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [filterType, setFilterType] = useState<string>('all');
  const [filterPriority, setFilterPriority] = useState<string>('all');
  const [newNotification, setNewNotification] = useState({
    title: '',
    message: '',
    type: 'system' as const,
    priority: 'medium' as const,
    targetStudents: [] as string[]
  });

  const filteredNotifications = notifications.filter(notification => {
    const matchesType = filterType === 'all' || notification.type === filterType;
    const matchesPriority = filterPriority === 'all' || notification.priority === filterPriority;
    return matchesType && matchesPriority;
  });

  const unreadCount = notifications.filter(n => !n.read).length;
  const highPriorityCount = notifications.filter(n => n.priority === 'high' && !n.read).length;
  const actionRequiredCount = notifications.filter(n => n.actionRequired && !n.read).length;

  const getTypeIcon = (type: string) => {
    const icons = {
      'assignment': 'fas fa-tasks',
      'student': 'fas fa-user-graduate',
      'system': 'fas fa-cog',
      'grade': 'fas fa-star'
    };
    return icons[type as keyof typeof icons] || 'fas fa-bell';
  };

  const getTypeBadge = (type: string) => {
    const variants = {
      'assignment': 'primary',
      'student': 'warning',
      'system': 'info',
      'grade': 'success'
    };
    return <Badge bg={variants[type as keyof typeof variants]}>{type.toUpperCase()}</Badge>;
  };

  const getPriorityBadge = (priority: string) => {
    const variants = {
      'low': 'success',
      'medium': 'warning',
      'high': 'danger'
    };
    return <Badge bg={variants[priority as keyof typeof variants]}>{priority.toUpperCase()}</Badge>;
  };

  const handleNotificationClick = (notification: Notification) => {
    setSelectedNotification(notification);
    setShowNotificationModal(true);
    
    // Mark as read
    setNotifications(prev => 
      prev.map(n => n.id === notification.id ? { ...n, read: true } : n)
    );
  };

  const handleMarkAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const handleDeleteNotification = (id: number) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const handleCreateNotification = () => {
    const notification: Notification = {
      id: Date.now(),
      type: newNotification.type,
      title: newNotification.title,
      message: newNotification.message,
      timestamp: 'Just now',
      read: false,
      priority: newNotification.priority,
      actionRequired: false
    };

    setNotifications(prev => [notification, ...prev]);
    setShowCreateModal(false);
    setNewNotification({
      title: '',
      message: '',
      type: 'system',
      priority: 'medium',
      targetStudents: []
    });
  };

  return (
    <>
      <Header />
      <Container className="page-container">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2>
            <i className="fas fa-bell me-2 text-primary"></i>
            Notifications
          </h2>
          <div>
            <Button variant="outline-secondary" className="me-2" onClick={handleMarkAllAsRead}>
              <i className="fas fa-check-double me-1"></i>
              Mark All Read
            </Button>
            <Button variant="primary" onClick={() => setShowCreateModal(true)}>
              <i className="fas fa-plus me-1"></i>
              Create Notification
            </Button>
          </div>
        </div>

        {/* Statistics Cards */}
        <Row className="mb-4">
          <Col md={3}>
            <Card className="text-center border-primary">
              <Card.Body>
                <i className="fas fa-bell text-primary" style={{ fontSize: '2rem' }}></i>
                <h4 className="mt-2 mb-0">{notifications.length}</h4>
                <small className="text-muted">Total Notifications</small>
              </Card.Body>
            </Card>
          </Col>
          <Col md={3}>
            <Card className="text-center border-warning">
              <Card.Body>
                <i className="fas fa-envelope text-warning" style={{ fontSize: '2rem' }}></i>
                <h4 className="mt-2 mb-0">{unreadCount}</h4>
                <small className="text-muted">Unread</small>
              </Card.Body>
            </Card>
          </Col>
          <Col md={3}>
            <Card className="text-center border-danger">
              <Card.Body>
                <i className="fas fa-exclamation-triangle text-danger" style={{ fontSize: '2rem' }}></i>
                <h4 className="mt-2 mb-0">{highPriorityCount}</h4>
                <small className="text-muted">High Priority</small>
              </Card.Body>
            </Card>
          </Col>
          <Col md={3}>
            <Card className="text-center border-info">
              <Card.Body>
                <i className="fas fa-tasks text-info" style={{ fontSize: '2rem' }}></i>
                <h4 className="mt-2 mb-0">{actionRequiredCount}</h4>
                <small className="text-muted">Action Required</small>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Filters */}
        <Card className="mb-4">
          <Card.Body>
            <Row>
              <Col md={6}>
                <Form.Group>
                  <Form.Label>Filter by Type</Form.Label>
                  <Form.Select
                    value={filterType}
                    onChange={(e) => setFilterType(e.target.value)}
                  >
                    <option value="all">All Types</option>
                    <option value="assignment">Assignment</option>
                    <option value="student">Student</option>
                    <option value="system">System</option>
                    <option value="grade">Grade</option>
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group>
                  <Form.Label>Filter by Priority</Form.Label>
                  <Form.Select
                    value={filterPriority}
                    onChange={(e) => setFilterPriority(e.target.value)}
                  >
                    <option value="all">All Priorities</option>
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>
          </Card.Body>
        </Card>

        {/* High Priority Alerts */}
        {highPriorityCount > 0 && (
          <Alert variant="danger" className="mb-4">
            <i className="fas fa-exclamation-triangle me-2"></i>
            <strong>Urgent Attention Required:</strong> You have {highPriorityCount} high-priority notification(s) that need immediate attention.
          </Alert>
        )}

        {/* Notifications List */}
        <Card>
          <Card.Header>
            <h5 className="mb-0">
              <i className="fas fa-list me-2"></i>
              Notifications ({filteredNotifications.length})
            </h5>
          </Card.Header>
          <Card.Body>
            <ListGroup variant="flush">
              {filteredNotifications.map((notification) => (
                <ListGroup.Item
                  key={notification.id}
                  className={`d-flex justify-content-between align-items-start ${!notification.read ? 'bg-light border-primary' : ''}`}
                  style={{ cursor: 'pointer' }}
                  onClick={() => handleNotificationClick(notification)}
                >
                  <div className="flex-grow-1">
                    <div className="d-flex align-items-center mb-2">
                      <i className={`${getTypeIcon(notification.type)} me-2 text-primary`}></i>
                      <strong className={!notification.read ? 'text-primary' : ''}>{notification.title}</strong>
                      <div className="ms-2">
                        {getTypeBadge(notification.type)}
                        <span className="ms-1">{getPriorityBadge(notification.priority)}</span>
                        {notification.actionRequired && (
                          <Badge bg="info" className="ms-1">ACTION REQUIRED</Badge>
                        )}
                        {!notification.read && (
                          <Badge bg="primary" className="ms-1">NEW</Badge>
                        )}
                      </div>
                    </div>
                    <p className="mb-1 text-muted">{notification.message}</p>
                    <div className="d-flex justify-content-between text-muted small">
                      <span>
                        {notification.relatedStudent && (
                          <span className="me-3">
                            <i className="fas fa-user me-1"></i>
                            {notification.relatedStudent}
                          </span>
                        )}
                        {notification.relatedCourse && (
                          <span>
                            <i className="fas fa-book me-1"></i>
                            {notification.relatedCourse}
                          </span>
                        )}
                      </span>
                      <span>{notification.timestamp}</span>
                    </div>
                  </div>
                  <Button
                    variant="outline-danger"
                    size="sm"
                    className="ms-3"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteNotification(notification.id);
                    }}
                  >
                    <i className="fas fa-trash"></i>
                  </Button>
                </ListGroup.Item>
              ))}
            </ListGroup>

            {filteredNotifications.length === 0 && (
              <div className="text-center py-4">
                <i className="fas fa-bell-slash text-muted" style={{ fontSize: '3rem' }}></i>
                <p className="text-muted mt-2">No notifications found.</p>
              </div>
            )}
          </Card.Body>
        </Card>

        {/* Notification Detail Modal */}
        <Modal show={showNotificationModal} onHide={() => setShowNotificationModal(false)} size="lg">
          <Modal.Header closeButton>
            <Modal.Title>Notification Details</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {selectedNotification && (
              <>
                <div className="d-flex align-items-center mb-3">
                  <i className={`${getTypeIcon(selectedNotification.type)} me-2 text-primary`} style={{ fontSize: '1.5rem' }}></i>
                  <h5 className="mb-0">{selectedNotification.title}</h5>
                  <div className="ms-auto">
                    {getTypeBadge(selectedNotification.type)}
                    <span className="ms-1">{getPriorityBadge(selectedNotification.priority)}</span>
                  </div>
                </div>

                <p className="mb-3">{selectedNotification.message}</p>

                <div className="mb-3">
                  <small className="text-muted">
                    <i className="fas fa-clock me-1"></i>
                    {selectedNotification.timestamp}
                  </small>
                </div>

                {selectedNotification.relatedStudent && (
                  <div className="mb-2">
                    <strong>Related Student:</strong> {selectedNotification.relatedStudent}
                  </div>
                )}

                {selectedNotification.relatedCourse && (
                  <div className="mb-2">
                    <strong>Related Course:</strong> {selectedNotification.relatedCourse}
                  </div>
                )}

                {selectedNotification.actionRequired && (
                  <Alert variant="info">
                    <h6>Suggested Actions:</h6>
                    <ul className="mb-0">
                      {selectedNotification.type === 'student' && (
                        <>
                          <li>Contact the student directly via email</li>
                          <li>Schedule a one-on-one meeting</li>
                          <li>Provide additional resources or support</li>
                          <li>Notify academic advisor if necessary</li>
                        </>
                      )}
                      {selectedNotification.type === 'assignment' && (
                        <>
                          <li>Send reminder to students who haven't submitted</li>
                          <li>Extend deadline if appropriate</li>
                          <li>Review assignment requirements for clarity</li>
                        </>
                      )}
                      {selectedNotification.type === 'grade' && (
                        <>
                          <li>Prioritize grading by due date</li>
                          <li>Use AI grading tools where appropriate</li>
                          <li>Provide timely feedback to students</li>
                        </>
                      )}
                    </ul>
                  </Alert>
                )}
              </>
            )}
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowNotificationModal(false)}>
              Close
            </Button>
            {selectedNotification?.actionRequired && (
              <Button variant="primary">
                Take Action
              </Button>
            )}
          </Modal.Footer>
        </Modal>

        {/* Create Notification Modal */}
        <Modal show={showCreateModal} onHide={() => setShowCreateModal(false)} size="lg">
          <Modal.Header closeButton>
            <Modal.Title>Create Notification</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form>
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Type</Form.Label>
                    <Form.Select
                      value={newNotification.type}
                      onChange={(e) => setNewNotification(prev => ({ ...prev, type: e.target.value as any }))}
                    >
                      <option value="system">System</option>
                      <option value="assignment">Assignment</option>
                      <option value="student">Student</option>
                      <option value="grade">Grade</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Priority</Form.Label>
                    <Form.Select
                      value={newNotification.priority}
                      onChange={(e) => setNewNotification(prev => ({ ...prev, priority: e.target.value as any }))}
                    >
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
              </Row>

              <Form.Group className="mb-3">
                <Form.Label>Title</Form.Label>
                <Form.Control
                  type="text"
                  value={newNotification.title}
                  onChange={(e) => setNewNotification(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="Enter notification title"
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Message</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={4}
                  value={newNotification.message}
                  onChange={(e) => setNewNotification(prev => ({ ...prev, message: e.target.value }))}
                  placeholder="Enter notification message"
                />
              </Form.Group>
            </Form>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowCreateModal(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleCreateNotification}>
              Create Notification
            </Button>
          </Modal.Footer>
        </Modal>
      </Container>
    </>
  );
};

export default LecturerNotifications;
