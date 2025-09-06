import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { Dropdown, Badge } from "react-bootstrap";
import { logout } from "../redux/authSlice";
import type { RootState } from "../redux/store";

const Header = () => {
  const user = useSelector((state: RootState) => state.auth.user);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  // Mock data for enrolled courses
  const enrolledCourses = [
    { id: 1, name: "Data Structures", code: "CS201" },
    { id: 2, name: "Algorithms", code: "CS301" },
    { id: 3, name: "Database Systems", code: "CS401" },
    { id: 4, name: "Web Development", code: "CS501" },
  ];

  // Mock data for unattempted assignments
  const unattemptedAssignments = 5;

  return (
    <header
      style={{
        background: "#0a174e", // dark blue
        color: "#fff",
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
      }}
      className="py-3"
    >
      <div className="container d-flex justify-content-between align-items-center">
        <Link 
          to="/" 
          className="d-flex align-items-center"
          style={{ textDecoration: 'none' }}
        >
          <img 
            src="/logo_light.png" 
            alt="SRLMS Logo" 
            style={{
              height: 'auto',
              width: 'auto',
              maxHeight: '45px',
              maxWidth: '200px',
              objectFit: 'contain',
              transition: 'all 0.3s ease'
            }}
            className="logo-responsive d-block"
          />
        </Link>
        
        {/* Enhanced Navigation */}
        <nav className="d-flex align-items-center">
          {user && (
            <>
              {/* Dashboard */}
              <Link 
                className="nav-link d-inline-block mx-3" 
                style={{ color: "#fff", textDecoration: "none" }} 
                to={user.user?.user_type === "student" ? "/student-dashboard" : "/lecturer-dashboard"}
              >
                <i className="fas fa-tachometer-alt me-1"></i>
                Dashboard
              </Link>

              {/* Courses Dropdown */}
              <Dropdown className="d-inline-block mx-3">
                <Dropdown.Toggle 
                  variant="link" 
                  style={{ color: "#fff", textDecoration: "none", border: "none" }}
                  className="p-0"
                >
                  <i className="fas fa-graduation-cap me-1"></i>
                  {user.user?.user_type === "lecturer" ? "My Courses" : "Courses"}
                </Dropdown.Toggle>
                <Dropdown.Menu>
                  {enrolledCourses.map(course => (
                    <Dropdown.Item 
                      key={course.id} 
                      as={Link} 
                      to={`/courses/${course.id}`}
                    >
                      <strong>{course.code}</strong> - {course.name}
                    </Dropdown.Item>
                  ))}
                  <Dropdown.Divider />
                  <Dropdown.Item as={Link} to="/courses">
                    <i className="fas fa-plus me-1"></i>
                    {user.user?.user_type === "lecturer" ? "Manage Courses" : "View All Courses"}
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>

              {/* Lecturer-specific navigation */}
              {user.user?.user_type === "lecturer" && (
                <>
                  {/* Assignment Management */}
                  <Dropdown className="d-inline-block mx-3">
                    <Dropdown.Toggle 
                      variant="link" 
                      style={{ color: "#fff", textDecoration: "none", border: "none" }}
                      className="p-0"
                    >
                      <i className="fas fa-tasks me-1"></i>
                      Assignment Manager
                    </Dropdown.Toggle>
                    <Dropdown.Menu>
                      <Dropdown.Item as={Link} to="/lecturer/assignments/create">
                        <i className="fas fa-plus me-2"></i>
                        Create Assignment
                      </Dropdown.Item>
                      <Dropdown.Item as={Link} to="/lecturer/assignments">
                        <i className="fas fa-list me-2"></i>
                        View All Assignments
                      </Dropdown.Item>
                      <Dropdown.Item as={Link} to="/lecturer/grading">
                        <i className="fas fa-check-circle me-2"></i>
                        Pending Grading
                      </Dropdown.Item>
                    </Dropdown.Menu>
                  </Dropdown>

                  {/* Student Management */}
                  <Dropdown className="d-inline-block mx-3">
                    <Dropdown.Toggle 
                      variant="link" 
                      style={{ color: "#fff", textDecoration: "none", border: "none" }}
                      className="p-0"
                    >
                      <i className="fas fa-users me-1"></i>
                      Students
                    </Dropdown.Toggle>
                    <Dropdown.Menu>
                      <Dropdown.Item as={Link} to="/lecturer/students">
                        <i className="fas fa-user-graduate me-2"></i>
                        All Students
                      </Dropdown.Item>
                      <Dropdown.Item as={Link} to="/lecturer/students/attention">
                        <i className="fas fa-exclamation-triangle me-2"></i>
                        Need Attention
                      </Dropdown.Item>
                      <Dropdown.Item as={Link} to="/lecturer/students/performance">
                        <i className="fas fa-chart-line me-2"></i>
                        Performance Analytics
                      </Dropdown.Item>
                    </Dropdown.Menu>
                  </Dropdown>

                  {/* Notifications with Badge */}
                  <Link 
                    className="nav-link d-inline-block mx-3 position-relative" 
                    style={{ color: "#fff", textDecoration: "none" }} 
                    to="/lecturer/notifications"
                  >
                    <i className="fas fa-bell me-1"></i>
                    Notifications
                    <Badge 
                      bg="warning" 
                      className="position-absolute top-0 start-100 translate-middle rounded-pill"
                      style={{ fontSize: "0.7rem" }}
                    >
                      12
                    </Badge>
                  </Link>

                  {/* Analytics */}
                  <Link 
                    className="nav-link d-inline-block mx-3" 
                    style={{ color: "#fff", textDecoration: "none" }} 
                    to="/lecturer/analytics"
                  >
                    <i className="fas fa-chart-bar me-1"></i>
                    Analytics
                  </Link>
                </>
              )}

              {/* Student-specific navigation */}
              {user.user?.user_type === "student" && (
                <>
                  {/* Assignments with Badge */}
                  <Link 
                    className="nav-link d-inline-block mx-3 position-relative" 
                    style={{ color: "#fff", textDecoration: "none" }} 
                    to="/assignments"
                  >
                    <i className="fas fa-tasks me-1"></i>
                    Assignments
                    {unattemptedAssignments > 0 && (
                      <Badge 
                        bg="danger" 
                        className="position-absolute top-0 start-100 translate-middle rounded-pill"
                        style={{ fontSize: "0.7rem" }}
                      >
                        {unattemptedAssignments}
                      </Badge>
                    )}
                  </Link>

                  {/* Course Work */}
                  <Link 
                    className="nav-link d-inline-block mx-3" 
                    style={{ color: "#fff", textDecoration: "none" }} 
                    to="/coursework"
                  >
                    <i className="fas fa-book-open me-1"></i>
                    Course Work
                  </Link>

                  {/* Transcript */}
                  <Link 
                    className="nav-link d-inline-block mx-3" 
                    style={{ color: "#fff", textDecoration: "none" }} 
                    to="/transcript"
                  >
                    <i className="fas fa-certificate me-1"></i>
                    Transcript
                  </Link>
                </>
              )}
            </>
          )}

          {!user && (
            <Link className="nav-link d-inline-block mx-2" style={{ color: "#fff" }} to="/login">
              Login
            </Link>
          )}
        </nav>

        {/* Enhanced Profile Section */}
        <div className="d-flex align-items-center">
          {user ? (
            <>
              <div className="d-flex align-items-center me-3">
                <div className="me-2">
                  <img 
                    src="/profile_icon_done.png" 
                    alt="Profile" 
                    style={{ 
                      width: "40px", 
                      height: "40px", 
                      borderRadius: "50%",
                      border: "2px solid #fff"
                    }}
                  />
                </div>
                <div className="text-start">
                  <div style={{ color: "#fff", fontSize: "0.9rem", fontWeight: "bold" }}>
                    {user.user?.first_name} {user.user?.last_name}
                  </div>
                  <div style={{ color: "#ccc", fontSize: "0.7rem" }}>
                    {user.user?.user_type?.charAt(0).toUpperCase() + user.user?.user_type?.slice(1)}
                  </div>
                </div>
              </div>
              <button className="btn btn-light btn-sm" onClick={handleLogout}>
                <i className="fas fa-sign-out-alt me-1"></i>
                Logout
              </button>
            </>
          ) : null}
        </div>
      </div>
    </header>
  );
};

export default Header;
