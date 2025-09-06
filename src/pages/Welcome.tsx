import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type { RootState } from '../redux/store';

const Welcome: React.FC = () => {
  const { user, accessToken } = useSelector((state: RootState) => state.auth);
  const isAuthenticated = !!accessToken && !!user;

  useEffect(() => {
    // Initialize carousel and other plugins after component mounts
    const script = document.createElement('script');
    script.innerHTML = `
      $(document).ready(function() {
        $('.owl-carousel').owlCarousel({
          autoplay: true,
          smartSpeed: 1500,
          items: 1,
          dots: false,
          loop: true,
          nav: true,
          navText: [
            '<i class="bi bi-chevron-left"></i>',
            '<i class="bi bi-chevron-right"></i>'
          ]
        });
        
        new WOW().init();
        
        // Spinner
        var spinner = function () {
          setTimeout(function () {
            if ($('#spinner').length > 0) {
              $('#spinner').removeClass('show');
            }
          }, 1);
        };
        spinner();
      });
    `;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <>
      {/* Spinner Start */}
      <div id="spinner" className="show bg-white position-fixed translate-middle w-100 vh-100 top-50 start-50 d-flex align-items-center justify-content-center">
        <div className="spinner-border text-primary" style={{ width: '3rem', height: '3rem' }} role="status">
          <span className="sr-only">Loading...</span>
        </div>
      </div>
      {/* Spinner End */}

      {/* Navbar Start */}
      <nav className="navbar navbar-expand-lg bg-white navbar-light shadow sticky-top p-0">
        <Link to="/" className="navbar-brand d-flex align-items-center px-4 px-lg-5">
          <h2 className="m-0 text-primary"><i className="fa fa-book me-3"></i>SRLMS</h2>
        </Link>
        <button type="button" className="navbar-toggler me-4" data-bs-toggle="collapse" data-bs-target="#navbarCollapse">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarCollapse">
          <div className="navbar-nav ms-auto p-4 p-lg-0">
            <Link to="/" className="nav-item nav-link active">Home</Link>
            <Link to="/about" className="nav-item nav-link">About</Link>
            
            <Link to="/contact" className="nav-item nav-link">Contact</Link>
            {isAuthenticated && (
              <Link to="/dashboard" className="nav-item nav-link">
                <i className="fas fa-user me-2"></i>Dashboard
              </Link>
            )}
            {!isAuthenticated && (
              <Link to="/login" className="nav-item nav-link">
                <i className="fas fa-sign-in-alt me-2"></i>Login
              </Link>
            )}
          </div>
          {isAuthenticated ? (
            <Link to="/dashboard" className="btn btn-success py-4 px-lg-5 d-none d-lg-block">
              <i className="fas fa-tachometer-alt me-2"></i>Go to Dashboard
              <i className="fa fa-arrow-right ms-3"></i>
            </Link>
          ) : (
            <Link to="/register" className="btn btn-primary py-4 px-lg-5 d-none d-lg-block">
              Register Now<i className="fa fa-arrow-right ms-3"></i>
            </Link>
          )}
        </div>
      </nav>
      {/* Navbar End */}

      {/* Carousel Start */}
      <div className="container-fluid p-0 mb-5">
        <div className="owl-carousel header-carousel position-relative">
          <div className="owl-carousel-item position-relative">
            <img className="img-fluid" src="img/carousel-1.jpg" alt="" />
            <div className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center" style={{ background: 'rgba(24, 29, 56, .7)' }}>
              <div className="container">
                <div className="row justify-content-start">
                  <div className="col-sm-10 col-lg-8">
                    <h5 className="text-primary text-uppercase mb-3 animated slideInDown">Self-Regulated Learning Platform</h5>
                    <h1 className="display-3 text-white animated slideInDown">Empower Your Learning Journey</h1>
                    <p className="fs-5 text-white mb-4 pb-2">Take control of your education with our comprehensive self-regulated learning management system. Develop autonomous learning skills, set your own pace, and achieve your academic goals with personalized learning tools.</p>
                    <Link to="/about" className="btn btn-primary py-md-3 px-md-5 me-3 animated slideInLeft">Read More</Link>
                    {isAuthenticated ? (
                      <Link to="/dashboard" className="btn btn-light py-md-3 px-md-5 animated slideInRight">
                        <i className="fas fa-tachometer-alt me-2"></i>Go to Dashboard
                      </Link>
                    ) : (
                      <Link to="/register" className="btn btn-light py-md-3 px-md-5 animated slideInRight">Join Now</Link>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="owl-carousel-item position-relative">
            <img className="img-fluid" src="img/carousel-2.jpg" alt="" />
            <div className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center" style={{ background: 'rgba(24, 29, 56, .7)' }}>
              <div className="container">
                <div className="row justify-content-start">
                  <div className="col-sm-10 col-lg-8">
                    <h5 className="text-primary text-uppercase mb-3 animated slideInDown">Self-Regulated Learning Platform</h5>
                    <h1 className="display-3 text-white animated slideInDown">Master Self-Directed Learning Skills</h1>
                    <p className="fs-5 text-white mb-4 pb-2">Develop metacognitive strategies, enhance your study habits, and become an independent learner with our advanced self-regulation tools and personalized learning analytics.</p>
                    <Link to="/about" className="btn btn-primary py-md-3 px-md-5 me-3 animated slideInLeft">Read More</Link>
                    {isAuthenticated ? (
                      <Link to="/dashboard" className="btn btn-light py-md-3 px-md-5 animated slideInRight">
                        <i className="fas fa-tachometer-alt me-2"></i>Go to Dashboard
                      </Link>
                    ) : (
                      <Link to="/register" className="btn btn-light py-md-3 px-md-5 animated slideInRight">Join Now</Link>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Carousel End */}

      {/* Service Start */}
      <div className="container-xxl py-5">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-3 col-sm-6 wow fadeInUp" data-wow-delay="0.1s">
              <div className="service-item text-center pt-3">
                <div className="p-4">
                  <i className="fa fa-3x fa-graduation-cap text-primary mb-4"></i>
                  <h5 className="mb-3">Learning Analytics</h5>
                  <p>Track your progress with detailed analytics and insights to optimize your self-regulated learning strategies</p>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-sm-6 wow fadeInUp" data-wow-delay="0.3s">
              <div className="service-item text-center pt-3">
                <div className="p-4">
                  <i className="fa fa-3x fa-globe text-primary mb-4"></i>
                  <h5 className="mb-3">Goal Setting Tools</h5>
                  <p>Set personal learning objectives and monitor your achievement with our comprehensive goal-tracking system</p>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-sm-6 wow fadeInUp" data-wow-delay="0.5s">
              <div className="service-item text-center pt-3">
                <div className="p-4">
                  <i className="fa fa-3x fa-home text-primary mb-4"></i>
                  <h5 className="mb-3">Study Planner</h5>
                  <p>Organize your learning schedule with intelligent planning tools designed for self-directed study</p>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-sm-6 wow fadeInUp" data-wow-delay="0.7s">
              <div className="service-item text-center pt-3">
                <div className="p-4">
                  <i className="fa fa-3x fa-book-open text-primary mb-4"></i>
                  <h5 className="mb-3">Resource Library</h5>
                  <p>Access a vast collection of learning materials and self-assessment tools curated for independent learners</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Service End */}

      {/* About Start */}
      <div className="container-xxl py-5">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.1s" style={{ minHeight: '400px' }}>
              <div className="position-relative h-100">
                <img className="img-fluid position-absolute w-100 h-100" src="img/about.jpg" alt="" style={{ objectFit: 'cover' }} />
              </div>
            </div>
            <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.3s">
              <h6 className="section-title bg-white text-start text-primary pe-3">About Us</h6>
              <h1 className="mb-4">Welcome to Self-Regulated Learning Management System</h1>
              <p className="mb-4">Our platform empowers learners to take control of their educational journey through evidence-based self-regulation strategies and cutting-edge learning technologies.</p>
              <p className="mb-4">We believe that the most effective learning happens when students develop metacognitive awareness, set meaningful goals, and actively monitor their progress. Our system provides the tools and insights needed to cultivate these essential lifelong learning skills.</p>
              <div className="row gy-2 gx-4 mb-4">
                <div className="col-sm-6">
                  <p className="mb-0"><i className="fa fa-arrow-right text-primary me-2"></i>Personalized Learning Paths</p>
                </div>
                <div className="col-sm-6">
                  <p className="mb-0"><i className="fa fa-arrow-right text-primary me-2"></i>Metacognitive Skill Development</p>
                </div>
                <div className="col-sm-6">
                  <p className="mb-0"><i className="fa fa-arrow-right text-primary me-2"></i>Progress Tracking & Analytics</p>
                </div>
                <div className="col-sm-6">
                  <p className="mb-0"><i className="fa fa-arrow-right text-primary me-2"></i>Self-Assessment Tools</p>
                </div>
                <div className="col-sm-6">
                  <p className="mb-0"><i className="fa fa-arrow-right text-primary me-2"></i>Goal Setting & Monitoring</p>
                </div>
                <div className="col-sm-6">
                  <p className="mb-0"><i className="fa fa-arrow-right text-primary me-2"></i>Learning Strategy Guidance</p>
                </div>
              </div>
              <Link to="/about" className="btn btn-primary py-3 px-5 mt-2">Read More</Link>
            </div>
          </div>
        </div>
      </div>
      {/* About End */}

      {/* Footer Start */}
      <div className="container-fluid bg-dark text-light footer pt-5 mt-5 wow fadeIn" data-wow-delay="0.1s">
        <div className="container py-5">
          <div className="row g-5">
            <div className="col-lg-3 col-md-6">
              <h4 className="text-white mb-3">Quick Link</h4>
              <Link className="btn btn-link" to="/about">About Us</Link>
              <Link className="btn btn-link" to="/contact">Contact Us</Link>
              <Link className="btn btn-link" to="/privacy">Privacy Policy</Link>
              <Link className="btn btn-link" to="/terms">Terms & Condition</Link>
              <Link className="btn btn-link" to="/faq">FAQs & Help</Link>
            </div>
            <div className="col-lg-3 col-md-6">
              <h4 className="text-white mb-3">Contact</h4>
              <p className="mb-2"><i className="fa fa-map-marker-alt me-3"></i>Learning Center, Education District</p>
              <p className="mb-2"><i className="fa fa-phone-alt me-3"></i>+263 78 544 7337</p>
              <p className="mb-2"><i className="fa fa-envelope me-3"></i>info@dubzig.co.zw</p>
              <div className="d-flex pt-2">
                <a className="btn btn-outline-light btn-social" href=""><i className="fab fa-twitter"></i></a>
                <a className="btn btn-outline-light btn-social" href=""><i className="fab fa-facebook-f"></i></a>
                <a className="btn btn-outline-light btn-social" href=""><i className="fab fa-youtube"></i></a>
                <a className="btn btn-outline-light btn-social" href=""><i className="fab fa-linkedin-in"></i></a>
              </div>
            </div>
            <div className="col-lg-3 col-md-6">
              <h4 className="text-white mb-3">Gallery</h4>
              <div className="row g-2 pt-2">
                <div className="col-4">
                  <img className="img-fluid bg-light p-1" src="img/course-1.jpg" alt="" />
                </div>
                <div className="col-4">
                  <img className="img-fluid bg-light p-1" src="img/course-2.jpg" alt="" />
                </div>
                <div className="col-4">
                  <img className="img-fluid bg-light p-1" src="img/course-3.jpg" alt="" />
                </div>
                <div className="col-4">
                  <img className="img-fluid bg-light p-1" src="img/course-2.jpg" alt="" />
                </div>
                <div className="col-4">
                  <img className="img-fluid bg-light p-1" src="img/course-3.jpg" alt="" />
                </div>
                <div className="col-4">
                  <img className="img-fluid bg-light p-1" src="img/course-1.jpg" alt="" />
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-6">
              <h4 className="text-white mb-3">Newsletter</h4>
              <p>Stay updated with the latest self-regulated learning strategies and platform features.</p>
              <div className="position-relative mx-auto" style={{ maxWidth: '400px' }}>
                <input className="form-control border-0 w-100 py-3 ps-4 pe-5" type="text" placeholder="Your email" />
                <button type="button" className="btn btn-primary py-2 position-absolute top-0 end-0 mt-2 me-2">SignUp</button>
              </div>
            </div>
          </div>
        </div>
        <div className="container">
          <div className="copyright">
            <div className="row">
              <div className="col-md-6 text-center text-md-start mb-3 mb-md-0">
                &copy; <Link className="border-bottom" to="/">SRLMS - Self-Regulated Learning Management System</Link>, All Right Reserved.
                Designed By Alpha Zigara
              </div>
              <div className="col-md-6 text-center text-md-end">
                <div className="footer-menu">
                  <Link to="/">Home</Link>
                  <Link to="/cookies">Cookies</Link>
                  <Link to="/help">Help</Link>
                  <Link to="/faq">FQAs</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Footer End */}

      {/* Back to Top */}
      <a href="#" className="btn btn-lg btn-primary btn-lg-square back-to-top"><i className="bi bi-arrow-up"></i></a>
    </>
  );
};

export default Welcome;