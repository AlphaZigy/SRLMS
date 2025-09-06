import React, { useState } from "react";
import { Form, Row, Col } from "react-bootstrap";
import type { RegistrationData } from "../../pages/Register";

type Props = {
  data: RegistrationData;
  setData: React.Dispatch<React.SetStateAction<RegistrationData>>;
};

const StepUserInfo: React.FC<Props> = ({ data, setData }) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <Form>
    <Form.Group className="mb-3">
      <Form.Label>Full Name</Form.Label>
      <Form.Control
        type="text"
        value={data.name}
        onChange={e => setData(d => ({ ...d, name: e.target.value }))}
        placeholder="Enter your full name"
        required
      />
    </Form.Group>
    <Form.Group className="mb-3">
      <Form.Label>Email</Form.Label>
      <Form.Control
        type="email"
        value={data.email}
        onChange={e => setData(d => ({ ...d, email: e.target.value }))}
        placeholder="Enter your email"
        required
      />
    </Form.Group>
    <Form.Group className="mb-3">
      <Form.Label>Password</Form.Label>
      <div className="position-relative">
        <Form.Control
          type={showPassword ? "text" : "password"}
          value={data.password}
          onChange={e => setData(d => ({ ...d, password: e.target.value }))}
          placeholder="Create a password"
          required
        />
        <button
          type="button"
          className="btn btn-link position-absolute"
          style={{ 
            right: '10px', 
            top: '50%', 
            transform: 'translateY(-50%)', 
            border: 'none', 
            background: 'none',
            padding: '0',
            color: '#6c757d'
          }}
          onClick={() => setShowPassword(!showPassword)}
        >
          <i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
        </button>
      </div>
    </Form.Group>
    <Row>
      <Col md={6}>
        <Form.Group className="mb-3">
          <Form.Label>Date of Birth</Form.Label>
          <Form.Control
            type="date"
            value={data.dateOfBirth}
            onChange={e => setData(d => ({ ...d, dateOfBirth: e.target.value }))}
            required
          />
        </Form.Group>
      </Col>
      <Col md={6}>
        <Form.Group className="mb-3">
          <Form.Label>Gender</Form.Label>
          <Form.Select
            value={data.gender}
            onChange={e => setData(d => ({ ...d, gender: e.target.value }))}
            required
          >
            <option value="">Select gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </Form.Select>
        </Form.Group>
      </Col>
    </Row>
    <Form.Group className="mb-3">
      <Form.Label>Phone Number</Form.Label>
      <Form.Control
        type="tel"
        value={data.phoneNumber}
        onChange={e => setData(d => ({ ...d, phoneNumber: e.target.value }))}
        placeholder="Enter your phone number"
        required
      />
    </Form.Group>
  </Form>
  );
};

export default StepUserInfo;