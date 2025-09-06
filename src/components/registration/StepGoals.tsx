import React from "react";
import { Form, Row, Col } from "react-bootstrap";
import type { RegistrationData } from "../../pages/Register";

type Props = {
  data: RegistrationData;
  setData: React.Dispatch<React.SetStateAction<RegistrationData>>;
};

const StepGoals: React.FC<Props> = ({ data, setData }) => (
  <Form>
    <Row>
      <Col md={6}>
        <Form.Group className="mb-3">
          <Form.Label>Expected Hours Per Day</Form.Label>
          <Form.Control
            type="number"
            min={1}
            max={24}
            value={data.expectedHoursPerDay}
            onChange={e => setData(d => ({ ...d, expectedHoursPerDay: Number(e.target.value) }))}
            placeholder="e.g. 2"
            required
          />
        </Form.Group>
      </Col>
      <Col md={6}>
        <Form.Group className="mb-3">
          <Form.Label>Expected Start Date</Form.Label>
          <Form.Control
            type="date"
            value={data.expectedStartDate}
            onChange={e => setData(d => ({ ...d, expectedStartDate: e.target.value }))}
            required
          />
        </Form.Group>
      </Col>
    </Row>
    <Row>
      <Col md={6}>
        <Form.Group className="mb-3">
          <Form.Label>Daily Study Start Time</Form.Label>
          <Form.Control
            type="time"
            value={data.dailyStudyTime}
            onChange={e => setData(d => ({ ...d, dailyStudyTime: e.target.value }))}
            required
          />
        </Form.Group>
      </Col>
      <Col md={6}>
        <Form.Group className="mb-3">
          <Form.Label>Expected Duration on Platform</Form.Label>
          <Form.Select
            value={data.timeRange}
            onChange={e => setData(d => ({ ...d, timeRange: e.target.value }))}
            required
          >
            <option value="">Select duration</option>
            <option value="1 month">1 month</option>
            <option value="3 months">3 months</option>
            <option value="6 months">6 months</option>
            <option value="1 year">1 year</option>
          </Form.Select>
        </Form.Group>
      </Col>
    </Row>
    <Form.Group className="mb-3">
      <Form.Label>Main Learning Goals</Form.Label>
      <Form.Control
        as="textarea"
        rows={2}
        value={data.goals}
        onChange={e => setData(d => ({ ...d, goals: e.target.value }))}
        placeholder="Describe your goals"
        required
      />
    </Form.Group>
  </Form>
);

export default StepGoals;