import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "../redux/store";
import StepUserInfo from "../components/registration/StepUserInfo";
import StepGoals from "../components/registration/StepGoals";
import StepPreferences from "../components/registration/StepPreferences";
import { toast } from "react-toastify";
import { Card, Button, ProgressBar } from "react-bootstrap";
import api from "../api/client";

export type RegistrationData = {
  name: string;
  email: string;
  password: string;
  dateOfBirth: string;
  gender: string;
  phoneNumber: string;
  expectedHoursPerDay: number;
  expectedStartDate: string;
  dailyStudyTime: string;
  topics: string[];
  goals: string;
  motivation: string;
  timeRange: string;
};

const initialData: RegistrationData = {
  name: "",
  email: "",
  password: "",
  dateOfBirth: "",
  gender: "",
  phoneNumber: "",
  expectedHoursPerDay: 1,
  expectedStartDate: "",
  dailyStudyTime: "",
  topics: [],
  goals: "",
  motivation: "",
  timeRange: "",
};

const RegistrationWizard: React.FC = () => {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<RegistrationData>(initialData);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { accessToken } = useSelector((state: RootState) => state.auth);

  // Redirect if already logged in
  useEffect(() => {
    if (accessToken) {
      navigate("/dashboard");
    }
  }, [accessToken, navigate]);

  const steps = [
    <StepUserInfo data={data} setData={setData} key={0} />,
    <StepGoals data={data} setData={setData} key={1} />,
    <StepPreferences data={data} setData={setData} key={2} />,
  ];

  const next = () => setStep((s) => Math.min(s + 1, steps.length - 1));
  const back = () => setStep((s) => Math.max(s - 1, 0));

  const submit = async () => {
    setLoading(true);
    try {
      const response = await api.post("students/", {
        user: {
          username: data.email,
          email: data.email,
          password: data.password,
          first_name: data.name.split(" ")[0],
          last_name: data.name.split(" ").slice(1).join(" "),
          user_type: "student",
        },
        date_of_birth: data.dateOfBirth,
        gender: data.gender,
        phone_number: data.phoneNumber,
        expected_hours_per_day: data.expectedHoursPerDay,
        expected_start_date: data.expectedStartDate,
        daily_study_time: data.dailyStudyTime,
        topics_of_interest: data.topics.join(", "),
        learning_goals: data.goals,
        motivation: data.motivation,
        time_range: data.timeRange,
      });
      if (response.status === 201 || response.status === 200) {
        toast.success("Registration successful! Redirecting to dashboard...");
        setData(initialData);
        setStep(0);
        navigate("/dashboard"); // <-- Navigate to dashboard
      } else {
        const err = response.data;
        toast.error(
          err.detail ||
            "Registration failed. Please check your details and try again."
        );
      }
    } catch (e: any) {
      console.error("Registration error:", e);
      if (e.response && e.response.data) {
        console.error("Error details:", e.response.data);
        toast.error(JSON.stringify(e.response.data) || "Registration failed. Please try again.");
      } else {
        toast.error("Network error. Please try again.");
      }
    }
    setLoading(false);
  };

  return (
    <div className="container py-5">
      {accessToken ? (
        <div className="text-center">
          <div className="spinner-border text-primary mb-3" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p>You are already logged in. Redirecting to dashboard...</p>
        </div>
      ) : (
        <Card>
          <Card.Body>
            <div className="text-center mb-4">
              <h2 className="text-primary">Join SRLMS</h2>
              <p className="text-muted">Create your account to start your self-regulated learning journey</p>
            </div>
            <ProgressBar
              now={((step + 1) / steps.length) * 100}
              className="mb-4"
              label={`Step ${step + 1} of ${steps.length}`}
            />
            {steps[step]}
            <div className="d-flex justify-content-between mt-4">
              <Button variant="secondary" onClick={back} disabled={step === 0}>
                <i className="fas fa-arrow-left me-2"></i>Back
              </Button>
              {step < steps.length - 1 ? (
                <Button variant="primary" onClick={next}>
                  Next<i className="fas fa-arrow-right ms-2"></i>
                </Button>
              ) : (
                <Button variant="success" onClick={submit} disabled={loading}>
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                      Registering...
                    </>
                  ) : (
                    <>
                      <i className="fas fa-user-plus me-2"></i>Register
                    </>
                  )}
                </Button>
              )}
            </div>
            <div className="text-center mt-3">
              <p className="text-muted">
                Already have an account?{" "}
                <Link to="/login" className="text-primary text-decoration-none">
                  Sign in here
                </Link>
              </p>
            </div>
          </Card.Body>
        </Card>
      )}
    </div>
  );
};

export default RegistrationWizard;
