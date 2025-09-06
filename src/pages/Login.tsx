import React, { useEffect, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setCredentials } from "../redux/authSlice";
import type { RootState } from "../redux/store";
import api from "../api/client";
import LockIcon from "@mui/icons-material/Lock";

const LoginSchema = Yup.object().shape({
  email: Yup.string().email("Invalid email address").required("Required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Required"),
});

const Login: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { accessToken } = useSelector((state: RootState) => state.auth);
  const [showPassword, setShowPassword] = useState(false);

  // Redirect if already logged in
  useEffect(() => {
    if (accessToken) {
      navigate("/dashboard");
    }
  }, [accessToken, navigate]);

  const handleSubmit = async (
    values: { email: string; password: string },
    { setSubmitting, resetForm, setErrors }: any
  ) => {
    try {
      const response = await api.post("token/", {
        username: values.email,
        password: values.password,
      });

      const data = response.data;

      if (data.access) {
        toast.success("Signed in successfully!");
        dispatch(
          setCredentials({
            accessToken: data.access,
            user: data.user, // This is the full user object from your API
          })
        );
        localStorage.setItem("accessToken", data.access);
        localStorage.setItem("user", JSON.stringify(data.user));
        resetForm();
        
        // Redirect based on user type
        if (data.user?.user?.user_type === "lecturer") {
          navigate("/lecturer/dashboard");
        } else {
          navigate("/dashboard");
        }
      } else {
        setErrors({ email: " ", password: " " });
        toast.error(
          data.detail || "Invalid email or password. Please try again."
        );
      }
    } catch (error: any) {
      if (error.response && error.response.data) {
        toast.error(
          error.response.data.detail ||
            "Invalid email or password. Please try again."
        );
      } else {
        toast.error("Network error. Please try again.");
      }
    }
    setSubmitting(false);
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      <div style={{
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(10px)',
        borderRadius: '20px',
        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
        padding: '40px',
        width: '100%',
        maxWidth: '450px',
        border: '1px solid rgba(255, 255, 255, 0.2)'
      }}>
        {accessToken ? (
          <div className="text-center">
            <div className="spinner-border text-primary mb-3" role="status" style={{ width: '3rem', height: '3rem' }}>
              <span className="visually-hidden">Loading...</span>
            </div>
            <p style={{ color: '#666', fontSize: '16px' }}>You are already logged in. Redirecting to dashboard...</p>
          </div>
        ) : (
          <>
            <div className="text-center mb-4">
              <img 
                src="/logo.png" 
                alt="SRLMS Logo" 
                style={{
                  height: '80px',
                  width: 'auto',
                  marginBottom: '20px',
                  filter: 'drop-shadow(0 4px 8px rgba(0, 0, 0, 0.1))'
                }}
              />
              <h1 style={{
                color: '#333',
                fontSize: '32px',
                fontWeight: '700',
                marginBottom: '8px',
                letterSpacing: '-0.5px'
              }}>
                Welcome Back
              </h1>
              <p style={{
                color: '#666',
                fontSize: '16px',
                margin: '0 0 30px 0',
                lineHeight: '1.5'
              }}>
                Sign in to continue your learning journey
              </p>
            </div>
                <Formik
                  initialValues={{ email: "", password: "" }}
                  validationSchema={LoginSchema}
                  onSubmit={handleSubmit}
                >
                  {({ isSubmitting }) => (
                    <Form>
                      <div style={{ marginBottom: '20px' }}>
                        <label 
                          htmlFor="email" 
                          style={{
                            display: 'block',
                            marginBottom: '8px',
                            color: '#333',
                            fontWeight: '600',
                            fontSize: '14px'
                          }}
                        >
                          Email Address
                        </label>
                        <Field
                          type="email"
                          name="email"
                          id="email"
                          style={{
                            width: '100%',
                            padding: '12px 16px',
                            border: '2px solid #e1e5e9',
                            borderRadius: '12px',
                            fontSize: '16px',
                            transition: 'all 0.3s ease',
                            outline: 'none',
                            backgroundColor: '#f8f9fa'
                          }}
                          placeholder="Enter your email address"
                          onFocus={(e: any) => {
                            e.target.style.border = '2px solid #667eea';
                            e.target.style.backgroundColor = '#fff';
                          }}
                          onBlur={(e: any) => {
                            e.target.style.border = '2px solid #e1e5e9';
                            e.target.style.backgroundColor = '#f8f9fa';
                          }}
                        />
                        <ErrorMessage
                          name="email"
                          component="div"
                          className="text-danger small mt-1"
                        />
                      </div>
                      <div style={{ marginBottom: '24px' }}>
                        <label 
                          htmlFor="password" 
                          style={{
                            display: 'block',
                            marginBottom: '8px',
                            color: '#333',
                            fontWeight: '600',
                            fontSize: '14px'
                          }}
                        >
                          Password
                        </label>
                        <div style={{ position: 'relative' }}>
                          <Field
                            type={showPassword ? "text" : "password"}
                            name="password"
                            id="password"
                            style={{
                              width: '100%',
                              padding: '12px 50px 12px 16px',
                              border: '2px solid #e1e5e9',
                              borderRadius: '12px',
                              fontSize: '16px',
                              transition: 'all 0.3s ease',
                              outline: 'none',
                              backgroundColor: '#f8f9fa'
                            }}
                            placeholder="Enter your password"
                            onFocus={(e: any) => {
                              e.target.style.border = '2px solid #667eea';
                              e.target.style.backgroundColor = '#fff';
                            }}
                            onBlur={(e: any) => {
                              e.target.style.border = '2px solid #e1e5e9';
                              e.target.style.backgroundColor = '#f8f9fa';
                            }}
                          />
                          <button
                            type="button"
                            style={{
                              position: 'absolute',
                              right: '12px',
                              top: '50%',
                              transform: 'translateY(-50%)',
                              border: 'none',
                              background: 'none',
                              cursor: 'pointer',
                              color: '#666',
                              fontSize: '16px',
                              padding: '4px'
                            }}
                            onClick={() => setShowPassword(!showPassword)}
                          >
                            <i className={`fas ${showPassword ? "fa-eye-slash" : "fa-eye"}`}></i>
                          </button>
                        </div>
                        <ErrorMessage
                          name="password"
                          component="div"
                          className="text-danger small mt-1"
                        />
                      </div>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        style={{
                          width: '100%',
                          padding: '14px',
                          background: isSubmitting 
                            ? 'linear-gradient(135deg, #ccc 0%, #999 100%)'
                            : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                          color: 'white',
                          border: 'none',
                          borderRadius: '12px',
                          fontSize: '16px',
                          fontWeight: '600',
                          cursor: isSubmitting ? 'not-allowed' : 'pointer',
                          transition: 'all 0.3s ease',
                          boxShadow: '0 4px 15px rgba(102, 126, 234, 0.3)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '8px'
                        }}
                        onMouseEnter={(e: any) => {
                          if (!isSubmitting) {
                            e.target.style.transform = 'translateY(-2px)';
                            e.target.style.boxShadow = '0 8px 25px rgba(102, 126, 234, 0.4)';
                          }
                        }}
                        onMouseLeave={(e: any) => {
                          if (!isSubmitting) {
                            e.target.style.transform = 'translateY(0)';
                            e.target.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.3)';
                          }
                        }}
                      >
                        {isSubmitting ? (
                          <>
                            <span 
                              className="spinner-border spinner-border-sm" 
                              role="status" 
                              aria-hidden="true"
                              style={{ width: '18px', height: '18px' }}
                            ></span>
                            Signing In...
                          </>
                        ) : (
                          <>
                            <LockIcon style={{ fontSize: '18px' }} />
                            Sign In
                          </>
                        )}
                      </button>
                    </Form>
                  )}
                </Formik>
                <div style={{ 
                  textAlign: 'center', 
                  marginTop: '30px',
                  borderTop: '1px solid #e9ecef',
                  paddingTop: '20px'
                }}>
                  <Link 
                    to="/register" 
                    style={{
                      color: '#667eea',
                      textDecoration: 'none',
                      fontSize: '14px',
                      fontWeight: '500',
                      display: 'block',
                      marginBottom: '12px',
                      transition: 'color 0.3s ease'
                    }}
                    onMouseEnter={(e: any) => e.target.style.color = '#5a6fd8'}
                    onMouseLeave={(e: any) => e.target.style.color = '#667eea'}
                  >
                    Don't have an account? <strong>Sign Up</strong>
                  </Link>
                  <Link 
                    to="/" 
                    style={{
                      color: '#6c757d',
                      textDecoration: 'none',
                      fontSize: '14px',
                      transition: 'color 0.3s ease',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px'
                    }}
                    onMouseEnter={(e: any) => e.target.style.color = '#495057'}
                    onMouseLeave={(e: any) => e.target.style.color = '#6c757d'}
                  >
                    <i className="fas fa-arrow-left"></i>Back to Home
                  </Link>
                </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Login;
