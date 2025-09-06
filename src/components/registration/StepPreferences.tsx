import React from "react";
import { Form, Row, Col } from "react-bootstrap";
import type { RegistrationData } from "../../pages/Register";

const topicOptions = [
  "Artificial Intelligence",
  "Web Development",
  "Data Science",
  "Cybersecurity",
  "Cloud Computing",
  "Mobile Apps",
];

type Props = {
  data: RegistrationData;
  setData: React.Dispatch<React.SetStateAction<RegistrationData>>;
};

const StepPreferences: React.FC<Props> = ({ data, setData }) => {
  const handleTopicChange = (topic: string) => {
    setData(d => ({
      ...d,
      topics: d.topics.includes(topic)
        ? d.topics.filter(t => t !== topic)
        : [...d.topics, topic],
    }));
  };

  return (
    <Form>
      <Form.Group className="mb-3">
        <Form.Label>Which topics are you most interested in?</Form.Label>
        <Row>
          {topicOptions.map(topic => (
            <Col xs={12} md={6} key={topic}>
              <Form.Check
                type="checkbox"
                label={topic}
                checked={data.topics.includes(topic)}
                onChange={() => handleTopicChange(topic)}
              />
            </Col>
          ))}
        </Row>
      </Form.Group>
      <Form.Group className="mb-3">
        <Form.Label>What motivates you to learn?</Form.Label>
        <Form.Control
          as="textarea"
          rows={2}
          value={data.motivation}
          onChange={e => setData(d => ({ ...d, motivation: e.target.value }))}
          placeholder="Share your motivation"
          required
        />
      </Form.Group>
    </Form>
  );
};

export default StepPreferences;